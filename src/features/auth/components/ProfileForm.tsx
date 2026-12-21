"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { PlusIcon, UserIcon } from "@/components/ui/Icons";
import { TextField } from "@/components/ui/TextField";
import { useAuthFlow } from "../AuthFlowContext";
import { checkPhoto, isUsernameTaken, isValidUsername, suggestUsernames } from "../rules";
import { AuthCard } from "./AuthCard";
import { CropPhotoDialog } from "./CropPhotoDialog";

const PHOTO_ERRORS = {
  missing: "A profile photo is required",
  type: "This file type isn't supported. Please use a PNG or JPG under 5MB.",
  size: "This file is too large. Please use a PNG or JPG under 5MB.",
};

/** 3f: profile completion, with every photo and username state from the design. */
export function ProfileForm() {
  const router = useRouter();
  const flow = useAuthFlow();
  const [first, setFirst] = useState(flow.profile.firstName);
  const [last, setLast] = useState(flow.profile.lastName);
  const [username, setUsername] = useState(flow.profile.username);
  const [photo, setPhoto] = useState(flow.profile.photo);
  const [toCrop, setToCrop] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<keyof typeof PHOTO_ERRORS | null>(null);
  const [usernameError, setUsernameError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const complete = first.trim() && last.trim() && username.trim();
  const taken = usernameError && isUsernameTaken(username);

  function pick(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const problem = checkPhoto(file);
    if (problem) return setPhotoError(problem);
    setPhotoError(null);
    setToCrop(URL.createObjectURL(file));
  }

  /** Closes the crop dialog and frees the picked file's temporary URL. */
  function closeCrop() {
    if (toCrop) URL.revokeObjectURL(toCrop);
    setToCrop(null);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const name = username.trim().toLowerCase();
    if (!photo) setPhotoError("missing");
    if (!isValidUsername(name))
      setUsernameError("Use 3–30 lowercase letters, numbers, dots or underscores.");
    else if (isUsernameTaken(name)) setUsernameError("This username is already taken.");
    if (!photo || !isValidUsername(name) || isUsernameTaken(name)) return;
    flow.setProfile({ firstName: first.trim(), lastName: last.trim(), username: name, photo });
    router.push("/signup/website");
  }

  return (
    <AuthCard width="max-w-[438px]" padding="px-6 py-12 sm:px-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-[28px] font-bold text-heading">Complete your profile</h1>
        <p className="text-base text-body">This is how fans will see you.</p>
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            aria-label={photo ? "Replace profile photo" : "Add profile photo"}
            className={`relative size-[89px] rounded-full ${photoError ? "ring-2 ring-error" : ""}`}
          >
            {photo ? (
              <Image
                src={photo}
                alt="Your profile photo"
                fill
                unoptimized
                className="rounded-full object-cover"
              />
            ) : (
              <span className="flex size-full items-center justify-center rounded-full bg-placeholder text-body">
                <UserIcon width={40} height={40} strokeWidth={1.8} />
              </span>
            )}
            {!photo && (
              <span className="absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full bg-heading text-white ring-2 ring-white">
                <PlusIcon width={10} height={10} strokeWidth={3} />
              </span>
            )}
          </button>
          {photo && (
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="text-sm text-body underline"
            >
              Replace Photo
            </button>
          )}
          <input
            ref={fileInput}
            type="file"
            accept="image/png,image/jpeg"
            onChange={pick}
            className="hidden"
            data-testid="photo-input"
          />
          {photoError && <FieldError>{PHOTO_ERRORS[photoError]}</FieldError>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="First Name"
            labelClass="text-body text-[15px]"
            placeholder="First name"
            autoComplete="given-name"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
          />
          <TextField
            label="Last Name"
            labelClass="text-body text-[15px]"
            placeholder="Last name"
            autoComplete="family-name"
            value={last}
            onChange={(e) => setLast(e.target.value)}
          />
        </div>
        <TextField
          label="Username"
          labelClass="text-body text-[15px]"
          placeholder="Choose a username"
          autoComplete="username"
          value={username}
          error={usernameError}
          onChange={(e) => {
            setUsername(e.target.value.toLowerCase());
            setUsernameError("");
          }}
        />
        {taken && (
          <div className="-mt-2 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-muted">Try:</span>
            {suggestUsernames(first, last)
              .filter((s) => !isUsernameTaken(s))
              .map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setUsername(s);
                    setUsernameError("");
                  }}
                  className="rounded-full border border-line px-2 py-0.5 text-heading"
                >
                  {s}
                </button>
              ))}
          </div>
        )}
        <p className="text-center text-sm text-body">
          creators.app/{username.trim() || "username"}
        </p>
        <Button type="submit" variant={photo ? "brand" : "primary"} disabled={!complete}>
          Continue
        </Button>
      </form>
      {toCrop && (
        <CropPhotoDialog
          src={toCrop}
          onCancel={closeCrop}
          onSave={(url) => {
            setPhoto(url);
            setPhotoError(null);
            closeCrop();
          }}
        />
      )}
    </AuthCard>
  );
}
