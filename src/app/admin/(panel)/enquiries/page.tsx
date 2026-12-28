import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { EnquiriesBoard } from "@/components/admin/EnquiriesBoard";
import { AdminHeader, ListSkeleton } from "@/components/admin/ui";
import { listEnquiries } from "@/lib/db";

export const metadata: Metadata = { title: "Enquiries" };

export default function EnquiriesPage() {
  return (
    <>
      <AdminHeader
        title="Enquiries"
        subtitle="Every WhatsApp enquiry from the website. Update the status so customers can see it in “My Orders”."
      />
      <Suspense fallback={<ListSkeleton />}>
        <Enquiries />
      </Suspense>
    </>
  );
}

async function Enquiries() {
  await connection();
  return <EnquiriesBoard enquiries={await listEnquiries()} />;
}
