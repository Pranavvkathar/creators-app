"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export interface Profile {
  firstName: string;
  lastName: string;
  username: string;
  photo: string | null;
}

interface AuthFlow {
  email: string;
  phone: string;
  profile: Profile;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setProfile: (profile: Profile) => void;
}

const AuthFlowContext = createContext<AuthFlow | null>(null);

/** Keeps what the creator typed while they move between the sign-in steps. */
export function AuthFlowProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profile, setProfile] = useState<Profile>({
    firstName: "",
    lastName: "",
    username: "",
    photo: null,
  });
  const value = useMemo(
    () => ({ email, phone, profile, setEmail, setPhone, setProfile }),
    [email, phone, profile],
  );
  return <AuthFlowContext value={value}>{children}</AuthFlowContext>;
}

export function useAuthFlow() {
  const flow = useContext(AuthFlowContext);
  if (!flow) throw new Error("useAuthFlow must be used inside AuthFlowProvider");
  return flow;
}
