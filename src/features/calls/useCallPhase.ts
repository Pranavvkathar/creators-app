"use client";

import { useSyncExternalStore } from "react";

/**
 * Where we are relative to the next call (Kabir, today 4:00 PM).
 * - later: more than 10 minutes away, the join button is locked
 * - soon:  inside the 10-minute join window
 * - live:  the call has started
 *
 * There is no real clock or backend in this demo, so the phase comes from the URL:
 * add ?call=soon or ?call=live to any dashboard page.
 */
export type CallPhase = "later" | "soon" | "live";

function read(): CallPhase {
  const value = new URLSearchParams(window.location.search).get("call");
  return value === "soon" || value === "live" ? value : "later";
}
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/** Reads the call phase from `?call=` in the URL. */
export function useCallPhase(): CallPhase {
  return useSyncExternalStore(subscribe, read, () => "later");
}
