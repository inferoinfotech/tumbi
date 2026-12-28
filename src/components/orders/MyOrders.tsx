"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, RefreshCw, ShoppingBag, Trash2 } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { WhatsAppIcon } from "@/components/icons/Social";
import { burst } from "@/components/motion/confetti";
import { useBag } from "@/components/site/BagProvider";
import { ProductImage } from "@/components/site/ProductImage";
import { getEnquiryStatuses } from "@/lib/actions/public";
import { ENQUIRY_STATUSES } from "@/lib/config";
import { cn, formatDateTime, formatPrice } from "@/lib/format";
import type { EnquiryStatus } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";

const FLOW: EnquiryStatus[] = ["new", "contacted", "confirmed", "shipped", "delivered"];

export function MyOrders() {
  const { ready, orders, removeOrder, add, setDrawerOpen, store } = useBag();
  const [status, setStatus] = useState<Record<string, EnquiryStatus>>({});
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const refresh = async () => {
    if (!orders.length) return;
    setLoading(true);
    try {
      const res = await getEnquiryStatuses(orders.map((o) => o.id));
      setStatus(Object.fromEntries(res.map((r) => [r.id, r.status])));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch latest statuses once orders are loaded
    if (ready) void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, orders.length]);

  if (!ready) {
    return (
      <div className="space-y-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-[2rem] bg-blush-100/60" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-card">
        <Mascot className="w-40" />
        <h2 className="mt-6 text-3xl font-bold text-cherry">No orders yet!</h2>
        <p className="mt-2 max-w-md text-ink/65">
          When you send an enquiry on WhatsApp, it shows up here so you can track its status and reorder in a tap.
        </p>
        <Link href="/products" className="btn-primary mt-8 px-8 py-4 text-lg">
          <ShoppingBag className="size-5" /> Start shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold text-ink/60">
          {orders.length} {orders.length === 1 ? "enquiry" : "enquiries"} saved on this device
        </p>
        <button type="button" onClick={refresh} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-cherry shadow-card transition hover:-translate-y-0.5">
          <RefreshCw className={cn("size-4", loading && "animate-spin")} /> Refresh status
        </button>
      </div>

      <ul className="space-y-6">
        <AnimatePresence initial={false}>
          {orders.map((o, idx) => {
            const st = status[o.id] ?? "new";
            const meta = ENQUIRY_STATUSES.find((s) => s.value === st)!;
            const step = FLOW.indexOf(st);
            return (
              <motion.li
                key={o.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { delay: idx * 0.06 } }}
                exit={{ opacity: 0, x: -60, height: 0 }}
                className="overflow-hidden rounded-[2rem] bg-white shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-cherry/10 px-6 py-4">
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(o.ref);
                        setCopied(o.id);
                        setTimeout(() => setCopied(""), 1500);
                      }}
                      className="flex items-center gap-2 font-mono text-lg font-bold text-cherry"
                      title="Copy reference"
                    >
                      {o.ref}
                      {copied === o.id ? <Check className="size-4 text-[#25D366]" /> : <Copy className="size-4 opacity-50" />}
                    </button>
                    <p className="text-sm text-ink/55">{formatDateTime(o.createdAt)}</p>
                  </div>
                  <span className={cn("rounded-full px-4 py-1.5 font-display text-sm font-semibold", meta.tone)}>{meta.label}</span>
                </div>

                {st !== "cancelled" && (
                  <div className="px-6 pt-5">
                    <div className="flex items-center">
                      {FLOW.map((f, i) => (
                        <div key={f} className={cn("flex items-center", i < FLOW.length - 1 && "flex-1")}>
                          <motion.span
                            initial={false}
                            animate={{ scale: i === step ? [1, 1.25, 1] : 1 }}
                            transition={{ repeat: i === step ? Infinity : 0, duration: 1.6 }}
                            className={cn(
                              "grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                              i <= step ? "bg-cherry text-ivory" : "bg-ivory text-ink/40",
                            )}
                          >
                            {i < step ? <Check className="size-3.5" /> : i + 1}
                          </motion.span>
                          {i < FLOW.length - 1 && (
                            <span className="mx-1 h-1 flex-1 overflow-hidden rounded-full bg-ivory">
                              <motion.span
                                className="block h-full bg-cherry"
                                initial={{ width: 0 }}
                                animate={{ width: i < step ? "100%" : "0%" }}
                                transition={{ duration: 0.6, delay: i * 0.15 }}
                              />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-1.5 hidden justify-between text-[11px] font-semibold text-ink/50 sm:flex">
                      {FLOW.map((f) => (
                        <span key={f} className="capitalize">{ENQUIRY_STATUSES.find((s) => s.value === f)?.label}</span>
                      ))}
                    </div>
                  </div>
                )}

                <ul className="grid gap-3 px-6 py-5 sm:grid-cols-2">
                  {o.items.map((it) => (
                    <li key={`${it.productId}${it.size}${it.color}`} className="flex items-center gap-3 rounded-2xl bg-ivory-100 p-2.5">
                      <Link href={`/products/${it.slug}`} className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl bg-blush-100">
                        <ProductImage src={it.image} alt={it.name} fill sizes="56px" className="object-cover" />
                      </Link>
                      <div className="min-w-0 flex-1 text-sm">
                        <p className="truncate font-semibold">{it.name}</p>
                        <p className="text-ink/55">{it.size} · {it.color} · ×{it.qty}</p>
                      </div>
                      <span className="font-display text-sm font-bold text-cherry">{formatPrice(it.price * it.qty)}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 bg-ivory-100 px-6 py-4">
                  <p className="font-display text-lg">
                    Total <strong className="text-cherry">{formatPrice(o.total)}</strong>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={waLink(store.whatsapp, `Hi Tumbi! Following up on my enquiry ${o.ref} 😊`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp px-4 py-2 text-sm"
                    >
                      <WhatsAppIcon className="size-4" /> Follow up
                    </a>
                    <button
                      type="button"
                      onClick={(e) => {
                        o.items.forEach((it) => add(it));
                        burst(e.clientX, e.clientY, 20);
                        setDrawerOpen(true);
                      }}
                      className="btn-ghost px-4 py-2 text-sm"
                    >
                      <RefreshCw className="size-4" /> Order again
                    </button>
                    <button
                      type="button"
                      onClick={() => removeOrder(o.id)}
                      aria-label={`Remove ${o.ref} from this device`}
                      className="grid size-10 place-items-center rounded-full text-ink/40 transition hover:bg-cherry-50 hover:text-cherry"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      <p className="mt-8 text-center text-sm text-ink/50">
        Payment, delivery &amp; tracking updates are shared with you directly on WhatsApp.
      </p>
    </div>
  );
}
