import { SignInForm } from "@/features/auth/components/SignInForm";

export const metadata = { title: "Sign in · Creators.app" };

export default function SignInPage() {
  return <SignInForm method="email" />;
}
