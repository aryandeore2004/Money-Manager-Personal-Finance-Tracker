
package in.aryandeore.moneymanager.service;

import java.util.Base64;
import java.util.List;
import java.util.Map;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import jakarta.mail.MessagingException;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final RestClient.Builder restClientBuilder;

    @Value("${brevo.api.key}")
    private String apiKey;

    @Value("${brevo.api.url}")
    private String apiUrl;

    @Value("${money.manager.mail.from}")
    private String fromEmail;

    // Send normal text email
    public void sendEmail(String to, String subject, String body) {

        Map<String, Object> requestBody = Map.of(
                "sender", Map.of(
                        "name", "Money Manager",
                        "email", fromEmail
                ),
                "to", List.of(
                        Map.of("email", to)
                ),
                "subject", subject,
                "textContent", body
        );

        sendBrevoRequest(requestBody);
    }

    // Send email with attachment
    public void sendEmailWithAttachment(
            String to,
            String subject,
            String body,
            byte[] attachment,
            String filename
    ) throws MessagingException {

        try {

            String base64Attachment =
                    Base64.getEncoder().encodeToString(attachment);

            Map<String, Object> attachmentData = Map.of(
                    "content", base64Attachment,
                    "name", filename
            );

            Map<String, Object> requestBody = Map.of(
                    "sender", Map.of(
                            "name", "Money Manager",
                            "email", fromEmail
                    ),
                    "to", List.of(
                            Map.of("email", to)
                    ),
                    "subject", subject,
                    "textContent", body,
                    "attachment", List.of(attachmentData)
            );

            sendBrevoRequest(requestBody);

        } catch (Exception e) {
            throw new MessagingException(
                    "Failed to send email attachment through Brevo", e
            );
        }
    }

    // Common Brevo HTTP API request
    private void sendBrevoRequest(Map<String, Object> requestBody) {

        try {

            RestClient client = restClientBuilder.build();

            client.post()
                    .uri(apiUrl)
                    .header("api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .toBodilessEntity();

        } catch (Exception e) {

            throw new RuntimeException(
                    "Brevo email sending failed: " + e.getMessage(), e
            );
        }
    }
}
