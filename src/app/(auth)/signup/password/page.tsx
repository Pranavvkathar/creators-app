import { PasswordForm } from "@/features/auth/components/PasswordForm";

export const metadata = { title: "Create a password · Creators.app" };

export default function CreatePasswordPage() {
  return <PasswordForm mode="create" />;
}
