import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { SignInForm } from "@/features/auth/components/SignInForm";
import { router } from "../../../setup";
import { renderWithFlow } from "../renderWithFlow";

beforeEach(() => router.push.mockClear());

describe("SignInForm (3a)", () => {
  it("keeps Continue disabled until something is typed", async () => {
    renderWithFlow(<SignInForm method="email" />);
    const button = screen.getByRole("button", { name: "Continue with Email" });
    expect(button).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Email"), "a");
    expect(button).toBeEnabled();
  });

  it("shows the invalid email error from the design", async () => {
    renderWithFlow(<SignInForm method="email" />);
    await userEvent.type(screen.getByLabelText("Email"), "aanya.kapoor");
    await userEvent.click(screen.getByRole("button", { name: "Continue with Email" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a valid email address.");
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(router.push).not.toHaveBeenCalled();
  });

  it("sends an existing account to the password step", async () => {
    renderWithFlow(<SignInForm method="email" />);
    await userEvent.type(screen.getByLabelText("Email"), "aanya@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue with Email" }));
    expect(router.push).toHaveBeenCalledWith("/signin/password");
  });

  it("sends a new email to create a password", async () => {
    renderWithFlow(<SignInForm method="email" />);
    await userEvent.type(screen.getByLabelText("Email"), "new@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue with Email" }));
    expect(router.push).toHaveBeenCalledWith("/signup/password");
  });

  it("offers Google and Apple sign in and a switch to mobile", () => {
    renderWithFlow(<SignInForm method="email" />);
    expect(screen.getByRole("button", { name: /Sign in with Google/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sign in with Apple/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Use Mobile Number/ })).toHaveAttribute(
      "href",
      "/signin/phone",
    );
  });

  it("sends a code to a valid mobile number", async () => {
    renderWithFlow(<SignInForm method="phone" />);
    await userEvent.type(screen.getByLabelText("Mobile number"), "98765 43210");
    await userEvent.click(screen.getByRole("button", { name: "Send Code" }));
    expect(router.push).toHaveBeenCalledWith("/signin/verify");
  });
});
