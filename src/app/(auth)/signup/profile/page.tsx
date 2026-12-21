import { ProfileForm } from "@/features/auth/components/ProfileForm";
import { AfterLoad } from "@/features/auth/components/RequireIdentity";

export const metadata = { title: "Complete your profile · Creators.app" };

export default function ProfilePage() {
  return (
    <AfterLoad>
      <ProfileForm />
    </AfterLoad>
  );
}
