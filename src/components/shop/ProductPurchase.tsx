"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus, Plus, Ruler, ShoppingBag, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { burst } from "@/components/motion/confetti";
import { useBag } from "@/components/site/BagProvider";
import { cn, formatPrice } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

const SIZE_GUIDE = [
  ["0-6M", "Up to 67 cm", "Up to 7.5 kg"],
  ["6-12M", "67 – 76 cm", "7.5 – 10 kg"],
  ["1-2Y", "76 – 92 cm", "10 – 13 kg"],
  ["2-3Y", "92 – 98 cm", "13 – 15 kg"],
  ["3-4Y", "98 – 104 cm", "15 – 17 kg"],
  ["4-5Y", "104 – 110 cm", "17 – 19 kg"],
  ["5-6Y", "110 – 116 cm", "19 – 21 kg"],
  ["6-7Y", "116 – 122 cm", "21 – 24 kg"],
  ["7-8Y", "122 – 128 cm", "24 – 27 kg"],
  ["8-10Y", "128 – 140 cm", "27 – 34 kg"],
  ["10-12Y", "140 – 152 cm", "34 – 42 kg"],
];

export function ProductPurchase({ product }: { product: Product }) {
  const { add, openEnquiry, store } = useBag();
  const [size, setSize] = useState<string>(product.sizes.length === 1 ? product.sizes[0] : "");
  const [color, setColor] = useState(product.colors[0]?.name ?? "As shown");
  const [qty, setQty] = useState(1);
  const [nudge, setNudge] = useState(false);
  const [guide, setGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [mounted, setMounted] = useState(false);
  const actions = useRef<HTMLDivElement>(null);
  const sizes = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    const el = actions.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setMounted(true);
      setShowBar(!entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (showBar) root.dataset.stickyCta = "";
    else delete root.dataset.stickyCta;
    return () => {
      delete root.dataset.stickyCta;
    };
  }, [showBar]);

  const item = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0] ?? "",
    price: product.price,
    size,
    color,
    qty,
  });

  const needSize = () => {
    if (size) return false;
    if (sizes.current && sizes.current.getBoundingClientRect().top > window.innerHeight - 120) {
      sizes.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setNudge(true);
    setTimeout(() => setNudge(false), 700);
    return true;
  };

  if (!product.inStock) {
    return (
      <div className="rounded-[2rem] bg-ivory p-6">
        <p className="font-display text-xl font-semibold text-cherry">This one&apos;s sold out right now 😢</p>
        <p className="mt-1 text-ink/65">Message us and we&apos;ll let you know the moment it&apos;s back.</p>
        <a
          href={waLink(store.whatsapp, `Hi Tumbi! Please notify me when "${product.name}" is back in stock.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-5 w-full py-4 text-lg"
        >
          <WhatsAppIcon className="size-6" /> Notify me on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {product.colors.length > 0 && (
        <fieldset>
          <legend className="font-display font-semibold text-ink">
            Colour: <span className="text-cherry">{color}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-pressed={color === c.name}
                aria-label={c.name}
                title={c.name}
                className={cn(
                  "relative grid size-11 place-items-center rounded-full border-4 border-white shadow-card transition hover:scale-110",
                  color === c.name && "ring-4 ring-cherry",
                )}
                style={{ backgroundColor: c.hex }}
              >
                {color === c.name && <Check className="size-4 text-white mix-blend-difference" />}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset ref={sizes}>
        <div className="flex items-center justify-between">
          <legend className="font-display font-semibold text-ink">
            Size: <span className="text-cherry">{size || "pick one"}</span>
          </legend>
          <button type="button" onClick={() => setGuide(true)} className="flex items-center gap-1.5 text-sm font-semibold text-cherry underline-offset-4 hover:underline">
            <Ruler className="size-4" /> Size guide
          </button>
        </div>
        <motion.div
          className="mt-3 flex flex-wrap gap-2"
          animate={nudge ? { x: [0, -10, 10, -8, 8, 0] } : { x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={cn(
                "min-w-16 rounded-2xl border-2 px-4 py-2.5 font-display font-semibold transition-all",
                size === s
                  ? "-translate-y-0.5 border-cherry bg-cherry text-ivory shadow-pop-sm"
                  : nudge
                    ? "border-cherry-300 bg-cherry-50 text-cherry"
                    : "border-cherry/15 bg-white text-ink hover:border-cherry/50",
              )}
            >
              {s}
            </button>
          ))}
        </motion.div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1 rounded-full bg-white p-1.5 shadow-card">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid size-10 place-items-center rounded-full bg-ivory text-cherry transition hover:bg-blush-100">
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center font-display text-lg font-bold" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity" className="grid size-10 place-items-center rounded-full bg-ivory text-cherry transition hover:bg-blush-100">
            <Plus className="size-4" />
          </button>
        </div>
        <p className="text-sm text-ink/60">
          Total <strong className="font-display text-lg text-cherry">{formatPrice(product.price * qty)}</strong>
        </p>
      </div>

      <div ref={actions} className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <button
          type="button"
          onClick={() => !needSize() && openEnquiry([item()])}
          className="btn-whatsapp py-4 text-lg"
        >
          <WhatsAppIcon className="size-6" /> Enquire on WhatsApp
        </button>
        <button
          type="button"
          onClick={(e) => {
            if (needSize()) return;
            add(item());
            burst(e.clientX, e.clientY, 26);
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
          className="btn-ghost py-4 text-lg"
        >
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span key="ok" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="flex items-center gap-2">
                <Check className="size-5" /> Added!
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="flex items-center gap-2">
                <ShoppingBag className="size-5" /> Add to bag
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {mounted && createPortal(
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-cherry/10 bg-ivory-50/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-12px_rgba(129,45,64,.25)] backdrop-blur sm:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-ink/60">{size ? `Size ${size} · ${color}` : "Pick a size"}</p>
                <p className="font-display text-xl leading-tight font-bold text-cherry">{formatPrice(product.price * qty)}</p>
              </div>
              <button
                type="button"
                aria-label="Add to bag"
                onClick={(e) => {
                  if (needSize()) return;
                  add(item());
                  burst(e.clientX, e.clientY, 20);
                }}
                className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-cherry bg-white text-cherry"
              >
                <ShoppingBag className="size-5" />
              </button>
              <button type="button" onClick={() => !needSize() && openEnquiry([item()])} className="btn-whatsapp shrink-0 px-5 py-3">
                <WhatsAppIcon className="size-5" /> Enquire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}

      {mounted && createPortal(
      <AnimatePresence>
        {guide && (
          <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Size guide">
            <motion.button type="button" aria-label="Close" className="absolute inset-0 bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGuide(false)} />
            <motion.div
              className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-[2rem] bg-ivory-50 p-6"
              initial={{ scale: 0.85, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              data-lenis-prevent
            >
              <button type="button" onClick={() => setGuide(false)} aria-label="Close" className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white text-cherry">
                <X className="size-4" />
              </button>
              <h3 className="flex items-center gap-2 text-2xl font-bold text-cherry">
                <Ruler className="size-6" /> Size guide
              </h3>
              <p className="mt-1 text-sm text-ink/60">Between sizes? We suggest sizing up — they grow so fast!</p>
              <table className="mt-4 w-full overflow-hidden rounded-2xl text-sm">
                <thead className="bg-cherry text-ivory">
                  <tr>
                    <th className="px-3 py-2 text-left">Size</th>
                    <th className="px-3 py-2 text-left">Height</th>
                    <th className="px-3 py-2 text-left">Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map(([s, h, w], i) => (
                    <tr key={s} className={cn(i % 2 ? "bg-white" : "bg-blush-100/50", product.sizes.includes(s) && "font-bold text-cherry")}>
                      <td className="px-3 py-2">{s}</td>
                      <td className="px-3 py-2">{h}</td>
                      <td className="px-3 py-2">{w}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </div>
  );
}
