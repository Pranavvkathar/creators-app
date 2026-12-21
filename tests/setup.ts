import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { act } from "react";
import { afterEach, vi } from "vitest";
import { resetDemo } from "@/lib/persisted";

// Each test starts from the seed data: nothing carried over in localStorage.
afterEach(() => {
  cleanup();
  act(() => resetDemo());
});

// The App Router isn't mounted in unit tests, so its hooks are replaced with spies.
export const router = { push: vi.fn(), replace: vi.fn(), back: vi.fn(), prefetch: vi.fn() };
vi.mock("next/navigation", () => ({
  useRouter: () => router,
  usePathname: () => "/",
}));
