"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useOptimistic, useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, ExternalLink, Pencil, Search, Trash2 } from "lucide-react";
import { ProductImage } from "@/components/site/ProductImage";
import { deleteProduct, toggleProductFlag } from "@/lib/actions/admin";
import { CATEGORIES, categoryName } from "@/lib/config";
import { cn, formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { Empty } from "./ui";

function SavedToast() {
  const saved = useSearchParams().get("saved");
  return (
    <AnimatePresence>
      {saved && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-2 rounded-2xl bg-[#dcf8e6] px-4 py-3 font-semibold text-[#0f6b3a]"
        >
          <CircleCheck className="size-5" /> Product saved — your website is updated.
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Toggle({ on, onClick, label, disabled }: { on: boolean; onClick: () => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn("relative h-6 w-11 rounded-full transition-colors disabled:opacity-50", on ? "bg-cherry" : "bg-ivory-200")}
    >
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")} />
    </button>
  );
}

type Flag = "inStock" | "featured" | "bestseller";

const FLAG_LABELS: Record<Flag, string> = { inStock: "In stock", featured: "Featured", bestseller: "Bestseller" };

export function ProductsTable({ products: initial }: { products: Product[] }) {
  const [products, flip] = useOptimistic(initial, (list, p: { id: string; flag: Flag }) =>
    list.map((x) => (x.id === p.id ? { ...x, [p.flag]: !x[p.flag] } : x)),
  );
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [pending, start] = useTransition();

  const list = useMemo(
    () =>
      products.filter(
        (p) => (cat === "all" || p.category === cat) && (!q || p.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [products, q, cat],
  );

  return (
    <div>
      <Suspense>
        <SavedToast />
      </Suspense>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="field pl-11" />
        </label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="field sm:w-56" aria-label="Filter by category">
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {list.length === 0 ? (
        <Empty title="No products found" text="Try a different search, or add a new product." />
      ) : (
        <>
        <ul className="space-y-3 md:hidden">
          {list.map((p) => (
            <li key={p.id} className="rounded-[1.75rem] bg-white p-4 shadow-card">
              <div className="flex items-start gap-3">
                <Link href={`/admin/products/${p.id}`} className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-2xl bg-blush-100">
                  <ProductImage src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/products/${p.id}`} className="block font-semibold leading-snug text-ink">{p.name}</Link>
                  <span className="text-xs text-ink/50">{categoryName(p.category)} · {p.sizes.length} sizes</span>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="font-display font-bold text-cherry">{formatPrice(p.price)}</span>
                    {p.mrp && <span className="text-xs text-ink/40 line-through">{formatPrice(p.mrp)}</span>}
                  </p>
                </div>
                <div className="-mt-1 -mr-1 flex">
                  <Link href={`/admin/products/${p.id}`} aria-label="Edit" className="grid size-10 place-items-center rounded-full text-ink/60 hover:bg-ivory hover:text-cherry">
                    <Pencil className="size-4" />
                  </Link>
                  <button
                    type="button"
                    aria-label="Delete"
                    disabled={pending}
                    onClick={() => {
                      if (confirm(`Delete "${p.name}"? This cannot be undone.`)) start(() => deleteProduct(p.id));
                    }}
                    className="grid size-10 place-items-center rounded-full text-ink/60 hover:bg-cherry-50 hover:text-cherry"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-ivory-200 pt-3">
                {(["inStock", "featured", "bestseller"] as Flag[]).map((f) => (
                  <div key={f} className="flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-semibold tracking-wide text-ink/50 uppercase">{FLAG_LABELS[f]}</span>
                    <Toggle on={p[f]} disabled={pending} label={`${f} for ${p.name}`} onClick={() =>
                        start(async () => {
                          flip({ id: p.id, flag: f });
                          await toggleProductFlag(p.id, f);
                        })
                      } />
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <div className="overflow-x-auto rounded-[2rem] bg-white shadow-card max-md:hidden">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b-2 border-ivory-200 text-xs tracking-wider text-ink/50 uppercase">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-3 py-4">Price</th>
                <th className="px-3 py-4 text-center">In stock</th>
                <th className="px-3 py-4 text-center">Featured</th>
                <th className="px-3 py-4 text-center">Bestseller</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {list.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-ivory-100/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-xl bg-blush-100">
                        <ProductImage src={p.images[0]} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      <div className="min-w-0">
                        <Link href={`/admin/products/${p.id}`} className="block truncate font-semibold text-ink hover:text-cherry">{p.name}</Link>
                        <span className="text-xs text-ink/50">{categoryName(p.category)} · {p.sizes.length} sizes</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="font-display font-bold text-cherry">{formatPrice(p.price)}</span>
                    {p.mrp && <span className="block text-xs text-ink/40 line-through">{formatPrice(p.mrp)}</span>}
                  </td>
                  {(["inStock", "featured", "bestseller"] as Flag[]).map((f) => (
                    <td key={f} className="px-3 py-3 text-center">
                      <Toggle on={p[f]} disabled={pending} label={`${f} for ${p.name}`} onClick={() =>
                          start(async () => {
                            flip({ id: p.id, flag: f });
                            await toggleProductFlag(p.id, f);
                          })
                        } />
                    </td>
                  ))}
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <a href={`/products/${p.slug}`} target="_blank" aria-label="View on site" className="grid size-9 place-items-center rounded-full text-ink/50 hover:bg-ivory hover:text-cherry">
                        <ExternalLink className="size-4" />
                      </a>
                      <Link href={`/admin/products/${p.id}`} aria-label="Edit" className="grid size-9 place-items-center rounded-full text-ink/50 hover:bg-ivory hover:text-cherry">
                        <Pencil className="size-4" />
                      </Link>
                      <button
                        type="button"
                        aria-label="Delete"
                        disabled={pending}
                        onClick={() => {
                          if (confirm(`Delete "${p.name}"? This cannot be undone.`)) start(() => deleteProduct(p.id));
                        }}
                        className="grid size-9 place-items-center rounded-full text-ink/50 hover:bg-cherry-50 hover:text-cherry"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
    </div>
  );
}
