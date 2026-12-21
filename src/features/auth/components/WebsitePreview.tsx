"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { UserIcon } from "@/components/ui/Icons";
import { useAuthFlow } from "../AuthFlowContext";

const COLORS = [
  { name: "Purple", value: "#592eff" },
  { name: "Charcoal", value: "#1b1a20" },
  { name: "Orange", value: "#f25c05" },
  { name: "Red", value: "#e5363d" },
];
const FONTS = [
  { name: "Geist", css: "var(--font-geist-sans)" },
  { name: "Figtree", css: "ui-rounded, system-ui" },
  { name: "DM Sans", css: "system-ui" },
  { name: "Urbanist", css: "ui-sans-serif" },
];

/** 3g: "Here's your website", preview and customise. */
export function WebsitePreview() {
  const router = useRouter();
  const { profile } = useAuthFlow();
  const [color, setColor] = useState(COLORS[0]);
  const [font, setFont] = useState(FONTS[0]);
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ") || "Maya Chen";
  const handle = profile.username || "mayachen";

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="text-center">
        <h1 className="text-2xl font-bold text-heading">Here&apos;s your website</h1>
        <p className="mt-1 text-sm text-body">
          Preview and customize the look — you can always change this later.
        </p>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div
          className="overflow-hidden rounded-xl border border-line"
          style={{ fontFamily: font.css }}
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
          <div className="grid gap-4 p-4 sm:grid-cols-[180px_1fr]">
            <div className="flex flex-col items-center gap-2 rounded-lg border border-line p-4 text-center">
              <div className="relative size-16 overflow-hidden rounded-full bg-placeholder">
                {profile.photo ? (
                  <Image src={profile.photo} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <UserIcon className="m-auto mt-4 text-body" width={30} height={30} />
                )}
              </div>
              <p className="text-sm font-semibold text-heading">{name}</p>
              <p className="text-[11px] text-muted">Wellness creator · Yoga & mindful living</p>
              <span
                className="w-full rounded-md py-1.5 text-[11px] text-white"
                style={{ background: color.value }}
              >
                Book a Session
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="aspect-[2] rounded-lg bg-placeholder" />
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="aspect-square rounded bg-placeholder" />
                ))}
              </div>
              <span
                className="w-fit rounded-md px-3 py-1.5 text-[11px] text-white"
                style={{ background: color.value }}
              >
                Subscribe
              </span>
            </div>
          </div>
        </div>
        <aside className="flex flex-col gap-4">
          <div className="rounded-xl border border-line p-5">
            <h2 className="text-sm font-semibold text-heading">Make it yours</h2>
            <p className="mt-1 text-xs text-muted">
              Pick a look for your site. You can change this anytime.
            </p>
            <fieldset className="mt-5">
              <legend className="text-xs font-medium text-heading">Color</legend>
              <div className="mt-2 flex gap-4">
                {COLORS.map((c) => (
                  <label
                    key={c.name}
                    className="flex flex-col items-center gap-1 text-[10px] text-body"
                  >
                    <input
                      type="radio"
                      name="color"
                      className="peer sr-only"
                      checked={c === color}
                      onChange={() => setColor(c)}
                    />
                    <span
                      className="size-7 rounded-full ring-2 ring-transparent ring-offset-2 peer-checked:ring-heading peer-focus-visible:outline-2"
                      style={{ background: c.value }}
                    />
                    {c.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-5 flex flex-col gap-2">
              <legend className="mb-2 text-xs font-medium text-heading">Font</legend>
              {FONTS.map((f) => (
                <label
                  key={f.name}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border bg-field px-3 py-2 text-xs ${
                    f === font ? "border-heading" : "border-transparent"
                  }`}
                  style={{ fontFamily: f.css }}
                >
                  <input
                    type="radio"
                    name="font"
                    className="sr-only"
                    checked={f === font}
                    onChange={() => setFont(f)}
                  />
                  <span className="text-muted">Aa</span> {f.name}
                </label>
              ))}
            </fieldset>
          </div>
          <ul className="flex flex-col gap-2 rounded-xl border border-line p-5 text-xs text-body">
            <li>Post exclusive content for your subscribers</li>
            <li>Sell memberships & one-off unlocks</li>
            <li>Replace every other bio link with this one</li>
          </ul>
        </aside>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="brand" fullWidth={false} onClick={() => router.push("/bookings")}>
          Complete Building the Website
        </Button>
        <Button variant="secondary" fullWidth={false} onClick={() => router.push("/bookings")}>
          Skip to Dashboard
        </Button>
      </div>
    </main>
  );
}
