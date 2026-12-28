"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/format";

const STEPS = [
  { year: "The idea", title: "A tiny frustration", text: "Lovely kidswear was either too stiff, too plain or too pricey. We knew little ones deserved better.", tone: "bg-blush" },
  { year: "First sketch", title: "Tumbi is born", text: "A round, huggable mascot and a promise: luxury-soft fabrics with playful, happy design.", tone: "bg-butter" },
  { year: "First drop", title: "40 frocks, gone in a week", text: "Our cherry frock sold out over WhatsApp chats with mums & dads who became our first fans.", tone: "bg-sky" },
  { year: "Today", title: "2,000+ little humans", text: "From newborn rompers to festive kurtas — still handpicked, still personally packed.", tone: "bg-sage" },
];

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <ol ref={ref} className="relative mx-auto mt-14 max-w-3xl">
      <span className="absolute top-0 bottom-0 left-6 w-1.5 rounded-full bg-cherry/10 sm:left-1/2 sm:-translate-x-1/2" />
      <motion.span style={{ scaleY }} className="absolute top-0 bottom-0 left-6 w-1.5 origin-top rounded-full bg-cherry sm:left-1/2 sm:-translate-x-1/2" />
      {STEPS.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className={cn("relative mb-12 pl-16 sm:w-1/2 sm:pl-0", i % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12 sm:text-right")}
        >
          <span className={cn("absolute top-1 left-3 size-8 rounded-full border-4 border-ivory-50 shadow-card", s.tone, i % 2 ? "sm:-left-4" : "sm:right-[-1rem] sm:left-auto")} />
          <p className="font-hand text-2xl text-cherry-400">{s.year}</p>
          <h3 className="text-2xl font-bold text-ink">{s.title}</h3>
          <p className="mt-1 text-ink/65">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
