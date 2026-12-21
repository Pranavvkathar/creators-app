"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAuthFlow } from "../AuthFlowContext";
import { isCorrectPassword, isStrongPassword } from "../rules";
import { AuthCard, AuthHeading } from "./AuthCard";
import { IdentityChip } from "./IdentityChip";
import { RequireIdentity } from "./RequireIdentity";

/** 3b (existing account: enter password) and 3c (new account: create password). */
export function PasswordForm({ mode }: { mode: "enter" | "create" }) {
  const router = useRouter();
  const { email } = useAuthFlow();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const creating = mode === "create";

  function submit(event: FormEvent) {
    event.preventDefault();
    if (creating) {
      if (!isStrongPassword(password))
        return setError("Password must be at least 8 characters, with a letter and a number.");
      router.push("/signup/profile");
    } else {
      if (!isCorrectPassword(password))
        return setError("Incorrect password. Please try again or reset it.");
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
              hint={creating ? "Use 8 or more characters, with a letter and a number." : undefined}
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
          <Button type="submit" disabled={!password}>
            {creating ? "Create Account" : "Log In"}
          </Button>
        </form>
      </AuthCard>
    </RequireIdentity>
  );
}
