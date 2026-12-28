"use client";

import Link from "next/link";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin, Phone, Search, StickyNote, Trash2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { ProductImage } from "@/components/site/ProductImage";
import { deleteEnquiry, updateEnquiry } from "@/lib/actions/admin";
import { ENQUIRY_STATUSES } from "@/lib/config";
import { cn, formatDateTime, formatPrice } from "@/lib/format";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { Empty } from "./ui";

export function EnquiriesBoard({ enquiries: initial }: { enquiries: Enquiry[] }) {
  const [enquiries, setStatus] = useOptimistic(initial, (list, p: { id: string; status: EnquiryStatus }) =>
    list.map((e) => (e.id === p.id ? { ...e, status: p.status } : e)),
  );
  const [filter, setFilter] = useState<EnquiryStatus | "all">("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(initial[0]?.id ?? null);
  const [pending, start] = useTransition();

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: enquiries.length };
    for (const e of enquiries) c[e.status] = (c[e.status] ?? 0) + 1;
    return c;
  }, [enquiries]);

  const list = enquiries.filter((e) => {
    if (filter !== "all" && e.status !== filter) return false;
    if (!q) return true;
    const hay = `${e.name} ${e.phone} ${e.ref} ${e.city}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  return (
    <div>
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {[{ value: "all" as const, label: "All" }, ...ENQUIRY_STATUSES].map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => setFilter(s.value)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition",
              filter === s.value ? "bg-cherry text-ivory" : "bg-white text-ink/70 hover:bg-blush-100",
            )}
          >
            {s.label} <span className="ml-1 opacity-60">{counts[s.value] ?? 0}</span>
          </button>
        ))}
      </div>
      <label className="relative mb-6 block">
        <span className="sr-only">Search enquiries</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, phone, city or reference…" className="field pl-11" />
      </label>

      {list.length === 0 ? (
        <Empty title="No enquiries here" text="New WhatsApp enquiries from the website will show up in this list." />
      ) : (
        <ul className="space-y-3">
          {list.map((e) => {
            const isOpen = open === e.id;
            const st = ENQUIRY_STATUSES.find((s) => s.value === e.status)!;
            const reply = `Hi ${e.name.split(" ")[0]}! 👋 Thank you for your Tumbi enquiry ${e.ref}. `;
            return (
              <li key={e.id} className="overflow-hidden rounded-[1.75rem] bg-white shadow-card">
                <button type="button" onClick={() => setOpen(isOpen ? null : e.id)} aria-expanded={isOpen} className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush-100 font-display text-lg font-bold text-cherry">
                    {e.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">
                      {e.name} <span className="font-mono text-xs font-normal text-ink/50">{e.ref}</span>
                    </span>
                    <span className="text-sm text-ink/55">
                      {e.items.reduce((s, i) => s + i.qty, 0)} items · {formatDateTime(e.createdAt)}
                    </span>
                  </span>
                  <span className="hidden font-display text-lg font-bold text-cherry sm:block">{formatPrice(e.total)}</span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-bold", st.tone)}>{st.label}</span>
                  <ChevronDown className={cn("size-5 shrink-0 text-ink/40 transition-transform", isOpen && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="grid gap-6 border-t-2 border-dashed border-ivory-200 px-4 py-5 sm:px-5 lg:grid-cols-[1.3fr_1fr]">
                        <ul className="space-y-2">
                          {e.items.map((it) => (
                            <li key={`${it.productId}${it.size}${it.color}`} className="flex items-center gap-3 rounded-2xl bg-ivory-100 p-2.5">
                              <span className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-xl bg-blush-100">
                                <ProductImage src={it.image} alt="" fill sizes="48px" className="object-cover" />
                              </span>
                              <span className="min-w-0 flex-1 text-sm">
                                <Link href={`/products/${it.slug}`} target="_blank" className="block truncate font-semibold hover:text-cherry">{it.name}</Link>
                                <span className="text-ink/55">Size {it.size} · {it.color} · ×{it.qty}</span>
                              </span>
                              <span className="font-display font-bold text-cherry">{formatPrice(it.price * it.qty)}</span>
                            </li>
                          ))}
                          <li className="flex justify-between px-2 pt-1 font-display text-lg">
                            <span className="text-ink/60">Total</span>
                            <strong className="text-cherry">{formatPrice(e.total)}</strong>
                          </li>
                        </ul>

                        <div className="space-y-4">
                          <div className="space-y-1.5 rounded-2xl bg-ivory-100 p-4 text-sm">
                            <p className="flex items-center gap-2"><Phone className="size-4 text-cherry" /> <a href={`tel:${e.phone}`} className="font-semibold hover:underline">{e.phone}</a></p>
                            {e.city && <p className="flex items-center gap-2"><MapPin className="size-4 text-cherry" /> {e.city}</p>}
                            {e.note && <p className="flex items-start gap-2"><StickyNote className="mt-0.5 size-4 shrink-0 text-cherry" /> {e.note}</p>}
                          </div>
                          <div>
                            <label htmlFor={`st-${e.id}`} className="label">Status</label>
                            <select
                              id={`st-${e.id}`}
                              value={e.status}
                              disabled={pending}
                              onChange={(ev) => {
                                const status = ev.target.value as EnquiryStatus;
                                start(async () => {
                                  setStatus({ id: e.id, status });
                                  await updateEnquiry(e.id, { status });
                                });
                              }}
                              className="field"
                            >
                              {ENQUIRY_STATUSES.map((s) => (
                                <option key={s.value} value={s.value}>{s.label}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor={`note-${e.id}`} className="label">Private note</label>
                            <textarea
                              id={`note-${e.id}`}
                              defaultValue={e.adminNote}
                              rows={2}
                              placeholder="Payment received, courier AWB…"
                              onBlur={(ev) => ev.target.value !== e.adminNote && start(() => updateEnquiry(e.id, { adminNote: ev.target.value }))}
                              className="field resize-none text-sm"
                            />
                          </div>
                          <div className="flex gap-2">
                            <a href={waLink(e.phone.replace(/\D/g, "").length === 10 ? `91${e.phone}` : e.phone, reply)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 py-2.5 text-sm">
                              <WhatsAppIcon className="size-4" /> Message customer
                            </a>
                            <button
                              type="button"
                              disabled={pending}
                              onClick={() => confirm(`Delete enquiry ${e.ref}?`) && start(() => deleteEnquiry(e.id))}
                              aria-label="Delete enquiry"
                              className="grid size-11 place-items-center rounded-full bg-ivory-100 text-ink/50 hover:bg-cherry-50 hover:text-cherry"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
