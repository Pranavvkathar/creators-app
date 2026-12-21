import { INITIAL_BOOKINGS } from "@/features/bookings/store";

/** Stores bookings as a creator who has finished setting up would have them. */
export const seedSetUpBookings = () =>
  window.localStorage.setItem(
    "creators-app:bookings",
    JSON.stringify({ ...INITIAL_BOOKINGS, setUp: true }),
  );
