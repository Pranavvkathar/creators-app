# creators-app

Creator registration, login and booking flows, built with Next.js, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run lint`         | Check the code with ESLint       |
| `npm run format`       | Format every file with Prettier  |
| `npm run format:check` | Check formatting without changes |
| `npm run typecheck`    | Check types                      |
| `npm test`             | Run the tests in `tests/` once   |

## Folders

```
src/
  app/(auth)/            One route per sign-in step, over the blurred landing page
  app/(onboarding)/      The website preview after sign-up
  app/(dashboard)/       Home, Bookings, Past calls, Availability (with the sidebar)
  components/ui/         Shared Button, TextField, Modal, Toast, Popover and icons
  components/landing     The dummy landing page
  features/auth/         Sign-in rules, flow state and the screens' components
  features/bookings/     Bookings types and helpers (model.ts), store and screens
  features/availability/ Weekly-hours logic (schedule.ts) and screens
  features/calls/        The next-call pop-up
  lib/persisted.ts       useState that is kept in localStorage
  mocks/                 All demo data: accounts, bookings, default availability
tests/                   Mirrors src/
```

## Try every login state

There is no backend; sign-in is simulated in the browser.

| To see                      | Do this                                                             |
| --------------------------- | ------------------------------------------------------------------- |
| Invalid email               | Enter `aanya.kapoor`                                                |
| Existing account (password) | Continue with `aanya@example.com`                                   |
| Incorrect password          | Enter fewer than 8 characters; 8 or more signs in                   |
| New account                 | Continue with any other email                                       |
| Weak password               | On a new account, enter `weak1234` (needs a letter, number, symbol) |
| OTP                         | Use Mobile Number, any 10-digit number                              |
| Incorrect code              | Enter `000000`; any other 6 digits work                             |
| No photo / too large / type | Continue without a photo, or pick a file over 5 MB or not PNG/JPG   |
| Username taken              | Use `aanya`, `maya`, `admin` or `creator`                           |
| Upload failed               | Go offline in dev tools, then press Save Photo                      |

## Demo data and saving

There is no backend. Demo data lives in `src/mocks/`, with "today" set to Monday 5 October 2026.
What you do is saved in this browser's localStorage, so a reload keeps it: the sign-up details,
accepted, declined or cancelled calls, saved hours and prices.

- A **new account** starts with Bookings empty (the first-time page). Set up bookings, then save
  your availability, and the seed requests and calls appear.
- **Signing in** with `aanya@example.com` is a returning creator: Bookings is already set up.
- Opening `/bookings` directly in a fresh browser shows the first-time page.
- To start over, open the account menu at the bottom of the sidebar and choose **Reset demo data**.

## Try the bookings flow

| Page                     | What to try                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `/bookings`              | Brands / Fans tabs, accept or decline (with Undo), View details, Schedule a brand call, ··· menu (cancel one or all) |
| `/bookings?call=soon`    | Next call inside the 10-minute join window                                                                           |
| `/bookings?call=live`    | Next call has started                                                                                                |
| `/dashboard?call=soon`   | Call notification on any other page; `?call=live` for the started state                                              |
| `/bookings/past`         | Call history, filter by status                                                                                       |
| `/bookings/availability` | Edit hours, Copy to other days, add unavailable days, Save, leave with changes                                       |
