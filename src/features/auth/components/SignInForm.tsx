"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AppleIcon, GoogleIcon, MailIcon, PhoneIcon } from "@/components/ui/Icons";
import { TextField } from "@/components/ui/TextField";
import { useAuthFlow } from "../AuthFlowContext";
import { hasAccount, isEmail, isPhone } from "../rules";
import { AuthCard } from "./AuthCard";

/** 3a: sign in or sign up, by email or by mobile number. */
export function SignInForm({ method }: { method: "email" | "phone" }) {
  const router = useRouter();
  const flow = useAuthFlow();
  const isEmailMethod = method === "email";
  const [value, setValue] = useState(isEmailMethod ? flow.email : flow.phone);
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (isEmailMethod) {
      if (!isEmail(value)) return setError("Please enter a valid email address.");
      flow.setEmail(value.trim());
      router.push(hasAccount(value) ? "/signin/password" : "/signup/password");
    } else {
      if (!isPhone(value)) return setError("Please enter a valid 10-digit mobile number.");
      flow.setPhone(value);
      router.push("/signin/verify");
    }
  }

  const switchLink = (
    <Link
      href={isEmailMethod ? "/signin/phone" : "/signin"}
      className="flex items-center gap-1.5 text-base font-semibold text-body"
    >
      {isEmailMethod ? <PhoneIcon width={16} height={16} /> : <MailIcon width={16} height={16} />}
      {isEmailMethod ? "Use Mobile Number" : "Use Email"}
    </Link>
  );

  return (
    <AuthCard
      footer={
        isEmailMethod && (
          <>
            <Button
              variant="secondary"
              size="md"
              className="rounded-xl"
              onClick={() => router.push("/signup/profile")}
            >
              <GoogleIcon /> Sign in with Google
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="rounded-xl"
              onClick={() => router.push("/signup/profile")}
            >
              <AppleIcon /> Sign in with Apple
            </Button>
          </>
        )
      }
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <div
          aria-hidden
          className="size-[72px] rounded-full bg-[conic-gradient(#eee_25%,#fafafa_0_50%,#eee_0_75%,#fafafa_0)] bg-[length:8px_8px]"
        />
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold text-heading">Welcome to Creators.app</h1>
          <p className="text-base text-body">Please sign in or sign up below.</p>
        </div>
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <TextField
          label={isEmailMethod ? "Email" : "Mobile number"}
          labelAction={switchLink}
          type={isEmailMethod ? "email" : "tel"}
          inputMode={isEmailMethod ? "email" : "tel"}
          autoComplete={isEmailMethod ? "email" : "tel"}
          placeholder={isEmailMethod ? "you@email.com" : "+91 00000 00000"}
          value={value}
          error={error}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
        />
        <Button type="submit" disabled={!value.trim()}>
          {isEmailMethod ? "Continue with Email" : "Send Code"}
        </Button>
      </form>
    </AuthCard>
  );
}
