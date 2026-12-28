"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function Accordion({
  items,
  defaultOpen = 0,
  className,
}: {
  items: { title: string; content: ReactNode }[];
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className={cn("space-y-3", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={cn("rounded-3xl border-2 transition-colors", isOpen ? "border-cherry/20 bg-white" : "border-transparent bg-ivory")}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-semibold text-ink"
              >
                {it.title}
                <motion.span animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className={cn("grid size-8 shrink-0 place-items-center rounded-full", isOpen ? "bg-cherry text-ivory" : "bg-white text-cherry")}>
                  <Plus className="size-4" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-ink/70">{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
