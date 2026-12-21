"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthFlow } from "../AuthFlowContext";

/** Steps after the first need an email or phone; on a fresh load, start over. */
export function RequireIdentity({ children }: { children: ReactNode }) {
  const { email, phone } = useAuthFlow();
  const router = useRouter();
  const missing = !email && !phone;
  useEffect(() => {
    if (missing) router.replace("/signin");
  }, [missing, router]);
  return missing ? null : children;
}
