import Link from "next/link";

/**
 * "Dummy Landing page of the Product" from the design. The auth screens show it
 * blurred behind their card, so it takes an `inert` flag for that use.
 */
export function LandingPage({ inert = false }: { inert?: boolean }) {
  return (
    <div className="min-h-full bg-[#fafafa]" inert={inert} aria-hidden={inert || undefined}>
      <header className="flex items-center justify-between px-6 py-3">
        <div className="h-6 w-24 rounded bg-placeholder" aria-label="Logo" />
        <nav className="hidden gap-10 text-xs text-muted sm:flex">
          {["Nav 1", "Nav 2", "Nav 3", "Nav 4"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/signin" className="text-heading">
            Sign In
          </Link>
          <Link href="/signin" className="rounded-md bg-ink px-3 py-2 text-white">
            Join as a Creator
          </Link>
        </div>
      </header>
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-14 pb-20 text-center">
        <p className="text-[10px] tracking-[0.2em] text-muted uppercase">
          Placeholder eyebrow text
        </p>
        <h1 className="mt-4 max-w-xl text-4xl leading-tight font-bold text-heading sm:text-5xl">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-5 max-w-md text-sm text-body">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="mt-6 flex gap-3 text-xs">
          <Link href="/signin" className="rounded-md bg-[#4a4a4a] px-4 py-2 text-white">
            Get Started
          </Link>
          <span className="rounded-md border border-line bg-white px-4 py-2 text-heading">
            Learn More
          </span>
        </div>
        <div className="mt-10 flex aspect-[2.2] w-full items-center justify-center bg-placeholder text-[10px] tracking-widest text-muted uppercase">
          Image placeholder
        </div>
      </main>
    </div>
  );
}
