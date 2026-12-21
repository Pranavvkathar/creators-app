import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { CallNotifier } from "@/features/calls/CallNotifier";

const at = (search: string) => window.history.replaceState({}, "", `/${search}`);

describe("CallNotifier", () => {
  afterEach(() => at(""));

  it("stays hidden while the call is far off", () => {
    render(<CallNotifier />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("offers the lobby 10 minutes before and can be dismissed", async () => {
    at("?call=soon");
    render(<CallNotifier />);
    expect(screen.getByRole("alert")).toHaveTextContent("Your call with Kabir is coming up");
    expect(screen.getByRole("link", { name: /open lobby/i })).toHaveAttribute(
      "href",
      "/bookings?call=soon",
    );
    await userEvent.click(screen.getByRole("button", { name: "Remind me in 5 min" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("asks to join once the call is live", () => {
    at("?call=live");
    render(<CallNotifier />);
    expect(screen.getByRole("alert")).toHaveTextContent("Kabir is waiting");
    expect(screen.getByRole("link", { name: /join now/i })).toBeInTheDocument();
  });
});
