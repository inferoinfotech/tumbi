"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const presets: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -30 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0 } },
  pop: { hidden: { opacity: 0, scale: 0.6, rotate: -6 }, show: { opacity: 1, scale: 1, rotate: 0 } },
  tilt: { hidden: { opacity: 0, y: 40, rotate: 4 }, show: { opacity: 1, y: 0, rotate: 0 } },
};

type Props = {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof presets;
  delay?: number;
  as?: "div" | "section" | "li" | "span" | "article";
};

export function Reveal({ children, className, variant = "up", delay = 0, as = "div" }: Props) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={presets[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay }}
    >
      {children}
    </M>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ul";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </M>
  );
}

export function StaggerItem({
  children,
  className,
  variant = "up",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof presets;
  as?: "div" | "li";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={presets[variant]}
      transition={{ type: "spring", stiffness: 120, damping: 15 }}
    >
      {children}
    </M>
  );
}
