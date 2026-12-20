package in.aryandeore.moneymanager.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import in.aryandeore.moneymanager.dto.AuthDTO;
import in.aryandeore.moneymanager.dto.ProfileDTO;
import in.aryandeore.moneymanager.entity.ProfileEntity;
import in.aryandeore.moneymanager.repository.ProfileRepository;
import in.aryandeore.moneymanager.util.JwtUtil;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Value("${app.activation.url}")
    private String activationURL;

    public ProfileDTO registerProfile(ProfileDTO profileDTO) {
        //basic validation
        if (profileDTO.getFullName() == null || profileDTO.getFullName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Full name is required");
        }
        String email = profileDTO.getEmail() == null ? "" : profileDTO.getEmail().trim();
        if (!email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid email address");
        }
        if (profileDTO.getPassword() == null || profileDTO.getPassword().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password is required");
        }

        //email already registered?
        Optional<ProfileEntity> existing = profileRepository.findByEmail(email);
        if (existing.isPresent()) {
            ProfileEntity profile = existing.get();
            if (Boolean.TRUE.equals(profile.getIsActive())) {
                throw new ResponseStatusException(HttpStatus.CONFLICT,
                        "An account with this email already exists. Please log in.");
            }
            //registered earlier but never activated: send a fresh activation link
            //(name and password are NOT changed, so nobody can take over someone else's email)
            profile.setActivationToken(UUID.randomUUID().toString());
            sendActivationEmail(profile);
            profileRepository.save(profile);
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "This email is registered but not activated yet. We sent a new activation link to your email.");
        }

        ProfileEntity newProfile = toEntity(profileDTO);
        newProfile.setEmail(email);
        newProfile.setActivationToken(UUID.randomUUID().toString());
        //send the email BEFORE saving: if sending fails, nothing is saved and the user can simply try again
        sendActivationEmail(newProfile);
        try {
            newProfile = profileRepository.save(newProfile);
        } catch (DataIntegrityViolationException e) {
            //two people registered the same email at the same moment
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "An account with this email already exists. Please log in.");
        }
        return toDTO(newProfile);
    }

    private void sendActivationEmail(ProfileEntity profile) {
        String activationLink = activationURL + "/api/v1.0/activate?token=" + profile.getActivationToken();
        String subject = "Activate your Money Manager account";
        String body = "Click on the following link to activate your account: " + activationLink;
        try {
            emailService.sendEmail(profile.getEmail(), subject, body);
        } catch (RuntimeException e) {
            log.error("Could not send activation email: {}", e.getMessage());
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "We could not send the activation email. Please try again in a moment.");
        }
    }

    public ProfileEntity toEntity(ProfileDTO profileDTO) {
        return ProfileEntity.builder()
                .id(profileDTO.getId())
                .fullName(profileDTO.getFullName())
                .email(profileDTO.getEmail())
                .password(passwordEncoder.encode(profileDTO.getPassword()))
                .profileImageUrl(profileDTO.getProfileImageUrl())
                .createdAt(profileDTO.getCreatedAt())
                .updatedAt(profileDTO.getUpdatedAt())
                .build();
    }

    public ProfileDTO toDTO(ProfileEntity profileEntity) {
        return ProfileDTO.builder()
                .id(profileEntity.getId())
                .fullName(profileEntity.getFullName())
                .email(profileEntity.getEmail())
                .profileImageUrl(profileEntity.getProfileImageUrl())
                .createdAt(profileEntity.getCreatedAt())
                .updatedAt(profileEntity.getUpdatedAt())
                .build();
    }

    public boolean activateProfile(String activationToken) {
        return profileRepository.findByActivationToken(activationToken)
                .map(profile -> {
                    profile.setIsActive(true);
                    profileRepository.save(profile);
                    return true;
                })
                .orElse(false);
    }

    public boolean isAccountActive(String email) {
        return profileRepository.findByEmail(email)
                .map(ProfileEntity::getIsActive)
                .orElse(false);
    }

    public ProfileEntity getCurrentProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return profileRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UsernameNotFoundException("Profile not found with email: " + authentication.getName()));
    }

    public ProfileDTO getPublicProfile(String email) {
        ProfileEntity currentUser = null;
        if (email == null) {
            currentUser = getCurrentProfile();
        }else {
            currentUser = profileRepository.findByEmail(email)
                    .orElseThrow(() -> new UsernameNotFoundException("Profile not found with email: " + email));
        }

        return ProfileDTO.builder()
                .id(currentUser.getId())
                .fullName(currentUser.getFullName())
                .email(currentUser.getEmail())
                .profileImageUrl(currentUser.getProfileImageUrl())
                .createdAt(currentUser.getCreatedAt())
                .updatedAt(currentUser.getUpdatedAt())
                .build();
    }

    public Map<String, Object> authenticateAndGenerateToken(AuthDTO authDTO) {
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authDTO.getEmail(), authDTO.getPassword()));
            //Generate JWT token
            String token = jwtUtil.generateToken(authDTO.getEmail());
            return Map.of(
                    "token", token,
                    "user", getPublicProfile(authDTO.getEmail())
            );
        } catch (Exception e) {
            throw new RuntimeException("Invalid email or password");
        }
    }
}
