"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthFlow } from "../AuthFlowContext";

/**
 * Steps after the first need an email or phone. Once the saved details have loaded, a visitor
 * without either is sent back to the start.
 */
export function RequireIdentity({ children }: { children: ReactNode }) {
  const { email, phone, loaded } = useAuthFlow();
  const router = useRouter();
  const missing = loaded && !email && !phone;
  useEffect(() => {
    if (missing) router.replace("/signin");
  }, [missing, router]);
  return loaded && !missing ? children : null;
}

/** Renders its children only after the saved details have loaded, so forms start from them. */
export function AfterLoad({ children }: { children: ReactNode }) {
  return useAuthFlow().loaded ? children : null;
}
