import type { Metadata } from "next";
import { AdminInbox } from "@/components/AdminInbox";

export const metadata: Metadata = {
  title: "Inbox",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 py-12">
      <h1 className="text-3xl font-bold">Inbox</h1>
      <AdminInbox />
    </div>
  );
}
