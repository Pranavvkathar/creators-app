"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ComponentType, type SVGProps } from "react";
import {
  BoltIcon,
  BookIcon,
  CalendarIcon,
  ChartIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  HandshakeIcon,
  HomeIcon,
  MessageIcon,
  PostsIcon,
  WalletIcon,
} from "@/components/ui/Icons";
import { resetDemo } from "@/lib/persisted";
import { CREATOR } from "@/mocks/bookings";

type Item = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href?: string;
  badge?: number;
};
const SECTIONS: { title: string; items: Item[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Home", icon: HomeIcon, href: "/dashboard" },
      { label: "Bookings", icon: CalendarIcon, href: "/bookings" },
      { label: "Messages", icon: MessageIcon },
      { label: "Analytics", icon: ChartIcon },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Brands & Work", icon: HandshakeIcon, badge: 3 },
      { label: "DM Automation", icon: BoltIcon },
      { label: "Scheduling Posts", icon: PostsIcon },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Wallet & Earnings", icon: WalletIcon },
      { label: "Learn & Earn", icon: BookIcon },
    ],
  },
];

const itemClass = "flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px]";

/** The dashboard sidebar. Only Home and Bookings are part of this prototype. */
export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 flex h-screen w-[220px] shrink-0 flex-col border-r border-line bg-sidebar px-3 py-5">
      <Link href="/dashboard" className="flex items-center gap-2 px-2 text-[15px] font-semibold">
        <span className="size-5 rounded-[5px] bg-ink" aria-hidden />
        Creators.app
      </Link>

      <p className="mt-5 px-2 text-[10px] font-medium tracking-wide text-muted uppercase">
        Your website
      </p>
      <a
        href={`https://${CREATOR.site}`}
        className="mt-1.5 flex items-center gap-2 rounded-lg border border-line bg-white px-2 py-2 text-[13px]"
      >
        <span className="grid size-7 place-items-center rounded-full bg-ink text-[10px] font-semibold text-white">
          {CREATOR.initials}
        </span>
        <span className="flex-1 truncate">{CREATOR.site}</span>
        <ChevronRightIcon width={14} height={14} className="text-muted" />
      </a>

      <nav aria-label="Dashboard" className="mt-4 flex-1 space-y-4 overflow-y-auto">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-[10px] font-medium tracking-wide text-muted uppercase">
              {section.title}
            </p>
            <ul className="mt-1 space-y-0.5">
              {section.items.map(({ label, icon: Icon, href, badge }) => {
                const active = href !== undefined && pathname.startsWith(href);
                const content = (
                  <>
                    <Icon width={15} height={15} />
                    <span className="flex-1 text-left">{label}</span>
                    {badge !== undefined && badge > 0 && (
                      <span className="grid size-4 place-items-center rounded-full bg-error text-[10px] font-semibold text-white">
                        {badge}
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`${itemClass} ${active ? "border border-line bg-white font-medium text-heading" : "text-body hover:bg-white"}`}
                      >
                        {content}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        title="Not part of this prototype"
                        className={`${itemClass} text-body hover:bg-white`}
                      >
                        {content}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <AccountMenu />
    </aside>
  );
}

/** The account card. Its menu can wipe the demo's saved data to start over. */
function AccountMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative mt-3">
      {open && (
        <div className="absolute inset-x-0 bottom-full mb-1 rounded-lg border border-line bg-white p-1 shadow-card">
          <button
            type="button"
            onClick={() => {
              resetDemo();
              router.push("/");
            }}
            className="w-full rounded-md px-2 py-1.5 text-left text-[13px] text-heading hover:bg-field"
          >
            Reset demo data
            <span className="block text-[11px] text-muted">Clears what this browser saved</span>
          </button>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 rounded-lg border border-line bg-white px-2 py-2 text-left"
      >
        <span className="grid size-7 place-items-center rounded-full bg-ink text-[10px] font-semibold text-white">
          KD
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-medium">Karina Dang</span>
          <span className="block truncate text-[11px] text-muted">karina@creators.app</span>
        </span>
        <ChevronDownIcon width={14} height={14} className="text-muted" />
      </button>
    </div>
  );
}
