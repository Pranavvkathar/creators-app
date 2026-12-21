import { SignInForm } from "@/features/auth/components/SignInForm";
import { AfterLoad } from "@/features/auth/components/RequireIdentity";

export const metadata = { title: "Sign in with mobile · Creators.app" };

export default function PhoneSignInPage() {
  return (
    <AfterLoad>
      <SignInForm method="phone" />
    </AfterLoad>
  );
}
