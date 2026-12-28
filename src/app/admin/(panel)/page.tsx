import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, Inbox, MessageCircle, Package, Plus, Settings, Shirt, Wallet } from "lucide-react";
import { AdminHeader, Card, Empty, PanelSkeleton } from "@/components/admin/ui";
import { getSettings } from "@/lib/data";
import { ENQUIRY_STATUSES } from "@/lib/config";
import { dashboardSnapshot } from "@/lib/db";
import { cn, formatDateTime, formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const settings = await getSettings();
  return (
    <>
      <AdminHeader
        title={`Hello, ${settings.storeName} 👋`}
        subtitle="Here's what's happening in your store today."
        action={
          <Link href="/admin/products/new" className="btn-primary">
            <Plus className="size-5" /> Add product
          </Link>
        }
      />
      <Suspense fallback={<PanelSkeleton />}>
        <DashboardBody />
      </Suspense>
    </>
  );
}

async function DashboardBody() {
  await connection();
  const db = await dashboardSnapshot();
  const newEnq = db.enquiries.filter((e) => e.status === "new").length;
  const unread = db.messages.filter((m) => !m.read).length;
  const openValue = db.enquiries
    .filter((e) => !["delivered", "cancelled"].includes(e.status))
    .reduce((s, e) => s + e.total, 0);

  const stats = [
    { label: "Products", value: db.products.length, sub: `${db.products.filter((p) => p.inStock).length} in stock`, Icon: Shirt, tone: "bg-blush-100 text-cherry", href: "/admin/products" },
    { label: "New enquiries", value: newEnq, sub: `${db.enquiries.length} total`, Icon: MessageCircle, tone: "bg-[#dcf8e6] text-[#128C4B]", href: "/admin/enquiries" },
    { label: "Unread messages", value: unread, sub: `${db.messages.length} total`, Icon: Inbox, tone: "bg-sky-100 text-[#2f5d80]", href: "/admin/messages" },
    { label: "Open enquiry value", value: formatPrice(openValue), sub: "not yet delivered", Icon: Wallet, tone: "bg-butter-100 text-[#8a6410]", href: "/admin/enquiries" },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, sub, Icon, tone, href }) => (
          <Link key={label} href={href} className="group rounded-[1.75rem] bg-white p-4 shadow-card transition hover:-translate-y-1 sm:rounded-[2rem] sm:p-6">
            <span className={cn("grid size-10 place-items-center rounded-2xl transition-transform group-hover:rotate-12 sm:size-12", tone)}>
              <Icon className="size-5 sm:size-6" />
            </span>
            <p className="mt-3 font-display text-2xl font-bold text-ink sm:mt-4 sm:text-3xl">{value}</p>
            <p className="text-sm leading-snug font-semibold text-ink/70 sm:text-base">{label}</p>
            <p className="text-xs text-ink/50 sm:text-sm">{sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink">Latest enquiries</h2>
            <Link href="/admin/enquiries" className="flex items-center gap-1 text-sm font-semibold text-cherry hover:underline">
              View all <ArrowRight className="size-4" />
            </Link>
          </div>
          {db.enquiries.length === 0 ? (
            <Empty title="No enquiries yet" text="When customers tap “Enquire on WhatsApp”, they'll appear here." />
          ) : (
            <ul className="divide-y divide-ivory-200">
              {db.enquiries.slice(0, 6).map((e) => {
                const st = ENQUIRY_STATUSES.find((s) => s.value === e.status)!;
                return (
                  <li key={e.id} className="flex items-center gap-4 py-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush-100 font-display font-bold text-cherry">
                      {e.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">
                        {e.name} <span className="font-mono text-xs text-ink/50">{e.ref}</span>
                      </p>
                      <p className="text-sm text-ink/55">
                        {e.items.length} item{e.items.length > 1 ? "s" : ""} · {formatDateTime(e.createdAt)}
                      </p>
                    </div>
                    <span className="hidden font-display font-bold text-cherry sm:block">{formatPrice(e.total)}</span>
                    <span className={cn("rounded-full px-3 py-1 text-xs font-bold", st.tone)}>{st.label}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-ink">Recent messages</h2>
              <Link href="/admin/messages" className="text-sm font-semibold text-cherry hover:underline">View all</Link>
            </div>
            {db.messages.length === 0 ? (
              <p className="text-ink/55">No messages yet.</p>
            ) : (
              <ul className="space-y-3">
                {db.messages.slice(0, 4).map((m) => (
                  <li key={m.id} className="rounded-2xl bg-ivory-100 p-3">
                    <p className="flex items-center gap-2 font-semibold">
                      {!m.read && <span className="size-2 rounded-full bg-cherry" />}
                      {m.name}
                      <span className="ml-auto text-xs font-normal text-ink/45">{formatDateTime(m.createdAt)}</span>
                    </p>
                    <p className="line-clamp-2 text-sm text-ink/60">{m.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card className="bg-cherry text-ivory">
            <h2 className="text-xl font-bold">Quick actions</h2>
            <div className="mt-4 grid gap-2">
              <Link href="/admin/products/new" className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-semibold hover:bg-white/20">
                <Package className="size-5" /> Add a new product
              </Link>
              <Link href="/admin/settings" className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-semibold hover:bg-white/20">
                <Settings className="size-5" /> Edit WhatsApp & contact details
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
