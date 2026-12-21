"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePersistedState } from "@/lib/persisted";

export interface Profile {
  firstName: string;
  lastName: string;
  username: string;
  photo: string | null;
}

type Details = { email: string; phone: string; profile: Profile };

interface AuthFlow extends Details {
  /** False until the saved details are read from localStorage, just after the page loads. */
  loaded: boolean;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setProfile: (profile: Profile) => void;
}

const EMPTY: Details = {
  email: "",
  phone: "",
  profile: { firstName: "", lastName: "", username: "", photo: null },
};

const AuthFlowContext = createContext<AuthFlow | null>(null);

/**
 * Keeps what the creator typed while they move between the sign-in steps. It is stored in
 * localStorage, so a reload mid-sign-up doesn't send them back to the start.
 */
export function AuthFlowProvider({ children }: { children: ReactNode }) {
  const [details, setDetails, loaded] = usePersistedState("auth", EMPTY);
  const value = useMemo(
    () => ({
      ...details,
      loaded,
      setEmail: (email: string) => setDetails((d) => ({ ...d, email })),
      setPhone: (phone: string) => setDetails((d) => ({ ...d, phone })),
      setProfile: (profile: Profile) => setDetails((d) => ({ ...d, profile })),
    }),
    [details, setDetails, loaded],
  );
  return <AuthFlowContext value={value}>{children}</AuthFlowContext>;
}

/** The sign-in details; must be used inside AuthFlowProvider. */
export function useAuthFlow() {
  const flow = useContext(AuthFlowContext);
  if (!flow) throw new Error("useAuthFlow must be used inside AuthFlowProvider");
  return flow;
}
