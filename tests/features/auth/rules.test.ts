import { describe, expect, it } from "vitest";
import {
  checkPhoto,
  formatPhone,
  hasAccount,
  isCorrectOtp,
  isEmail,
  isPhone,
  isStrongPassword,
  isUsernameTaken,
  isValidUsername,
  MAX_PHOTO_BYTES,
  suggestUsernames,
} from "@/features/auth/rules";

describe("auth rules", () => {
  it("accepts real emails and rejects the design's invalid example", () => {
    expect(isEmail("aanya@example.com")).toBe(true);
    expect(isEmail("aanya.kapoor")).toBe(false);
    expect(isEmail("a@b.c")).toBe(false);
  });

  it("knows the demo account, ignoring case and spaces", () => {
    expect(hasAccount(" Aanya@Example.com ")).toBe(true);
    expect(hasAccount("new@example.com")).toBe(false);
  });

  it("accepts 10-digit Indian numbers with or without +91", () => {
    expect(isPhone("98765 43210")).toBe(true);
    expect(isPhone("+91 98765 43210")).toBe(true);
    expect(isPhone("12345")).toBe(false);
    expect(formatPhone("+919876543210")).toBe("+91 98765 43210");
  });

  it("needs 8+ characters with a letter, a number and a symbol for new passwords", () => {
    expect(isStrongPassword("weak")).toBe(false);
    expect(isStrongPassword("password")).toBe(false);
    expect(isStrongPassword("creator123")).toBe(false);
    expect(isStrongPassword("creator@123")).toBe(true);
  });

  it("rejects the demo wrong code and incomplete codes", () => {
    expect(isCorrectOtp("000000")).toBe(false);
    expect(isCorrectOtp("123")).toBe(false);
    expect(isCorrectOtp("462916")).toBe(true);
  });

  it("validates usernames and suggests free ones", () => {
    expect(isValidUsername("aanya.k")).toBe(true);
    expect(isValidUsername("Aa")).toBe(false);
    expect(isUsernameTaken("Aanya")).toBe(true);
    expect(suggestUsernames("Aanya", "Kapoor")).toEqual(["aanya.kapoor", "aanya_k", "itsaanya"]);
  });

  it("only takes PNG or JPG photos under 5MB", () => {
    expect(checkPhoto({ type: "image/gif", size: 10 })).toBe("type");
    expect(checkPhoto({ type: "image/png", size: MAX_PHOTO_BYTES + 1 })).toBe("size");
    expect(checkPhoto({ type: "image/jpeg", size: 1000 })).toBeNull();
  });
});
