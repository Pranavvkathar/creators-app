"use client";

import { usePersistedState } from "@/lib/persisted";
import { REQUESTS, TODAY, UPCOMING } from "@/mocks/bookings";
import { sameDay, type CallRequest, type UpcomingCall } from "./model";

export type BookingsState = {
  /** False until the creator saves their hours: Bookings shows the first-time page. */
  setUp: boolean;
  requests: CallRequest[];
  upcoming: UpcomingCall[];
};

/** A new creator starts with bookings not set up; the seed requests appear once they are. */
export const INITIAL_BOOKINGS: BookingsState = {
  setUp: false,
  requests: REQUESTS,
  upcoming: UPCOMING,
};

/**
 * The creator's bookings, kept in localStorage so accepting or cancelling survives a reload.
 * Returns [bookings, setBookings, loaded], like usePersistedState.
 */
export const useBookings = () => usePersistedState("bookings", INITIAL_BOOKINGS);

/** The call later today that the lobby card and the pop-up are about, if there is one. */
export const todaysCall = (state: BookingsState) =>
  state.setUp ? (state.upcoming.find((c) => sameDay(c.date, TODAY)) ?? null) : null;
