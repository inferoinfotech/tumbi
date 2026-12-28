import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { MessagesList } from "@/components/admin/MessagesList";
import { AdminHeader, ListSkeleton } from "@/components/admin/ui";
import { listMessages } from "@/lib/db";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <>
      <AdminHeader title="Messages" subtitle="Questions sent through the website contact form." />
      <Suspense fallback={<ListSkeleton rows={3} />}>
        <Messages />
      </Suspense>
    </>
  );
}

async function Messages() {
  await connection();
  return <MessagesList messages={await listMessages()} />;
}
