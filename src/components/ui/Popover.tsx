"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A small floating panel anchored under its trigger. Clicking outside or Escape closes it. */
export function Popover({
  onClose,
  children,
  className = "right-0 top-full mt-1",
  label,
}: {
  onClose: () => void;
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={label}
      className={`absolute z-40 rounded-xl border border-line bg-white p-2 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}
