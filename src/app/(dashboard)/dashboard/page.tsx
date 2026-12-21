import type { Metadata } from "next";
import { HomePage } from "@/features/dashboard/components/HomePage";

export const metadata: Metadata = { title: "Home · Creators.app" };

export default function Page() {
  return <HomePage />;
}
