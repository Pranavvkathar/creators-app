"use client";

import { useId, type KeyboardEvent, type ReactNode } from "react";
import { CloseIcon } from "./Icons";
import { useDialogFocus } from "./useDialogFocus";

/**
 * A centred dialog over a dimmed page. Escape and the backdrop close it. Escape is handled on
 * the dialog itself, so with a dialog open over a panel only the top one closes.
 */
export function Modal({
  title,
  subtitle,
  onClose,
  children,
  footer,
  width = "max-w-[440px]",
  showClose = true,
}: {
  title: string;
  subtitle?: ReactNode;
  onClose: () => void;
  children?: ReactNode;
  footer?: ReactNode;
  width?: string;
  showClose?: boolean;
}) {
  const titleId = useId();
  const panel = useDialogFocus<HTMLDivElement>();
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    e.stopPropagation();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`w-full ${width} rounded-2xl bg-white p-6 shadow-card outline-none`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-heading">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
          </div>
          {showClose && (
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded-md p-1 text-muted hover:bg-chip"
            >
              <CloseIcon />
            </button>
          )}
        </div>
        {children && <div className="mt-5">{children}</div>}
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
