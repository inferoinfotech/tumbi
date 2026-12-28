import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { AdminHeader, ListSkeleton } from "@/components/admin/ui";
import { readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Store details" };

export default function SettingsPage() {
  return (
    <>
      <AdminHeader title="Store details" subtitle="Your WhatsApp number, contact info and social links — used across the whole website." />
      <Suspense fallback={<ListSkeleton rows={3} />}>
        <Settings />
      </Suspense>
    </>
  );
}

async function Settings() {
  await connection();
  return <SettingsForm settings={await readSettings()} />;
}
