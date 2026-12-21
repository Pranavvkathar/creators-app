"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuthFlow } from "../AuthFlowContext";
import { AuthCard, AuthHeading } from "./AuthCard";
import { IdentityChip } from "./IdentityChip";
import { RequireIdentity } from "./RequireIdentity";

/** 3b-recovery-1: ask for a reset link. */
export function ResetRequest() {
  const router = useRouter();
  const { email } = useAuthFlow();
  return (
    <RequireIdentity>
      <AuthCard>
        <IdentityChip value={email} editHref="/signin" />
        <AuthHeading
          title="Reset your password"
          subtitle="We'll send a reset link to this email address."
        />
        <Button onClick={() => router.push("/signin/reset/sent")}>Send Reset Link</Button>
      </AuthCard>
    </RequireIdentity>
  );
}

/** 3b-recovery-2: link sent. */
export function ResetSent() {
  const router = useRouter();
  const { email } = useAuthFlow();
  const [resent, setResent] = useState(false);
  return (
    <RequireIdentity>
      <AuthCard>
        <IdentityChip value={email} editHref="/signin" />
        <AuthHeading
          title="Check your inbox"
          subtitle={`We've sent a password reset link to ${email}.`}
        />
        <Button onClick={() => router.push("/signin/password")}>Back to Log In</Button>
        <p className="text-sm text-muted" role="status">
          {resent ? (
            "Link sent again."
          ) : (
            <>
              Didn&apos;t get it?{" "}
              <button
                type="button"
                className="font-semibold text-heading underline"
                onClick={() => setResent(true)}
              >
                Resend link
              </button>
            </>
          )}
        </p>
      </AuthCard>
    </RequireIdentity>
  );
}
