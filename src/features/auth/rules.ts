/**
 * The assignment has no backend, so these stand in for the server's checks.
 * Demo values that trigger each design state are listed in the README.
 */
import { EXISTING_ACCOUNTS, REJECTED_OTP, TAKEN_USERNAMES } from "@/mocks/accounts";

/** Digits in the one-time code. */
export const OTP_LENGTH = 6;
/** Largest profile photo accepted: 5 MB. */
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = ["image/png", "image/jpeg"];

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const phoneDigits = (value: string) => value.replace(/\D/g, "");
export const isPhone = (value: string) => {
  const digits = phoneDigits(value);
  return digits.length === 10 || (digits.length === 12 && digits.startsWith("91"));
};

export const hasAccount = (email: string) => EXISTING_ACCOUNTS.includes(email.trim().toLowerCase());

/** Any password of 8+ characters signs in to the demo account. */
export const isCorrectPassword = (password: string) => password.length >= 8;

/** 8+ characters with a letter, a number and a symbol. */
export const isStrongPassword = (password: string) =>
  password.length >= 8 &&
  /[a-z]/i.test(password) &&
  /\d/.test(password) &&
  /[^a-z0-9\s]/i.test(password);

export const isCorrectOtp = (code: string) => code.length === OTP_LENGTH && code !== REJECTED_OTP;

export const isValidUsername = (username: string) => /^[a-z0-9._]{3,30}$/.test(username);

export const isUsernameTaken = (username: string) =>
  TAKEN_USERNAMES.includes(username.toLowerCase());

/** Three usernames built from the creator's name, offered when theirs is taken. */
export function suggestUsernames(first: string, last: string) {
  const a = first.toLowerCase().replace(/[^a-z0-9]/g, "") || "creator";
  const b = last.toLowerCase().replace(/[^a-z0-9]/g, "");
  return b ? [`${a}.${b}`, `${a}_${b[0]}`, `its${a}`] : [`${a}.hq`, `${a}_1`, `its${a}`];
}

type PhotoProblem = "type" | "size" | null;
/** Why a picked file can't be used as the profile photo, or null when it can. */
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
