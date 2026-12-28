"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES } from "@/lib/config";
import { cn } from "@/lib/format";
import type { Product } from "@/lib/types";

type Sort = "new" | "price-asc" | "price-desc" | "discount";

const SORTS: { value: Sort; label: string }[] = [
  { value: "new", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "discount", label: "Biggest savings" },
];

export function ProductExplorer({ products, initialCategory = "all" }: { products: Product[]; initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("new");
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- follow ?category= when it changes externally
    setCategory(initialCategory);
  }, [initialCategory]);

  const pick = (c: string) => {
    setCategory(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", c);
    window.history.replaceState(null, "", url);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!inStockOnly || p.inStock) &&
        (!q || `${p.name} ${p.shortDescription} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase().includes(q)),
    );
    const off = (p: Product) => (p.mrp ? (p.mrp - p.price) / p.mrp : 0);
    return out.sort((a, b) =>
      sort === "price-asc"
        ? a.price - b.price
        : sort === "price-desc"
          ? b.price - a.price
          : sort === "discount"
            ? off(b) - off(a)
            : b.createdAt.localeCompare(a.createdAt),
    );
  }, [products, category, query, sort, inStockOnly]);

  const chips = [{ slug: "all", name: "Everything", emoji: "🌈" }, ...CATEGORIES];

  return (
    <div className="container-x">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
        {chips.map((c) => {
          const active = category === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => pick(c.slug)}
              aria-pressed={active}
              className={cn(
                "relative shrink-0 rounded-full border-2 px-5 py-2.5 font-display font-semibold transition-all",
                active ? "border-cherry text-ivory" : "border-cherry/15 bg-white text-ink/75 hover:-translate-y-0.5 hover:border-cherry/40",
              )}
            >
              {active && (
                <motion.span layoutId="cat-chip" className="absolute inset-0 rounded-full bg-cherry" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <span className="relative">
                {c.emoji} {c.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-[2rem] bg-white p-3 shadow-card sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-cherry/60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search frocks, rompers, colours…"
            className="w-full rounded-full bg-ivory-100 py-3 pr-10 pl-12 outline-none focus:ring-4 focus:ring-blush-200"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 text-ink/40 hover:text-cherry">
              <X className="size-4" />
            </button>
          )}
        </label>
        <div className="flex items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-full bg-ivory-100 px-4 py-3 text-sm font-semibold select-none">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="size-4 accent-cherry" />
            In stock
          </label>
          <label className="relative flex items-center">
            <span className="sr-only">Sort by</span>
            <SlidersHorizontal className="pointer-events-none absolute left-4 size-4 text-cherry" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none rounded-full bg-ivory-100 py-3 pr-5 pl-10 text-sm font-semibold outline-none focus:ring-4 focus:ring-blush-200"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-ink/55" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "style" : "styles"}
      </p>

      {list.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-20 text-center">
          <Mascot className="w-36" />
          <p className="mt-4 font-display text-2xl font-semibold text-cherry">Hmm, nothing matches that.</p>
          <p className="mt-1 text-ink/60">Try another category — or ask us on WhatsApp, we might have it!</p>
          <button
            type="button"
            onClick={() => {
              pick("all");
              setQuery("");
              setInStockOnly(false);
            }}
            className="btn-ghost mt-6"
          >
            Reset filters
          </button>
        </motion.div>
      ) : (
        <motion.ul layout className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
              >
                <ProductCard product={p} index={i} priority={i < 4} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

export function ProductExplorerFromUrl({ products }: { products: Product[] }) {
  const sp = useSearchParams();
  return <ProductExplorer products={products} initialCategory={sp.get("category") ?? "all"} />;
}
