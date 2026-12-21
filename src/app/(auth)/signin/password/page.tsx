import { PasswordForm } from "@/features/auth/components/PasswordForm";

export const metadata = { title: "Enter your password · Creators.app" };

export default function EnterPasswordPage() {
  return <PasswordForm mode="enter" />;
}
