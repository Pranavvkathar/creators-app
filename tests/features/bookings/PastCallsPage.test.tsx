import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PastCallsPage } from "@/features/bookings/components/PastCallsPage";

describe("PastCallsPage", () => {
  it("filters the call history by status", async () => {
    const user = userEvent.setup();
    render(<PastCallsPage />);
    expect(screen.getAllByRole("listitem")).toHaveLength(6);

    await user.click(screen.getByRole("tab", { name: "Missed" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Arjun Nair")).toBeInTheDocument();
  });
});
