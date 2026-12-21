import { CallNotifier } from "@/features/calls/CallNotifier";
import { Sidebar } from "@/features/dashboard/components/Sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="min-w-0 flex-1">{children}</main>
      <CallNotifier />
    </div>
  );
}
