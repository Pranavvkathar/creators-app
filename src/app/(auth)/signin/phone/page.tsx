import { SignInForm } from "@/features/auth/components/SignInForm";

export const metadata = { title: "Sign in with mobile · Creators.app" };

export default function PhoneSignInPage() {
  return <SignInForm method="phone" />;
}
