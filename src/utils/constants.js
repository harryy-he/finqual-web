// API endpoints
export const FREE_API_ENDPOINT = 'https://finqual.leapcell.app/internal/get-free-api';
export const PRO_CHECKOUT_ENDPOINT = 'https://finqual.leapcell.app/start-checkout';

// Email validation
export const isValidEmail = (email) => {
  const cleanEmail = email.trim();
  return !!cleanEmail && cleanEmail.includes('@') && cleanEmail.includes('.') && cleanEmail.length <= 254;
};
