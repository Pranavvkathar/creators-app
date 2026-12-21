import type { ReactNode } from "react";
import { WarningIcon } from "./Icons";

/** A red error line under a field, announced to screen readers. */
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="flex items-center gap-2 text-sm text-error">
      <WarningIcon className="shrink-0 text-heading" width={16} height={16} />
      <span>{children}</span>
    </p>
  );
}
