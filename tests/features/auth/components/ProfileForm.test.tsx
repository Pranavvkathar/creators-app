import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ProfileForm } from "@/features/auth/components/ProfileForm";
import { router } from "../../../setup";
import { renderWithFlow } from "../renderWithFlow";

beforeEach(() => router.push.mockClear());

async function fillNames(username: string) {
  await userEvent.type(screen.getByLabelText("First Name"), "Aanya");
  await userEvent.type(screen.getByLabelText("Last Name"), "Kapoor");
  await userEvent.type(screen.getByLabelText("Username"), username);
}

function upload(file: File) {
  fireEvent.change(screen.getByTestId("photo-input"), { target: { files: [file] } });
}

describe("ProfileForm (3f)", () => {
  it("keeps Continue disabled until the names are filled", async () => {
    renderWithFlow(<ProfileForm />);
    const button = screen.getByRole("button", { name: "Continue" });
    expect(button).toBeDisabled();
    await fillNames("aanya.k");
    expect(button).toBeEnabled();
  });

  it("shows the live profile link", async () => {
    renderWithFlow(<ProfileForm />);
    await userEvent.type(screen.getByLabelText("Username"), "aanya");
    expect(screen.getByText("creators.app/aanya")).toBeInTheDocument();
  });

  it("warns when there is no profile picture", async () => {
    renderWithFlow(<ProfileForm />);
    await fillNames("aanya.k");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("Please add a profile picture to continue.")).toBeInTheDocument();
  });

  it("shows the taken username error with suggestions", async () => {
    renderWithFlow(<ProfileForm />);
    await fillNames("aanya");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByText("This username is already taken.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "aanya.kapoor" }));
    expect(screen.getByLabelText("Username")).toHaveValue("aanya.kapoor");
  });

  it("rejects files over 5MB and files that aren't PNG or JPG", () => {
    renderWithFlow(<ProfileForm />);
    upload(new File([new Uint8Array(5 * 1024 * 1024 + 1)], "big.png", { type: "image/png" }));
    expect(screen.getByText(/This file is too large/)).toBeInTheDocument();
    upload(new File(["x"], "a.gif", { type: "image/gif" }));
    expect(screen.getByText(/file type isn't supported/)).toBeInTheDocument();
  });
});
