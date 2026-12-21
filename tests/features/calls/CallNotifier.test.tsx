import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CallNotifier } from "@/features/calls/CallNotifier";
import { seedSetUpBookings } from "../../seed";

const at = (search: string) => window.history.replaceState({}, "", `/${search}`);

describe("CallNotifier", () => {
  beforeEach(seedSetUpBookings);
  afterEach(() => at(""));

  it("stays hidden for a creator who hasn't set up bookings", () => {
    window.localStorage.clear();
    at("?call=soon");
    render(<CallNotifier />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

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

  it("also shows on the bookings pages, since it appears wherever the creator is", () => {
    at("bookings/availability?call=soon");
    render(<CallNotifier />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("asks to join once the call is live", () => {
    at("?call=live");
    render(<CallNotifier />);
    expect(screen.getByRole("alert")).toHaveTextContent("Kabir is waiting");
    expect(screen.getByRole("link", { name: /join now/i })).toBeInTheDocument();
  });
});
