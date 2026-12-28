"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Gift, HandHeart, Leaf, Ruler, Scissors, Sparkles } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";

const FEATURES = [
  { Icon: Leaf, title: "Cotton-first fabrics", text: "Breathable, pre-washed & gentle on the most sensitive skin.", bg: "bg-sage-100", fg: "text-[#3d6b39]" },
  { Icon: Sparkles, title: "Skin-safe colours", text: "AZO-free dyes that stay bright wash after wash.", bg: "bg-butter-100", fg: "text-[#8a6410]" },
  { Icon: Scissors, title: "Made to move", text: "Roomy cuts, soft seams and no scratchy tags. Ever.", bg: "bg-sky-100", fg: "text-[#2f5d80]" },
  { Icon: Ruler, title: "Sizes that grow", text: "Adjustable straps & cuffs that keep up with growth spurts.", bg: "bg-lilac-100", fg: "text-[#5b3d7a]" },
  { Icon: Gift, title: "Gift-ready packing", text: "Every order arrives in a keepsake Tumbi box with a note.", bg: "bg-blush-100", fg: "text-cherry" },
  { Icon: HandHeart, title: "Real human help", text: "Size doubts? Styling tips? We're one WhatsApp away.", bg: "bg-cherry-50", fg: "text-cherry" },
];

export function WhyTumbi() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 24));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 12]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative h-[300svh] bg-ivory sm:h-[260vh]" aria-labelledby="why-title">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="container-x flex items-end justify-between gap-6">
          <div>
            <p className="font-hand text-3xl text-cherry-400">why parents love us</p>
            <h2 id="why-title" className="mt-1 max-w-xl text-4xl leading-[1.05] font-bold text-cherry sm:text-6xl">
              Little details, <span className="squiggle-underline">big</span> comfort.
            </h2>
          </div>
          <motion.div style={{ rotate }} className="hidden w-32 shrink-0 md:block lg:w-40">
            <Mascot />
          </motion.div>
        </div>

        <motion.ul ref={track} style={{ x }} className="mt-10 flex w-max gap-4 pl-[max(1.25rem,calc((100vw-80rem)/2+2rem))] sm:mt-12 sm:gap-6">
          {FEATURES.map(({ Icon, title, text, bg, fg }, i) => (
            <li
              key={title}
              className={`group relative flex h-[300px] w-[270px] shrink-0 flex-col justify-between overflow-hidden rounded-[2.5rem] p-7 sm:h-[340px] sm:w-[360px] sm:p-8 ${bg} ${i % 2 ? "rotate-2" : "-rotate-2"} transition-transform duration-500 hover:rotate-0`}
            >
              <span className={`grid size-16 place-items-center rounded-2xl bg-white ${fg} shadow-card transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12`}>
                <Icon className="size-8" />
              </span>
              <span className="absolute -top-6 -right-2 font-display text-[9rem] leading-none font-bold text-white/60">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h3>
                <p className="mt-2 text-base text-ink/65 sm:text-lg">{text}</p>
              </div>
            </li>
          ))}
        </motion.ul>

        <div className="container-x mt-12">
          <div className="h-2 overflow-hidden rounded-full bg-cherry/10">
            <motion.div style={{ width: bar }} className="h-full rounded-full bg-cherry" />
          </div>
        </div>
      </div>
    </section>
  );
}
