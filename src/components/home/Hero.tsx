"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Star as StarIcon } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { Cloud, FatStar, Heart, SmileCloud, Star, Sun, Swirl } from "@/components/decor/Doodles";
import { WhatsAppIcon } from "@/components/icons/Social";
import { ProductImage } from "@/components/site/ProductImage";
import { useBag } from "@/components/site/BagProvider";
import { waLink } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

function useParallax(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return { x: useSpring(x, { stiffness: 80, damping: 15 }), y: useSpring(y, { stiffness: 80, damping: 15 }) };
}

const WORDS = [
  { t: "Tiny", c: "" },
  { t: "clothes", c: "" },
  { t: "for", c: "" },
  { t: "big", c: "text-cherry relative" },
  { t: "adventures", c: "" },
];

export function Hero({ picks }: { picks: Product[] }) {
  const { store } = useBag();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const p1 = useParallax(mx, my, 30);
  const p2 = useParallax(mx, my, -22);
  const p3 = useParallax(mx, my, 14);
  const p4 = useParallax(mx, my, -40);

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="paper relative isolate overflow-hidden pt-6 pb-20 sm:pb-28"
    >
      <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <motion.div style={p4} className="absolute top-10 left-[4%] -z-10 hidden md:block">
        <Cloud className="w-28 animate-float-slow opacity-90" />
      </motion.div>
      <motion.div style={p3} className="absolute bottom-24 left-[42%] -z-10 hidden lg:block">
        <Swirl className="w-28 opacity-60" />
      </motion.div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY }} className="relative z-10 pt-6 lg:pt-0">
          <span className="chip pop-in" style={{ animationDelay: "100ms" }}>
            <span className="size-2 animate-ping rounded-full bg-cherry" /> New winter drop is here
          </span>

          <h1 className="mt-5 text-[13vw] leading-[0.92] font-bold tracking-tight text-ink sm:text-7xl xl:text-8xl">
            {WORDS.map((w, i) => (
              <span key={w.t} className="inline-block overflow-hidden pr-[0.22em] pb-[0.08em] align-bottom">
                <span className={`rise ${w.c}`} style={{ animationDelay: `${180 + i * 90}ms` }}>
                  {w.t}
                  {w.t === "big" && (
                    <svg viewBox="0 0 200 24" className="absolute -bottom-1 left-0 w-full" aria-hidden>
                      <motion.path
                        d="M4 16 C40 4 80 22 120 10 S180 8 196 14"
                        stroke="#E9BDB9"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1, duration: 0.8, ease: "easeInOut" }}
                      />
                    </svg>
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p className="rise mt-6 max-w-lg text-lg text-ink/70 sm:text-xl" style={{ animationDelay: "650ms" }}>
            Luxury-soft, playfully designed kidswear for babies &amp; kids aged 0–12. Pick your favourites and
            order in one tap on WhatsApp.
          </p>

          <div className="rise mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap" style={{ animationDelay: "780ms" }}>
            <Link href="/products" className="btn-primary group px-8 py-4 text-lg max-sm:w-full">
              Shop the collection
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={waLink(store.whatsapp, "Hi Tumbi! I'd like to see your latest collection 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-7 py-4 text-lg max-sm:w-full"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> Chat to order
            </a>
          </div>

          <div className="rise mt-10 flex items-center gap-4" style={{ animationDelay: "900ms" }}>
            <div className="flex -space-x-3">
              {["bg-blush", "bg-butter", "bg-sky", "bg-sage"].map((c, i) => (
                <span key={c} className={`grid size-11 place-items-center rounded-full border-[3px] border-ivory-50 ${c} text-lg`}>
                  {["👧", "👦", "👶", "🧒"][i]}
                </span>
              ))}
            </div>
            <div>
              <div className="flex text-butter">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-sm font-semibold text-ink/70">Loved by 2,000+ little humans</p>
            </div>
          </div>
        </motion.div>

        <motion.div style={{ y: artY }} className="relative mx-auto aspect-square w-full max-w-[560px]">
          <div className="absolute inset-[6%] animate-blob bg-blush shadow-[inset_0_-30px_60px_rgba(129,45,64,.15)]" />
          <div className="absolute inset-[16%] animate-blob bg-blush-100 [animation-delay:-4s]" />

          <motion.div style={p3} className="absolute inset-[18%] grid place-items-center">
            <div className="pop-in w-[78%]" style={{ animationDelay: "300ms" }}>
              <Mascot className="w-full drop-shadow-[0_30px_30px_rgba(129,45,64,.25)]" />
            </div>
          </motion.div>

          {picks[0] && (
            <motion.div style={p1} className="absolute top-[2%] -left-[2%] w-[34%]">
              <Link href={`/products/${picks[0].slug}`} className="pop-in block -rotate-[10deg] rounded-2xl bg-white p-2 pb-8 shadow-soft transition hover:rotate-0 hover:scale-105" style={{ animationDelay: "700ms" }}>
                <span className="relative block aspect-[4/5] overflow-hidden rounded-xl">
                  <ProductImage src={picks[0].images[0]} alt={picks[0].name} fill sizes="200px" priority className="object-cover" />
                </span>
                <span className="absolute inset-x-0 bottom-2 text-center font-hand text-lg text-cherry">{picks[0].name.split(" ").slice(0, 2).join(" ")}</span>
              </Link>
            </motion.div>
          )}
          {picks[1] && (
            <motion.div style={p2} className="absolute -right-[2%] bottom-[6%] w-[32%]">
              <Link href={`/products/${picks[1].slug}`} className="pop-in block rotate-[9deg] rounded-2xl bg-white p-2 pb-8 shadow-soft transition hover:rotate-0 hover:scale-105" style={{ animationDelay: "850ms" }}>
                <span className="relative block aspect-[4/5] overflow-hidden rounded-xl">
                  <ProductImage src={picks[1].images[0]} alt={picks[1].name} fill sizes="200px" priority className="object-cover" />
                </span>
                <span className="absolute inset-x-0 bottom-2 text-center font-hand text-lg text-cherry">{picks[1].name.split(" ").slice(0, 2).join(" ")}</span>
              </Link>
            </motion.div>
          )}

          <motion.div style={p4} className="absolute top-[4%] right-[8%] w-[18%]">
            <Sun className="w-full animate-spin-slow" />
          </motion.div>
          <motion.div style={p2} className="absolute bottom-[10%] left-[4%] w-[26%]">
            <SmileCloud className="w-full animate-float" />
          </motion.div>
          <motion.div style={p1} className="absolute top-[44%] -left-[4%] w-[10%]">
            <Heart className="w-full animate-wiggle" color="#812D40" />
          </motion.div>
          <motion.div style={p3} className="absolute top-[30%] right-[0%] w-[12%]">
            <FatStar className="w-full animate-wiggle" />
          </motion.div>
          <Star className="absolute top-[18%] left-[34%] w-[6%] animate-twinkle" color="#812D40" />
          <Star className="absolute right-[30%] bottom-[2%] w-[5%] animate-twinkle [animation-delay:1.2s]" />

          <div className="absolute right-[24%] -bottom-[4%] hidden size-28 sm:block">
            <svg viewBox="0 0 200 200" className="size-full animate-spin-slow" aria-hidden>
              <defs>
                <path id="hero-circle" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
              </defs>
              <circle cx="100" cy="100" r="98" fill="#812D40" />
              <text fontSize="19" fontWeight="700" letterSpacing="3" fill="#F5EDDF" fontFamily="var(--font-fredoka)">
                <textPath href="#hero-circle">SUPER SOFT • HANDPICKED • PLAYFUL •</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl">💕</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
