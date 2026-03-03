const STORAGE_KEY = "cookieConsent";

export const getCookieConsent = () => localStorage.getItem(STORAGE_KEY);

export const setCookieConsent = (value) => localStorage.setItem(STORAGE_KEY, value);
