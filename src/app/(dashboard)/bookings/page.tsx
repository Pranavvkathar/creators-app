import type { Metadata } from "next";
import { BookingsPage } from "@/features/bookings/components/BookingsPage";

export const metadata: Metadata = { title: "Bookings · Creators.app" };

export default function Page() {
  return <BookingsPage />;
}
