"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MessageCircle, PackageCheck, ShoppingBag } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const STEPS = [
  {
    Icon: ShoppingBag,
    title: "Pick your faves",
    text: "Browse the collection, choose size & colour and add cuties to your bag.",
    tone: "bg-blush",
  },
  {
    Icon: MessageCircle,
    title: "Enquire on WhatsApp",
    text: "One tap sends us your list. A real human confirms stock & sizing in minutes.",
    tone: "bg-butter",
  },
  {
    Icon: PackageCheck,
    title: "Pay & we deliver",
    text: "Pay securely via UPI or link in chat — we pack it with love and share tracking.",
    tone: "bg-sage",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section className="container-x py-24" aria-labelledby="how-title">
      <SectionHeading eyebrow="easy-peasy ordering" title={<span id="how-title">How Tumbi works</span>}>
        No checkout forms, no fuss. Shopping with us feels like texting a friend.
      </SectionHeading>

      <div ref={ref} className="relative mt-16">
        <svg viewBox="0 0 1000 120" className="absolute top-10 left-0 hidden w-full lg:block" preserveAspectRatio="none" aria-hidden>
          <path d="M120 60 C 300 -20, 380 140, 500 60 S 760 -20, 880 60" stroke="#E9BDB9" strokeWidth="4" strokeDasharray="10 12" fill="none" opacity=".6" />
          <motion.path d="M120 60 C 300 -20, 380 140, 500 60 S 760 -20, 880 60" stroke="#812D40" strokeWidth="5" fill="none" strokeLinecap="round" style={{ pathLength: draw }} />
        </svg>
        <ol className="relative grid gap-10 lg:grid-cols-3">
          {STEPS.map(({ Icon, title, text, tone }, i) => (
            <Reveal as="li" key={title} delay={i * 0.15} variant="pop" className="flex flex-col items-center text-center">
              <span className={`relative grid size-24 place-items-center rounded-[2rem] ${tone} text-cherry-700 shadow-card transition-transform duration-500 hover:rotate-12 hover:scale-110`}>
                <Icon className="size-10" strokeWidth={2.2} />
                <span className="absolute -top-3 -right-3 grid size-9 place-items-center rounded-full bg-cherry font-display text-lg font-bold text-ivory ring-4 ring-ivory-50">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-2xl font-bold text-ink">{title}</h3>
              <p className="mt-2 max-w-xs text-ink/65">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
