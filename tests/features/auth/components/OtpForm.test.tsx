import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { OtpForm } from "@/features/auth/components/OtpForm";
import { router } from "../../../setup";
import { renderWithFlow } from "../renderWithFlow";

beforeEach(() => router.push.mockClear());

async function enter(code: string) {
  const first = await screen.findByLabelText("Digit 1");
  first.focus();
  fireEvent.paste(first, { clipboardData: { getData: () => code } });
}

describe("OtpForm (3e)", () => {
  it("shows where the code went", async () => {
    renderWithFlow(<OtpForm />, { phone: "9876543210" });
    expect(await screen.findByText(/\+91 98765 43210/)).toBeInTheDocument();
  });

  it("fills all six boxes from a paste and verifies", async () => {
    renderWithFlow(<OtpForm />, { phone: "9876543210" });
    await enter("462916");
    expect(screen.getByLabelText("Digit 6")).toHaveValue("6");
    await userEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(router.push).toHaveBeenCalledWith("/signup/profile");
  });

  it("shows the incorrect code error", async () => {
    renderWithFlow(<OtpForm />, { phone: "9876543210" });
    await enter("000000");
    await userEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(screen.getByRole("alert")).toHaveTextContent("That code didn't match. Try again.");
    expect(router.push).not.toHaveBeenCalled();
  });
});
