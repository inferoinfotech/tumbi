import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/site/ProductImage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CATEGORIES } from "@/lib/config";
import type { Product } from "@/lib/types";

export function Categories({ products }: { products: Product[] }) {
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="cat-title">
      <SectionHeading eyebrow="what are we shopping today?" title={<span id="cat-title">Shop by <span className="squiggle-underline">category</span></span>} />
      <Stagger className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6" gap={0.07}>
        {CATEGORIES.map((c, i) => {
          const cover = products.find((p) => p.category === c.slug);
          const count = products.filter((p) => p.category === c.slug).length;
          return (
            <StaggerItem key={c.slug} variant="pop">
              <Link href={`/products?category=${c.slug}`} className="group flex flex-col items-center text-center">
                <span className="relative block aspect-square w-full max-w-[180px]">
                  <span
                    className={`absolute inset-0 animate-blob ${c.bg} ring-4 ${c.ring} ring-offset-4 ring-offset-ivory-50 transition duration-500 group-hover:scale-105`}
                    style={{ animationDelay: `${-i * 1.7}s` }}
                  />
                  <span className="absolute inset-[8%] overflow-hidden rounded-full transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-6deg]">
                    {cover && <ProductImage src={cover.images[0]} alt="" fill sizes="180px" className="scale-125 object-cover object-top" />}
                  </span>
                  <span className="absolute -top-1 -right-1 grid size-11 place-items-center rounded-full bg-white text-xl shadow-card transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">
                    {c.emoji}
                  </span>
                </span>
                <span className="mt-4 font-display text-xl font-semibold text-ink transition-colors group-hover:text-cherry">{c.name}</span>
                <span className="text-sm text-ink/55">{count} {count === 1 ? "style" : "styles"}</span>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
