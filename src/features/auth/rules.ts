/**
 * The assignment has no backend, so these stand in for the server's checks.
 * Demo values that trigger each design state are listed in the README.
 */
export const EXISTING_ACCOUNTS = ["aanya@example.com"];
export const TAKEN_USERNAMES = ["aanya", "maya", "admin", "creator"];
export const REJECTED_OTP = "000000";
export const OTP_LENGTH = 6;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/png", "image/jpeg"];

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const phoneDigits = (value: string) => value.replace(/\D/g, "");
export const isPhone = (value: string) => {
  const digits = phoneDigits(value);
  return digits.length === 10 || (digits.length === 12 && digits.startsWith("91"));
};

export const hasAccount = (email: string) => EXISTING_ACCOUNTS.includes(email.trim().toLowerCase());

/** Any password of 8+ characters signs in to the demo account. */
export const isCorrectPassword = (password: string) => password.length >= 8;

export const isStrongPassword = (password: string) =>
  password.length >= 8 && /[a-z]/i.test(password) && /\d/.test(password);

export const isCorrectOtp = (code: string) => code.length === OTP_LENGTH && code !== REJECTED_OTP;

export const isValidUsername = (username: string) => /^[a-z0-9._]{3,30}$/.test(username);

export const isUsernameTaken = (username: string) =>
  TAKEN_USERNAMES.includes(username.toLowerCase());

export function suggestUsernames(first: string, last: string) {
  const a = first.toLowerCase().replace(/[^a-z0-9]/g, "") || "creator";
  const b = last.toLowerCase().replace(/[^a-z0-9]/g, "");
  return b ? [`${a}${b}`, `${a}.${b}`, `${a}_${b[0]}`] : [`${a}.hq`, `${a}_1`, `its${a}`];
}

export type PhotoProblem = "type" | "size" | null;
export function checkPhoto(file: Pick<File, "type" | "size">): PhotoProblem {
  if (!PHOTO_TYPES.includes(file.type)) return "type";
  if (file.size > MAX_PHOTO_BYTES) return "size";
  return null;
}

/** "+91 98765 43210" */
export function formatPhone(value: string) {
  const digits = phoneDigits(value).slice(-10);
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
