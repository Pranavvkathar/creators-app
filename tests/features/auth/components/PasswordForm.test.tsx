import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { PasswordForm } from "@/features/auth/components/PasswordForm";
import { router } from "../../../setup";
import { renderWithFlow } from "../renderWithFlow";

beforeEach(() => router.push.mockClear());

describe("PasswordForm", () => {
  it("3b: shows the email and rejects an incorrect password", async () => {
    renderWithFlow(<PasswordForm mode="enter" />, { email: "aanya@example.com" });
    expect(await screen.findByText("aanya@example.com")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Password"), "short");
    await userEvent.click(screen.getByRole("button", { name: "Log In" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Incorrect password. Try again or reset it.",
    );
  });

  it("3b: links to forgot password and toggles visibility", async () => {
    renderWithFlow(<PasswordForm mode="enter" />, { email: "aanya@example.com" });
    const input = await screen.findByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    await userEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
    expect(screen.getByRole("link", { name: "Forgot password?" })).toHaveAttribute(
      "href",
      "/signin/reset",
    );
  });

  it("3c: rejects a weak password, then creates the account", async () => {
    renderWithFlow(<PasswordForm mode="create" />, { email: "new@example.com" });
    const input = await screen.findByLabelText("Create a password");
    await userEvent.type(input, "weak1234");
    await userEvent.click(screen.getByRole("button", { name: "Create Account" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Password must be 8+ characters and include a letter, a number, and a symbol.",
    );
    expect(screen.getByRole("button", { name: "Create Account" })).toBeDisabled();
    await userEvent.clear(input);
    await userEvent.type(input, "creator@123");
    await userEvent.click(screen.getByRole("button", { name: "Create Account" }));
    expect(router.push).toHaveBeenCalledWith("/signup/profile");
  });

  it("sends a fresh visit with no email back to sign in", () => {
    renderWithFlow(<PasswordForm mode="enter" />);
    expect(router.replace).toHaveBeenCalledWith("/signin");
  });
});
