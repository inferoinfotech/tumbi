"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { cn } from "@/lib/format";
import type { Product } from "@/lib/types";

const TABS = [
  { id: "featured", label: "Handpicked", emoji: "💝" },
  { id: "new", label: "Just landed", emoji: "✨" },
  { id: "bestseller", label: "Bestsellers", emoji: "🏆" },
] as const;

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("featured");

  const list = (
    tab === "featured"
      ? products.filter((p) => p.featured)
      : tab === "bestseller"
        ? products.filter((p) => p.bestseller)
        : products
  ).slice(0, 8);

  return (
    <div>
      <div role="tablist" aria-label="Product collections" className="mx-auto flex w-fit max-w-full justify-center gap-1 rounded-full bg-white p-1.5 shadow-card sm:gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "relative rounded-full px-3 py-2.5 text-sm font-display font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-base",
              tab === t.id ? "text-ivory" : "text-ink/70 hover:text-cherry",
            )}
          >
            {tab === t.id && (
              <motion.span layoutId="feat-tab" className="absolute inset-0 rounded-full bg-cherry" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative">
              {t.emoji} {t.label}
            </span>
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={`${tab}-${p.id}`}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 160, damping: 18, delay: i * 0.05 }}
            >
              <ProductCard product={p} index={i} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-14 text-center">
        <Link href="/products" className="btn-ghost group px-8 py-4 text-lg">
          See all {products.length} styles <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
