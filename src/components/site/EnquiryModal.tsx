"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, LoaderCircle, X } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { WhatsAppIcon } from "@/components/icons/Social";
import { burst } from "@/components/motion/confetti";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { createEnquiry } from "@/lib/actions/public";
import { formatPrice } from "@/lib/format";
import { useBag } from "./BagProvider";
import { ProductImage } from "./ProductImage";

const PROFILE_KEY = "tumbi:profile";

export function EnquiryModal() {
  const { enquiry, closeEnquiry, saveOrder, clear } = useBag();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; waUrl: string } | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", city: "", note: "" });

  const total = enquiry.items.reduce((s, i) => s + i.price * i.qty, 0);

  useEffect(() => {
    lockScroll("enquiry", enquiry.open);
    if (enquiry.open) {
      try {
        const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "null");
        // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill from previous enquiry
        if (saved) setForm((f) => ({ ...f, ...saved, note: "" }));
      } catch {}
      setDone(null);
      setError("");
    }
  }, [enquiry.open]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const win = window.open("", "_blank");
    if (win) {
      win.document.title = "Opening WhatsApp…";
      win.document.body.innerHTML =
        '<p style="font:600 18px system-ui;color:#812D40;text-align:center;margin-top:40vh">Opening WhatsApp… 💬</p>';
    }
    start(async () => {
      const res = await createEnquiry({
        ...form,
        items: enquiry.items.map((i) => ({ productId: i.productId, size: i.size, color: i.color, qty: i.qty })),
      });
      if (!res.ok) {
        win?.close();
        setError(res.error);
        return;
      }
      localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: form.name, phone: form.phone, city: form.city }));
      saveOrder({ id: res.id, ref: res.ref, createdAt: res.createdAt, total: res.total, items: res.items, waUrl: res.waUrl });
      if (enquiry.fromBag) clear();
      setDone({ ref: res.ref, waUrl: res.waUrl });
      burst(window.innerWidth / 2, window.innerHeight / 2.4, 60);
      if (win && !win.closed) win.location.href = res.waUrl;
    });
  };

  return (
    <AnimatePresence>
      {enquiry.open && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Enquire on WhatsApp">
          <motion.button
            type="button"
            aria-label="Close"
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiry}
          />
          <motion.div
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-ivory-50 p-6 shadow-2xl sm:p-8"
            initial={{ opacity: 0, y: 60, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            data-lenis-prevent
          >
            <button
              type="button"
              onClick={closeEnquiry}
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white text-cherry transition hover:rotate-90"
              aria-label="Close"
            >
              <X className="size-5" />
            </button>

            {done ? (
              <div className="py-4 text-center">
                <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 10 }}>
                  <Mascot className="mx-auto w-32" />
                </motion.div>
                <h2 className="mt-4 text-3xl font-bold text-cherry">Yay! Enquiry sent 🎉</h2>
                <p className="mt-2 text-ink/70">
                  Your reference is <strong className="rounded-lg bg-butter-100 px-2 py-0.5 font-mono text-cherry">{done.ref}</strong>.
                  <br />
                  Just hit <em>send</em> in WhatsApp and we&apos;ll reply shortly with payment &amp; delivery details.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a href={done.waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <WhatsAppIcon className="size-5" /> Open WhatsApp
                  </a>
                  <Link href="/my-orders" onClick={closeEnquiry} className="btn-ghost">
                    View my orders
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#25D366] text-white">
                    <WhatsAppIcon className="size-7" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-cherry">Order on WhatsApp</h2>
                    <p className="text-sm text-ink/60">We&apos;ll confirm everything in chat — no payment here.</p>
                  </div>
                </div>

                <ul className="mt-5 max-h-40 space-y-2 overflow-y-auto rounded-2xl bg-white p-3">
                  {enquiry.items.map((it) => (
                    <li key={`${it.productId}${it.size}${it.color}`} className="flex items-center gap-3">
                      <span className="relative aspect-[4/5] w-10 shrink-0 overflow-hidden rounded-lg bg-blush-100">
                        <ProductImage src={it.image} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1 text-sm">
                        <span className="block truncate font-semibold">{it.name}</span>
                        <span className="text-ink/55">
                          {it.size} · {it.color} · ×{it.qty}
                        </span>
                      </span>
                      <span className="font-display text-sm font-bold text-cherry">{formatPrice(it.price * it.qty)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-right font-display text-sm text-ink/60">
                  Estimated total <strong className="text-lg text-cherry">{formatPrice(total)}</strong>
                </p>

                <form onSubmit={submit} className="mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-name" className="label">Your name *</label>
                      <input id="enq-name" required minLength={2} className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="enq-phone" className="label">Phone / WhatsApp *</label>
                      <input id="enq-phone" required type="tel" inputMode="tel" className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="+91" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="enq-city" className="label">City</label>
                    <input id="enq-city" className="field" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} autoComplete="address-level2" />
                  </div>
                  <div>
                    <label htmlFor="enq-note" className="label">Anything else? <span className="font-normal text-ink/50">(optional)</span></label>
                    <textarea id="enq-note" rows={2} className="field resize-none" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Gift wrap, delivery date, size doubts…" />
                  </div>
                  <AnimatePresence>
                    {error && (
                      <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-cherry-50 px-4 py-2 text-sm font-semibold text-cherry" role="alert">
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <button type="submit" disabled={pending} className="btn-whatsapp w-full py-4 text-base sm:text-lg">
                    {pending ? <LoaderCircle className="size-5 animate-spin" /> : <WhatsAppIcon className="size-6" />}
                    {pending ? "Preparing your message…" : "Send enquiry on WhatsApp"}
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-xs text-ink/50">
                    <Check className="size-3.5" /> Your details are only used to reply to this enquiry.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
