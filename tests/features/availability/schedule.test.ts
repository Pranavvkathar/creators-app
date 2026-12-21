import { describe, expect, it } from "vitest";
import {
  copyHours,
  formatSpan,
  formatTime,
  nextRange,
  rangeError,
  sameHours,
} from "@/features/availability/schedule";
import { DEFAULT_WEEK } from "@/mocks/availability";

describe("schedule helpers", () => {
  it("formats minutes as a 12-hour time", () => {
    expect(formatTime(600)).toBe("10:00 AM");
    expect(formatTime(780)).toBe("1:00 PM");
    expect(formatTime(0)).toBe("12:00 AM");
    expect(formatTime(24 * 60)).toBe("12:00 AM");
  });

  it("copies a day's hours onto the chosen days only", () => {
    const week = copyHours(DEFAULT_WEEK, "Monday", ["Wednesday", "Sunday"]);
    const [mon, tue, wed, , , , sun] = week;
    expect(sameHours(wed, mon)).toBe(true);
    expect(sameHours(sun, mon)).toBe(true);
    expect(sun.enabled).toBe(true);
    expect(tue).toBe(DEFAULT_WEEK[1]);
    // The copy is independent of the source.
    expect(wed.ranges[0]).not.toBe(mon.ranges[0]);
  });

  it("adds the next hour after the last range", () => {
    expect(nextRange(DEFAULT_WEEK[2])).toEqual({ start: 19 * 60, end: 20 * 60 });
    expect(
      nextRange({ name: "X", enabled: true, ranges: [{ start: 1200, end: 1400 }] }),
    ).toBeNull();
  });

  it("flags backwards and overlapping ranges", () => {
    expect(rangeError([{ start: 600, end: 540 }])).toMatch(/after the start/);
    expect(
      rangeError([
        { start: 600, end: 780 },
        { start: 720, end: 900 },
      ]),
    ).toMatch(/overlap/);
    expect(rangeError(DEFAULT_WEEK[0].ranges)).toBeNull();
  });

  it("formats unavailable spans", () => {
    expect(formatSpan(new Date(2026, 9, 15), new Date(2026, 9, 18))).toBe("15–18");
    expect(formatSpan(new Date(2026, 9, 30), new Date(2026, 10, 2))).toBe("Oct 30 – Nov 2");
  });
});
