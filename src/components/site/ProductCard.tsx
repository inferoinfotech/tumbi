"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { burst } from "@/components/motion/confetti";
import { categoryName } from "@/lib/config";
import { cn, discountPercent, formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useBag } from "./BagProvider";
import { ProductImage } from "./ProductImage";

const TINTS = ["bg-blush-100", "bg-butter-100", "bg-sky-100", "bg-sage-100", "bg-lilac-100", "bg-cherry-50"];

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { add, openEnquiry } = useBag();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 18 });
  const glare = useTransform(mx, (v) => `radial-gradient(circle at ${v * 100}% 20%, rgba(255,255,255,.45), transparent 45%)`);

  const off = discountPercent(product.price, product.mrp);
  const item = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0] ?? "",
    price: product.price,
    size: product.sizes[0] ?? "Free Size",
    color: product.colors[0]?.name ?? "As shown",
    qty: 1,
  });

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className="group relative"
    >
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-[2rem]", TINTS[index % TINTS.length])}>
        <Link href={`/products/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <ProductImage
            src={product.images[0]}
            alt={`${product.name} — ${categoryName(product.category)} kidswear by Tumbi`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition duration-700 ease-out group-hover:scale-110",
              product.images[1] && "group-hover:opacity-0",
            )}
          />
          {product.images[1] && (
            <ProductImage
              src={product.images[1]}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="scale-110 object-cover opacity-0 transition duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>

        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
        />

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span className="-rotate-6 rounded-full bg-cherry px-3 py-1 font-display text-xs font-semibold text-ivory shadow-pop-sm transition-transform group-hover:rotate-3">
              {product.badge}
            </span>
          )}
        </div>
        {off > 0 && (
          <span className="pointer-events-none absolute top-3 right-3 grid size-14 rotate-12 place-items-center rounded-full bg-butter text-center font-display text-xs leading-none font-bold text-cherry-700 transition-transform duration-500 group-hover:rotate-[372deg]">
            {off}%<br />OFF
          </span>
        )}
        {!product.inStock && (
          <span className="pointer-events-none absolute inset-x-3 bottom-3 rounded-full bg-ink/75 py-1.5 text-center text-xs font-bold text-white backdrop-blur">
            Sold out — ask us for restock!
          </span>
        )}

        {product.inStock && (
          <div className="absolute right-2.5 bottom-2.5 flex gap-2 transition-transform duration-300 ease-out sm:inset-x-3 sm:bottom-3 sm:translate-y-[130%] sm:group-focus-within:translate-y-0 sm:group-hover:translate-y-0 pointer-coarse:translate-y-0">
            <button
              type="button"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              onClick={() => openEnquiry([item()])}
              className="flex size-11 items-center justify-center gap-1.5 rounded-full bg-[#25D366] font-display text-sm font-semibold text-white shadow-lg transition hover:bg-[#1fb457] sm:size-auto sm:flex-1 sm:py-2.5"
            >
              <WhatsAppIcon className="size-5 sm:size-4" /> <span className="max-sm:hidden">Quick enquire</span>
            </button>
            <button
              type="button"
              aria-label={`Add ${product.name} to bag`}
              onClick={(e) => {
                add(item());
                burst(e.clientX, e.clientY, 18);
              }}
              className="grid size-11 place-items-center rounded-full bg-white text-cherry shadow-lg transition hover:rotate-90 hover:bg-cherry hover:text-ivory"
            >
              <Plus className="size-5" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 px-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wider text-cherry-400 uppercase">{categoryName(product.category)}</p>
          <div className="flex -space-x-1">
            {product.colors.slice(0, 4).map((c) => (
              <span key={c.name} title={c.name} className="size-4 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c.hex }} />
            ))}
          </div>
        </div>
        <h3 className="mt-1 font-display text-lg leading-tight font-semibold text-ink">
          <Link href={`/products/${product.slug}`} className="bg-[length:0%_3px] bg-left-bottom bg-no-repeat bg-gradient-to-r from-blush to-blush transition-[background-size] duration-300 hover:bg-[length:100%_3px]">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-xl font-bold text-cherry">{formatPrice(product.price)}</span>
          {off > 0 && <span className="text-sm text-ink/40 line-through">{formatPrice(product.mrp!)}</span>}
        </p>
      </div>
    </motion.div>
  );
}
