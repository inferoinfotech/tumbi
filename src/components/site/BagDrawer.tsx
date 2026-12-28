"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { WhatsAppIcon } from "@/components/icons/Social";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { formatPrice } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { useBag } from "./BagProvider";

export function BagDrawer() {
  const { drawerOpen, setDrawerOpen, items, subtotal, setQty, remove, openEnquiry, count } = useBag();

  useEffect(() => {
    lockScroll("bag", drawerOpen);
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Your bag">
          <motion.button
            type="button"
            aria-label="Close bag"
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          />
          <motion.aside
            className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col rounded-l-[2rem] bg-ivory-50 shadow-2xl"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-cherry/15 px-6 py-5">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-cherry">
                <ShoppingBag className="size-6" /> Your Bag
                <span className="rounded-full bg-blush-100 px-2.5 py-0.5 text-sm">{count}</span>
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="grid size-10 place-items-center rounded-full bg-white text-cherry transition hover:rotate-90"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <Mascot className="w-36" />
                <p className="font-display text-2xl font-semibold text-cherry">Your bag is feeling empty!</p>
                <p className="text-ink/60">Add a few cuties and send us an enquiry on WhatsApp.</p>
                <Link href="/products" onClick={() => setDrawerOpen(false)} className="btn-primary mt-2">
                  Start shopping
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5" data-lenis-prevent>
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li
                        key={it.key}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 80, height: 0, marginTop: 0 }}
                        className="flex gap-4 rounded-3xl bg-white p-3 shadow-card"
                      >
                        <Link
                          href={`/products/${it.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-2xl bg-blush-100"
                        >
                          <ProductImage src={it.image} alt={it.name} fill sizes="80px" className="object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-display font-semibold text-ink">{it.name}</p>
                            <button
                              type="button"
                              onClick={() => remove(it.key)}
                              className="text-ink/40 transition hover:text-cherry"
                              aria-label={`Remove ${it.name}`}
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                          <p className="text-xs text-ink/60">
                            {it.size} · {it.color}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full bg-ivory p-1">
                              <button
                                type="button"
                                onClick={() => setQty(it.key, it.qty - 1)}
                                className="grid size-7 place-items-center rounded-full bg-white text-cherry"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="size-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{it.qty}</span>
                              <button
                                type="button"
                                onClick={() => setQty(it.key, it.qty + 1)}
                                className="grid size-7 place-items-center rounded-full bg-white text-cherry"
                                aria-label="Increase quantity"
                              >
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-bold text-cherry">{formatPrice(it.price * it.qty)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="space-y-3 border-t-2 border-dashed border-cherry/15 px-6 py-5">
                  <div className="flex items-center justify-between font-display text-lg">
                    <span className="text-ink/70">Estimated total</span>
                    <span className="text-2xl font-bold text-cherry">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="text-xs text-ink/55">
                    No online payment here — we&apos;ll confirm stock, delivery &amp; payment with you on WhatsApp.
                  </p>
                  <button type="button" onClick={() => openEnquiry()} className="btn-whatsapp w-full py-4 text-lg">
                    <WhatsAppIcon className="size-6" /> Enquire on WhatsApp
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
