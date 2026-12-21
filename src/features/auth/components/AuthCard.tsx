import type { ReactNode } from "react";

/** The white card every sign-in step sits in, with an optional footer (Google / Apple). */
export function AuthCard({
  children,
  footer,
  width = "max-w-[558px]",
  padding = "px-6 py-10 sm:px-12",
}: {
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
  padding?: string;
}) {
  return (
    <section className={`w-full border-line shadow-card ${width} rounded-3xl border bg-white`}>
      <div className={`flex flex-col gap-6 ${padding}`}>{children}</div>
      {footer && (
        <div className="flex flex-col gap-3 border-t border-line px-6 py-8 sm:px-12">{footer}</div>
      )}
    </section>
  );
}

/** A step's title and subtitle. */
export function AuthHeading({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-xl font-semibold text-heading">{title}</h1>
      {subtitle && <p className="text-base text-body">{subtitle}</p>}
    </div>
  );
}
