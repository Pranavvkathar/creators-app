import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "brand" | "danger" | "outline" | "dangerOutline";
type Size = "lg" | "md" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white disabled:bg-disabled disabled:text-disabled-text",
  brand: "bg-brand text-white disabled:bg-disabled disabled:text-disabled-text",
  secondary: "border border-line bg-field text-heading hover:bg-chip",
  danger:
    "bg-error text-white hover:bg-error-hover disabled:bg-disabled disabled:text-disabled-text",
  outline: "border border-line bg-white text-heading hover:bg-field",
  dangerOutline: "border border-error/40 bg-white text-error hover:bg-error-soft",
};
const sizes: Record<Size, string> = {
  lg: "h-12 px-5 text-base", // primary actions: 48px in the design
  md: "h-[42px] px-5 text-base", // Google / Apple
  sm: "h-8 px-3 text-[13px] whitespace-nowrap", // dashboard actions
};

/** The app's button. Full width by default; `size="sm"` is used on the dashboard. */
export function Button({
  variant = "primary",
  size = "lg",
  fullWidth = true,
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}) {
  return (
    <button
      type={type}
      className={`flex items-center justify-center gap-2.5 rounded-lg font-medium transition-colors disabled:cursor-not-allowed ${
        fullWidth ? "w-full" : "w-fit"
      } ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
