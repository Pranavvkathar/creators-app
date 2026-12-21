import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "brand";
type Size = "lg" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white disabled:bg-disabled disabled:text-disabled-text",
  brand: "bg-brand text-white disabled:bg-disabled disabled:text-disabled-text",
  secondary: "border border-line bg-field text-heading hover:bg-chip",
};
const sizes: Record<Size, string> = {
  lg: "h-12 text-base", // primary actions: 48px in the design
  md: "h-[42px] text-base", // Google / Apple
};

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
      className={`flex items-center justify-center gap-2.5 rounded-lg px-5 font-medium transition-colors disabled:cursor-not-allowed ${
        fullWidth ? "w-full" : "w-fit"
      } ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
