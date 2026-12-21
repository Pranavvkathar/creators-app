import { LandingPage } from "@/components/landing/LandingPage";

/** Every sign-in step floats over the blurred landing page, as in the design. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blur-[3px]">
        <LandingPage inert />
      </div>
      <div className="absolute inset-0 bg-white/60" />
      <div className="relative flex min-h-screen items-start justify-center px-4 pt-[18vh] pb-10">
        {children}
      </div>
    </div>
  );
}
