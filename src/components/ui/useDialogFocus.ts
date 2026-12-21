"use client";

import { useEffect, useRef } from "react";

/**
 * Moves focus into a dialog when it opens and back to whatever opened it when it closes.
 * Put the returned ref on the dialog element; give that element tabIndex={-1}.
 */
export function useDialogFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => opener?.focus?.();
  }, []);
  return ref;
}
