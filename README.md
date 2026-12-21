# Creators.app — login and booking flows

The creator **sign-up / login** and **bookings** flows from the Figma design, built as a
frontend-only Next.js app.

- **Live demo:** https://creators-app-three-beta.vercel.app
- **Code:** https://github.com/Pranavvkathar/creators-app

## Quick tour (about 3 minutes)

1. Open the live demo and click **Sign In**.
2. Continue with any new email, e.g. `new@example.com`, create a password with a letter, a
   number and a symbol (`creator@2026`), add a photo and a username, then **Complete Building
   the Website**.
3. You land on the first-time **Bookings** page. Click **Set up bookings**, then **Save
   availability**, then **View bookings**.
4. Try the requests (Accept, Decline with a reason, View details, Undo), the Brands / Fans tabs,
   **Schedule a brand call**, the **···** menu on an upcoming call, and **Past calls**.
5. Open **Manage availability & Pricing** to edit hours, copy them to other days and add
   unavailable days.
6. Add `?call=soon` or `?call=live` to any dashboard URL to see the next-call pop-up.

Reload at any point: your changes are kept. To start over, open the account menu at the
bottom of the sidebar and choose **Reset demo data**.

## What's built

**Login and sign-up** (frames 3a–3g)

- Email or mobile number, with validation and error states
- Existing account → password, wrong password, forgot password and reset-link screens
- New account → create password (8+ characters with a letter, a number and a symbol)
- Mobile → 6-digit code with paste support, wrong-code state and a resend timer
- Profile: photo upload with type and size checks, crop and zoom, upload-failed state,
  username validation, taken usernames with suggestions
- "Here's your website" preview with colour and font choices

**Bookings** (frames C1–C51)

- First-time page for a creator who hasn't set up bookings yet
- Requests from fans and brands: details panel, accept, decline with reason and message,
  refund notices, Undo on every change
- Upcoming calls with join states (later / in the join window / live), cancel one or all
- Schedule a brand call, blocking times that are already booked
- Summary cards, next-call card, booking link, past calls with status filters
- Next-call pop-up shown on every dashboard page

**Availability & pricing**

- Weekly hours with a time picker that greys out times already in use, several ranges per
  day, and copy-to-other-days
- Unavailable days on a calendar, with a warning when booked calls fall on them
- Booking rules, call prices, and an unsaved-changes prompt when leaving the page or tab

## Decisions and assumptions

- **No backend.** The assignment is frontend-focused, so the server is simulated: demo
  accounts, requests and calls live in `src/mocks/`, and everything the user changes is saved
  in the browser's localStorage, so a reload keeps it.
- **A fixed "today".** The demo date is Monday 5 October 2026, so the dates match the Figma
  frames.
- **New vs returning creator.** A new account starts with Bookings empty (the first-time
  page); the demo requests appear once availability is saved. Signing in with
  `aanya@example.com` counts as a returning creator, with bookings already set up.
- **Call times come from the URL.** There's no real clock, so `?call=soon` and `?call=live`
  stand in for "10 minutes before" and "the call has started".
- **Pop-up timing.** The design notes say 10 minutes in one place and 30 in another; the app
  uses 10, which matches the C51 frame.
- Screens outside the assignment (Messages, Analytics and so on) are placeholders in the
  sidebar.

## Every state, on demand

| To see                       | Do this                                                     |
| ---------------------------- | ----------------------------------------------------------- |
| Invalid email                | Enter `aanya.kapoor`                                        |
| Existing account             | Continue with `aanya@example.com`                           |
| Incorrect password           | Enter fewer than 8 characters (8 or more signs in)          |
| New account                  | Continue with any other email                               |
| Weak password                | On a new account, enter `weak1234`                          |
| Code sent to a phone         | Choose **Use Mobile Number**, enter any 10-digit number     |
| Incorrect code               | Enter `000000` (any other 6 digits work)                    |
| No photo / too large / type  | Continue without a photo, or pick a file over 5 MB or a GIF |
| Username taken               | Use `aanya`, `maya`, `admin` or `creator`                   |
| Upload failed                | Go offline in dev tools, then press **Save Photo**          |
| Next call in the join window | `/bookings?call=soon`                                       |
| Next call has started        | `/bookings?call=live`                                       |
| Pop-up on another page       | `/dashboard?call=soon`                                      |

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vitest and Testing Library
· ESLint · Prettier

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm test`             | Run the unit and component tests |
| `npm run lint`         | Check the code with ESLint       |
| `npm run typecheck`    | Check types                      |
| `npm run format:check` | Check formatting (Prettier)      |
| `npm run format`       | Format every file                |
| `npm run build`        | Production build                 |

## Project structure

```
src/
  app/
    (auth)/              One route per sign-in step, over the blurred landing page
    (onboarding)/        The website preview after sign-up
    (dashboard)/         Home, Bookings, Past calls, Availability (with the sidebar)
  components/
    ui/                  Shared Button, TextField, Modal, Popover, Toast, icons
    landing/             The dummy landing page
  features/
    auth/                Validation rules, sign-in state and the auth screens
    bookings/            Types and helpers (model.ts), saved state (store.ts), screens
    availability/        Weekly-hours logic (schedule.ts) and screens
    calls/               The next-call pop-up and call phase
    dashboard/           Sidebar and home page
  lib/persisted.ts       useState that is saved in localStorage
  mocks/                 All demo data: accounts, bookings, default availability
tests/                   Mirrors src/
```

Each feature keeps its logic (validation, time ranges, booking helpers) in plain TypeScript
modules, separate from the components, so it can be tested on its own.

## Testing

58 tests in `tests/` cover:

- the validation rules (email, phone, password strength, code, username, photo)
- every sign-in screen's error and success paths, including a reload mid sign-in
- bookings: accept, decline, Undo, cancel one or all, scheduling (including a taken time),
  the first-time page, and changes surviving a reload
- availability: saving, copying hours, the time picker, unavailable-day warnings, the
  unsaved-changes prompts
- the next-call pop-up
- the localStorage hook

The full flows were also clicked through end to end in Chrome against a production build.

## Known limitations

- Data is saved per browser only; there is no server or real authentication.
- Keyboard focus moves into dialogs and back out, but isn't fully trapped inside them.
- The layout targets desktop, as the design does.
