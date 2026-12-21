import type { Metadata } from "next";
import { PastCallsPage } from "@/features/bookings/components/PastCallsPage";

export const metadata: Metadata = { title: "Past calls · Creators.app" };

export default function Page() {
  return <PastCallsPage />;
}
