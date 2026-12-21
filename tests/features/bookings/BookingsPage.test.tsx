import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { BookingsPage } from "@/features/bookings/components/BookingsPage";
import { seedSetUpBookings } from "../../seed";

const upcoming = () => screen.getByRole("region", { name: /upcoming/i });

describe("BookingsPage", () => {
  beforeEach(seedSetUpBookings);

  it("lists requests, upcoming calls and the locked next-call button", () => {
    render(<BookingsPage />);
    expect(screen.getByRole("heading", { name: "Bookings" })).toBeInTheDocument();
    expect(screen.getByRole("article", { name: /priya sharma/i })).toBeInTheDocument();
    expect(screen.getByRole("article", { name: /rohan mehta/i })).toBeInTheDocument();
    expect(within(upcoming()).getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Opens at 3:50 PM" })).toBeDisabled();
  });

  it("accepting moves the request into upcoming, and Undo puts it back", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    const priya = screen.getByRole("article", { name: /priya sharma/i });
    await user.click(within(priya).getByRole("button", { name: "Accept" }));

    expect(screen.queryByRole("article", { name: /priya sharma/i })).not.toBeInTheDocument();
    expect(within(upcoming()).getByText("Priya Sharma")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Booked · Priya Sharma");

    await user.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByRole("article", { name: /priya sharma/i })).toBeInTheDocument();
  });

  it("declining needs a reason and confirms the refund", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    const priya = screen.getByRole("article", { name: /priya sharma/i });
    await user.click(within(priya).getByRole("button", { name: "Decline" }));

    const dialog = screen.getByRole("dialog", { name: "Decline Priya's request?" });
    const confirm = within(dialog).getByRole("button", { name: "Decline request" });
    expect(confirm).toBeDisabled();

    await user.click(within(dialog).getByRole("button", { name: "Fully booked this week" }));
    await user.type(within(dialog).getByRole("textbox"), "Sorry!");
    expect(within(dialog).getByText("6 / 300")).toBeInTheDocument();
    await user.click(confirm);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByRole("article", { name: /priya sharma/i })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Request declined · Priya is refunded ₹1,500",
    );
  });

  it("opens request details in a side panel", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    const rohan = screen.getByRole("article", { name: /rohan mehta/i });
    await user.click(within(rohan).getByRole("button", { name: /view details/i }));

    const panel = screen.getByRole("dialog", { name: "Rohan Mehta" });
    expect(within(panel).getByText("₹800 paid")).toBeInTheDocument();
    expect(within(panel).getByText(/Message from Rohan/)).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("cancels an upcoming call from its menu", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    await user.click(screen.getByRole("button", { name: "More actions for Meera Iyer" }));
    await user.click(screen.getByRole("button", { name: "Cancel call" }));
    await user.click(
      within(screen.getByRole("dialog", { name: /cancel your call with meera/i })).getByRole(
        "button",
        { name: "Cancel call" },
      ),
    );
    expect(within(upcoming()).queryByText("Meera Iyer")).not.toBeInTheDocument();
  });
});

describe("BookingsPage, brands and bulk actions", () => {
  beforeEach(seedSetUpBookings);

  it("switches to brand requests and shows the summary counts", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    expect(screen.getByText("2 from fans · 2 from brands")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /brands/i }));
    expect(screen.getByRole("article", { name: /zomato/i })).toHaveTextContent("Brand call");
    expect(screen.queryByRole("article", { name: /priya/i })).not.toBeInTheDocument();

    await user.click(
      within(screen.getByRole("article", { name: /lenskart/i })).getByRole("button", {
        name: "Accept",
      }),
    );
    expect(screen.getByText("2 from fans · 1 from brands")).toBeInTheDocument();
  });

  it("cancels every upcoming call at once", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    await user.click(screen.getByRole("button", { name: "More actions for Kabir Singh" }));
    await user.click(screen.getByRole("button", { name: "Cancel all upcoming calls" }));
    await user.click(screen.getByRole("button", { name: "Cancel all calls" }));
    expect(screen.getByText("No upcoming calls yet.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 calls cancelled · ₹3,800 refunded");
  });

  it("schedules a brand call into upcoming", async () => {
    const user = userEvent.setup();
    render(<BookingsPage />);
    await user.click(screen.getByRole("button", { name: "Schedule a brand call" }));
    const dialog = screen.getByRole("dialog", { name: "Schedule a brand call" });
    const submit = within(dialog).getByRole("button", { name: "Schedule call" });
    expect(submit).toBeDisabled();
    await user.type(within(dialog).getByLabelText("Brand"), "Mamaearth");
    await user.click(submit);
    expect(within(upcoming()).getByText("Mamaearth")).toBeInTheDocument();
  });
});

describe("BookingsPage, first visit", () => {
  it("shows the first-time page until bookings are set up", () => {
    render(<BookingsPage />);
    expect(screen.getByRole("heading", { name: /get paid for your time/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /set up bookings/i })).toHaveAttribute(
      "href",
      "/bookings/availability",
    );
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });

  it("keeps changes after a reload", async () => {
    seedSetUpBookings();
    const user = userEvent.setup();
    const { unmount } = render(<BookingsPage />);
    const priya = screen.getByRole("article", { name: /priya sharma/i });
    await user.click(within(priya).getByRole("button", { name: "Accept" }));
    unmount();

    render(<BookingsPage />);
    expect(screen.queryByRole("article", { name: /priya sharma/i })).not.toBeInTheDocument();
    expect(within(upcoming()).getByText("Priya Sharma")).toBeInTheDocument();
  });
});
