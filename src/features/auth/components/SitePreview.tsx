import Image from "next/image";
import { ShareLinkIcon, UserIcon } from "@/components/ui/Icons";

const Tile = ({ className = "" }: { className?: string }) => (
  <div className={`rounded bg-placeholder ${className}`} />
);

/** One feed post: a big image beside a 2×2 grid, the last tile showing how many more there are. */
function Post({ when, caption, more }: { when: string; caption: string; more?: number }) {
  return (
    <article className="rounded-lg border border-line p-2">
      <p className="text-[8px] text-muted">{when}</p>
      <div className="mt-1 grid h-28 grid-cols-[1.4fr_1fr_1fr] grid-rows-2 gap-1">
        <Tile className="row-span-2" />
        <Tile />
        <Tile />
        <Tile />
        <div className="relative overflow-hidden rounded">
          <Tile className="absolute inset-0" />
          {more && (
            <span className="absolute inset-0 grid place-items-center bg-ink/60 text-[10px] font-semibold text-white">
              +{more}
            </span>
          )}
        </div>
      </div>
      <p className="mt-1.5 text-[8px] leading-snug text-body">{caption}</p>
    </article>
  );
}

/** 3g: the creator's site as fans will see it, in the chosen colour and font. */
export function SitePreview({
  name,
  handle,
  photo,
  accent,
  font,
}: {
  name: string;
  handle: string;
  photo: string | null;
  accent: string;
  font: string;
}) {
  const fill = { background: accent };
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-white"
      style={{ fontFamily: font }}
      aria-label="Website preview"
    >
      <div className="flex items-center gap-2 border-b border-line bg-field px-3 py-2">
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-line" />
          ))}
        </span>
        <span className="rounded bg-white px-2 py-0.5 text-[10px] text-muted">
          creators.app/{handle}
        </span>
      </div>

      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-[10px]">
        <nav className="flex gap-4">
          <span className="border-b-2 border-ink pb-0.5 font-semibold text-heading">Home</span>
          <span className="text-muted">Exclusive</span>
        </nav>
        <div className="flex items-center gap-3">
          <span className="text-heading">Log in</span>
          <span className="rounded-md px-2.5 py-1 font-medium text-white" style={fill}>
            Join
          </span>
          <ShareLinkIcon width={12} height={12} className="text-muted" aria-label="Share" />
        </div>
      </div>

      <div className="grid gap-3 p-3 sm:grid-cols-[170px_minmax(0,1fr)_150px]">
        {/* Profile */}
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-lg border border-line">
            <div className="h-28 bg-[linear-gradient(180deg,#f6b26b_0%,#e47b5a_45%,#5b3a6e_100%)]" />
            <div className="-mt-7 flex flex-col items-center px-3 pb-3 text-center">
              <div className="relative size-14 overflow-hidden rounded-full border-2 border-white bg-placeholder">
                {photo ? (
                  <Image src={photo} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <UserIcon className="m-auto mt-3.5 text-body" width={24} height={24} />
                )}
              </div>
              <p className="mt-1 text-xs font-semibold text-heading">
                {name} <span style={{ color: accent }}>✓</span>
              </p>
              <p className="mt-1 text-[8px] leading-snug text-muted">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s
                helping me build a life that feels good, one mindful step at a time.{" "}
                <span className="font-medium text-heading">see more</span>
              </p>
              <div className="mt-2 grid w-full grid-cols-2 gap-1">
                <span className="rounded py-1 text-[8px] font-medium text-white" style={fill}>
                  Send Enquiry
                </span>
                <span className="rounded border border-line py-1 text-[8px] text-heading">
                  Connect ▾
                </span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-line p-2">
            <p className="text-[9px] font-semibold text-heading">Highlights</p>
            <div className="mt-1.5 flex justify-between">
              {["Flows", "Travel", "Food", "Q&A", "Retreat"].map((h) => (
                <span key={h} className="flex flex-col items-center gap-0.5 text-[7px] text-muted">
                  <span className="size-5 rounded-full bg-placeholder" />
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-1 text-[8px]">
            <span className="rounded-full bg-ink px-2 py-0.5 text-white">All</span>
            <span className="rounded-full border border-line px-2 py-0.5 text-body">
              Members Only
            </span>
            <span className="rounded-full border border-line px-2 py-0.5 text-body">Public</span>
          </div>
          <p className="text-[9px] font-semibold text-heading">Recent</p>
          <Post
            when="Pinned · 1d ago"
            caption="Sunday market haul + what's in my studio bag this week"
            more={3}
          />
          <Post
            when="3d ago"
            caption="Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies…"
          />
        </div>

        {/* Promotions */}
        <div className="flex flex-col gap-2">
          <div className="rounded-lg p-2.5 text-white" style={fill}>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[7px] font-semibold uppercase">
              Upcoming event
            </span>
            <p className="mt-1.5 text-[10px] leading-tight font-semibold">
              Live Q&amp;A: Building a Slow Morning Routine
            </p>
            <span className="mt-2 inline-block rounded bg-white px-2 py-0.5 text-[8px] font-medium text-heading">
              Set Reminder
            </span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold text-heading">Subscriptions</p>
            <span className="text-[8px] text-muted">View all</span>
          </div>
          {[
            ["Community", "₹199/mo", "Community posts & Lives"],
            ["Inner Circle", "₹599/mo", "Everything + 1:1 access"],
          ].map(([title, price, perks]) => (
            <div key={title} className="rounded-lg border border-line p-2">
              <p className="text-[9px] font-semibold text-heading">{title}</p>
              <p className="text-[9px] text-heading">{price}</p>
              <p className="mt-0.5 text-[7px] text-muted">{perks}</p>
              <span
                className="mt-1.5 block rounded py-1 text-center text-[8px] font-medium text-white"
                style={fill}
              >
                Subscribe
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
