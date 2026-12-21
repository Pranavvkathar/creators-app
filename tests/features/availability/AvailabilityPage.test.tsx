import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { AvailabilityPage } from "@/features/availability/components/AvailabilityPage";
import { seedSetUpBookings } from "../../seed";
import { router } from "../../setup";

const saveButton = () => screen.getByRole("button", { name: /save availability|saving/i });

describe("AvailabilityPage, first time", () => {
  it("can save the suggested hours as they are, which sets up bookings", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    expect(saveButton()).toBeEnabled();
    await user.click(saveButton());
    expect(await screen.findByRole("status", {}, { timeout: 3000 })).toHaveTextContent(
      "You're ready to take bookings.",
    );
    const stored = JSON.parse(window.localStorage.getItem("creators-app:bookings") ?? "{}");
    expect(stored.setUp).toBe(true);
    expect(saveButton()).toBeDisabled();
  });
});

describe("AvailabilityPage", () => {
  beforeEach(seedSetUpBookings);

  it("enables Save only after a change, then saves", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    expect(saveButton()).toBeDisabled();

    await user.click(screen.getByRole("checkbox", { name: "Sunday" }));
    expect(saveButton()).toBeEnabled();
    await user.click(saveButton());
    expect(saveButton()).toHaveTextContent("Saving…");

    expect(await screen.findByRole("status", {}, { timeout: 3000 })).toHaveTextContent(
      "Availability saved!",
    );
    expect(saveButton()).toBeDisabled();
  });

  it("copies Monday's hours to the picked days", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    await user.click(screen.getByRole("button", { name: "Copy Monday's hours" }));
    const popover = screen.getByRole("dialog", { name: "Copy Monday's hours" });
    await user.click(within(popover).getByRole("checkbox", { name: /friday/i }));
    await user.click(within(popover).getByRole("button", { name: "Copy to Friday" }));

    expect(screen.getByRole("button", { name: "Friday range 2 start" })).toHaveTextContent(
      "3:00 PM",
    );
    expect(saveButton()).toBeEnabled();
  });

  it("asks before leaving with unsaved changes", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    await user.click(screen.getByRole("button", { name: "Add hours on Wednesday" }));
    await user.click(screen.getByRole("link", { name: /bookings/i }));

    const dialog = screen.getByRole("dialog", { name: "Save changes to availability?" });
    await user.click(within(dialog).getByRole("button", { name: "Keep editing" }));
    expect(router.push).not.toHaveBeenCalled();

    await user.click(screen.getByRole("link", { name: /bookings/i }));
    await user.click(screen.getByRole("button", { name: "Discard" }));
    expect(router.push).toHaveBeenCalledWith("/bookings");
  });

  it("also asks when leaving through another link, such as the sidebar", async () => {
    const user = userEvent.setup();
    render(
      <>
        <a href="/dashboard">Home</a>
        <AvailabilityPage />
      </>,
    );
    await user.click(screen.getByRole("checkbox", { name: "Sunday" }));
    await user.click(screen.getByRole("link", { name: "Home" }));
    await user.click(screen.getByRole("button", { name: "Discard" }));
    expect(router.push).toHaveBeenCalledWith("/dashboard");
  });

  it("opens a new range for editing and greys out clashing times", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    await user.click(screen.getByRole("button", { name: "Add hours on Wednesday" }));

    const list = screen.getByRole("listbox", { name: "Wednesday range 2 start" });
    expect(within(list).getByRole("option", { name: /^12:00 PM\s*In use$/ })).toBeDisabled();
    await user.click(within(list).getByRole("option", { name: "6:30 PM" }));
    expect(screen.getByRole("button", { name: "Wednesday range 2 start" })).toHaveTextContent(
      "6:30 PM",
    );
    await user.click(screen.getByRole("button", { name: "Done editing Wednesday range 2" }));
    expect(
      screen.queryByRole("button", { name: "Done editing Wednesday range 2" }),
    ).not.toBeInTheDocument();
  });

  it("asks before switching to Pricing with unsaved changes", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    await user.selectOptions(screen.getByRole("combobox", { name: "Book up to" }), "7 days ahead");
    await user.click(screen.getByRole("tab", { name: /pricing/i }));
    await user.click(screen.getByRole("button", { name: "Stay on Availability" }));
    expect(screen.getByRole("tab", { name: /availability/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("warns when unavailable days clash with booked calls", async () => {
    const user = userEvent.setup();
    render(<AvailabilityPage />);
    await user.click(screen.getByRole("button", { name: "Add unavailable days" }));
    const dialog = screen.getByRole("dialog", { name: "Add unavailable days" });
    await user.click(within(dialog).getByRole("button", { name: "Tue, Oct 6" }));
    await user.click(within(dialog).getByRole("button", { name: "Thu, Oct 8" }));

    expect(within(dialog).getByRole("alert")).toHaveTextContent("1 booked call falls");
    expect(within(dialog).getByText(/3 days unavailable/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Add unavailable days" }));
    expect(screen.getByText("6–8")).toBeInTheDocument();
  });
});
