import { SignInForm } from "@/features/auth/components/SignInForm";
import { AfterLoad } from "@/features/auth/components/RequireIdentity";

export const metadata = { title: "Sign in · Creators.app" };

export default function SignInPage() {
  return (
    <AfterLoad>
      <SignInForm method="email" />
    </AfterLoad>
  );
}
