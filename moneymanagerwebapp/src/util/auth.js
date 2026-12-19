export const TOKEN_KEY = "token";
export const SESSION_EXPIRED_KEY = "sessionExpired";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

// Reads the "exp" claim (in ms) from the JWT. Returns null if it can't be read.
export const getTokenExpiryTime = () => {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload));
    return exp ? exp * 1000 : null;
  } catch {
    return null;
  }
};

export const isTokenValid = () => {
  const expiry = getTokenExpiryTime();
  return expiry !== null && expiry > Date.now();
};

// Removes the token. Pass true to show the "session expired" message on the login page.
export const clearSession = (expired = false) => {
  localStorage.removeItem(TOKEN_KEY);
  if (expired) {
    sessionStorage.setItem(SESSION_EXPIRED_KEY, "1");
  }
};
