"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { FieldError } from "./FieldError";
import { EyeIcon, EyeOffIcon } from "./Icons";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode;
  /** Shown beside the label, on the right, e.g. "Use Mobile Number". */
  labelAction?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  hideLabel?: boolean;
  labelClass?: string;
};

/** A labelled input with an error or hint line. Password fields get a show/hide toggle. */
export function TextField({
  label,
  labelAction,
  error,
  hint,
  hideLabel,
  labelClass = "text-heading text-base font-semibold",
  type = "text",
  className = "",
  id,
  ...input
}: Props) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {(label || labelAction) && (
        <div className="flex items-center justify-between">
          <label htmlFor={fieldId} className={`${labelClass} ${hideLabel ? "sr-only" : ""}`}>
            {label}
          </label>
          {labelAction}
        </div>
      )}
      <div className="relative">
        <input
          id={fieldId}
          type={isPassword && shown ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`h-[55px] w-full rounded-[10px] border bg-white px-4 text-base text-heading transition-colors placeholder:text-muted ${
            error ? "border-error" : "border-line focus:border-heading"
          } ${isPassword ? "pr-12" : ""}`}
          {...input}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-body"
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {error ? (
        <FieldError id={`${fieldId}-error`}>{error}</FieldError>
      ) : (
        hint && (
          <p id={`${fieldId}-hint`} className="text-sm text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
