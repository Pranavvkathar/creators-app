"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { INITIAL_BOOKINGS, useBookings } from "@/features/bookings/store";
import { useAuthFlow } from "../AuthFlowContext";
import { isCorrectPassword, isStrongPassword } from "../rules";
import { AuthCard, AuthHeading } from "./AuthCard";
import { IdentityChip } from "./IdentityChip";
import { RequireIdentity } from "./RequireIdentity";

/** 3b (existing account: enter password) and 3c (new account: create password). */
export function PasswordForm({ mode }: { mode: "enter" | "create" }) {
  const router = useRouter();
  const { email } = useAuthFlow();
  const [, setBookings] = useBookings();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const creating = mode === "create";

  function submit(event: FormEvent) {
    event.preventDefault();
    if (creating) {
      if (!isStrongPassword(password))
        return setError(
          "Password must be 8+ characters and include a letter, a number, and a symbol.",
        );
      // A new account starts with bookings not set up yet.
      setBookings(INITIAL_BOOKINGS);
      router.push("/signup/profile");
    } else {
      if (!isCorrectPassword(password))
        return setError("Incorrect password. Try again or reset it.");
      // A returning creator already has bookings set up.
      setBookings((bookings) => ({ ...bookings, setUp: true }));
      router.push("/signup/website");
    }
  }

  return (
    <RequireIdentity>
      <AuthCard>
        <IdentityChip value={email} editHref="/signin" />
        <AuthHeading
          title={creating ? "Create a password" : "Enter your password"}
          subtitle={
            creating
              ? "You're creating a new Creators.app account."
              : "Welcome back! Enter your password to continue."
          }
        />
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <TextField
              label={creating ? "Create a password" : "Password"}
              hideLabel
              type="password"
              autoComplete={creating ? "new-password" : "current-password"}
              placeholder={creating ? "Create a password" : "Enter your password"}
              value={password}
              error={error}
              hint={
                creating ? "Use 8+ characters with a mix of letters, numbers & symbols." : undefined
              }
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
            {!creating && (
              <Link
                href="/signin/reset"
                className="self-end text-sm font-semibold text-heading underline-offset-2 hover:underline"
              >
                Forgot password?
              </Link>
            )}
          </div>
          <Button type="submit" disabled={!password || Boolean(error)}>
            {creating ? "Create Account" : "Log In"}
          </Button>
        </form>
      </AuthCard>
    </RequireIdentity>
  );
}
