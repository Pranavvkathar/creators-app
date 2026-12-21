/** C51 backdrop: the dashboard home. Its widgets are outside this assignment, so they are placeholders. */
export function HomePage() {
  return (
    <div className="px-8 py-7">
      <h1 className="text-[22px] font-semibold text-heading">Good afternoon, Aanya</h1>
      <p className="mt-1 text-[13px] text-muted">
        Here&apos;s what&apos;s happening with your page today.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[88px] rounded-xl border border-line p-4">
            <div className="h-2.5 w-20 rounded bg-chip" />
            <div className="mt-3 h-4 w-12 rounded bg-chip" />
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-2" aria-hidden>
        {[0, 1].map((i) => (
          <div key={i} className="h-[300px] space-y-3 rounded-xl border border-line p-5">
            {[40, 28, 36, 24, 32, 20].map((w, j) => (
              <div key={j} className="h-2.5 rounded bg-chip" style={{ width: `${w * 2}%` }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
