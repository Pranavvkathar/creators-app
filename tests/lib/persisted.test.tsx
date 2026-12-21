import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { resetDemo, usePersistedState } from "@/lib/persisted";

const START = { count: 0, when: new Date(2026, 9, 5) };

function Counter() {
  const [value, setValue] = usePersistedState("test-counter", START);
  return (
    <button type="button" onClick={() => setValue((v) => ({ ...v, count: v.count + 1 }))}>
      {value.count} · {value.when.getDate()}
    </button>
  );
}

describe("usePersistedState", () => {
  it("keeps the value in localStorage, dates included, until the demo is reset", async () => {
    const { unmount } = render(<Counter />);
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("1 · 5");
    expect(window.localStorage.getItem("creators-app:test-counter")).toContain('"count":1');
    unmount();

    render(<Counter />);
    expect(screen.getByRole("button")).toHaveTextContent("1 · 5");
    act(() => resetDemo());
    expect(screen.getByRole("button")).toHaveTextContent("0 · 5");
    expect(window.localStorage.getItem("creators-app:test-counter")).toBeNull();
  });
});
