"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { BackIcon } from "@/components/ui/Icons";
import { FieldError } from "@/components/ui/FieldError";
import { useAuthFlow } from "../AuthFlowContext";
import { formatPhone, isCorrectOtp, OTP_LENGTH } from "../rules";
import { AuthCard, AuthHeading } from "./AuthCard";
import { RequireIdentity } from "./RequireIdentity";

const RESEND_SECONDS = 30;

/** 3e: the one-time code sent to the mobile number, with paste support and a resend timer. */
export function OtpForm() {
  const router = useRouter();
  const { phone } = useAuthFlow();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState(false);
  const [wait, setWait] = useState(RESEND_SECONDS);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join("");

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  function fill(from: number, text: string) {
    const next = [...digits];
    const chars = text
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH - from)
      .split("");
    chars.forEach((c, i) => (next[from + i] = c));
    setDigits(next);
    setError(false);
    boxes.current[Math.min(from + chars.length, OTP_LENGTH - 1)]?.focus();
  }

  function onKey(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) boxes.current[i - 1]?.focus();
  }

  function onPaste(i: number, e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    fill(i, e.clipboardData.getData("text"));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!isCorrectOtp(code)) return setError(true);
    router.push("/signup/profile");
  }

  return (
    <RequireIdentity>
      <AuthCard>
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Back"
          className="-ml-1 w-fit p-1 text-heading"
        >
          <BackIcon width={18} height={18} />
        </button>
        <AuthHeading
          title="Enter verification code"
          subtitle={`We sent a ${OTP_LENGTH}-digit code to ${phone ? formatPhone(phone) : "your phone"}.`}
        />
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <fieldset className="flex flex-col gap-3">
            <legend className="sr-only">Verification code</legend>
            <div className="flex justify-between gap-2">
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    boxes.current[i] = el;
                  }}
                  value={d}
                  inputMode="numeric"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  maxLength={1}
                  aria-label={`Digit ${i + 1}`}
                  aria-invalid={error || undefined}
                  onChange={(e) => fill(i, e.target.value.slice(-1))}
                  onKeyDown={(e) => onKey(i, e)}
                  onPaste={(e) => onPaste(i, e)}
                  className={`size-14 rounded-[10px] border text-center text-lg font-medium text-heading ${
                    error ? "border-error text-error" : "border-line focus:border-heading"
                  }`}
                />
              ))}
            </div>
            {error && <FieldError>That code didn&apos;t match. Try again.</FieldError>}
          </fieldset>
          <p className="text-center text-sm text-muted">
            Didn&apos;t get a code?{" "}
            {wait > 0 ? (
              <span>
                <strong className="font-semibold text-heading">Resend</strong> in 00:
                {String(wait).padStart(2, "0")}
              </span>
            ) : (
              <button
                type="button"
                className="font-semibold text-heading"
                onClick={() => setWait(RESEND_SECONDS)}
              >
                Resend
              </button>
            )}
          </p>
          <Button type="submit" disabled={code.length < OTP_LENGTH}>
            Verify
          </Button>
        </form>
      </AuthCard>
    </RequireIdentity>
  );
}
