import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cloud, Heart, Star } from "@/components/decor/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/site/ProductImage";
import type { Product } from "@/lib/types";

type Tile = {
  href: string;
  kicker: string;
  title: string;
  cta: string;
  className: string;
  text: string;
  image?: string;
  deco: React.ReactNode;
};

export function PromoTiles({ products }: { products: Product[] }) {
  const img = (slug: string) => products.find((p) => p.slug === slug)?.images[0];
  const tiles: Tile[] = [
    {
      href: "/products?category=ethnic",
      kicker: "Festive edit",
      title: "Up to 25% off celebration wear",
      cta: "Shop festive",
      className: "bg-cherry",
      text: "text-ivory",
      image: img("festive-mini-kurta"),
      deco: <Star className="absolute top-8 right-[45%] size-10 animate-twinkle" />,
    },
    {
      href: "/products?category=baby",
      kicker: "Baby soft",
      title: "Organic rompers",
      cta: "Explore",
      className: "bg-butter",
      text: "text-cherry-700",
      image: img("cloud-nine-romper"),
      deco: <Cloud className="absolute top-4 left-[40%] w-16 animate-float" />,
    },
    {
      href: "/products?category=nightwear",
      kicker: "Night-night",
      title: "Dreamy PJ sets",
      cta: "Explore",
      className: "bg-sky",
      text: "text-cherry-700",
      image: img("starry-night-pj-set"),
      deco: <Heart className="absolute bottom-6 left-[42%] size-8 animate-wiggle" color="#812D40" />,
    },
  ];

  return (
    <section className="container-x pb-8" aria-label="Featured collections">
      <div className="grid gap-5 lg:grid-cols-4 lg:grid-rows-2">
        {tiles.map((t, i) => (
          <Reveal key={t.href} variant={i === 0 ? "left" : "right"} delay={i * 0.1} className={`${t.className} group relative overflow-hidden rounded-[2.5rem] ${i === 0 ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-2"}`}>
            <Link href={t.href} className={`relative flex h-full min-h-[240px] flex-col justify-between p-7 sm:p-9 ${i === 0 ? "lg:min-h-[520px]" : ""} ${t.text}`}>
              {t.deco}
              <div className="relative z-10 max-w-[60%] sm:max-w-[58%]">
                <p className="font-hand text-2xl opacity-90">{t.kicker}</p>
                <h3 className={`mt-1 leading-[1.02] font-bold ${i === 0 ? "text-[1.7rem] sm:text-6xl" : "text-[1.7rem] sm:text-4xl"}`}>{t.title}</h3>
              </div>
              <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 font-display font-semibold text-cherry transition group-hover:gap-3 group-hover:bg-white">
                {t.cta} <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </span>
              {t.image && (
                <span
                  className={`absolute -right-4 bottom-0 block aspect-[4/5] origin-bottom transition duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105 ${i === 0 ? "w-[44%] sm:w-[52%]" : "w-[40%] sm:w-[36%]"}`}
                >
                  <span className="absolute inset-0 overflow-hidden rounded-t-[3rem] shadow-2xl">
                    <ProductImage src={t.image} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  </span>
                </span>
              )}
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
