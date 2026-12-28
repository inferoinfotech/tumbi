"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  const fmt = (n: number) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  return (
    <>
      <span ref={ref} aria-hidden="true">{fmt(v)}</span>
      <span className="sr-only">{fmt(to)}</span>
    </>
  );
}

const STATS = [
  { to: 2000, suffix: "+", label: "happy little humans" },
  { to: 4.9, decimals: 1, suffix: "★", label: "average parent rating" },
  { to: 48, suffix: "h", label: "dispatch on most orders" },
  { to: 100, suffix: "%", label: "made with love" },
];

export function Stats() {
  return (
    <section className="container-x" aria-label="Tumbi in numbers">
      <div className="grid grid-cols-2 gap-4 rounded-[2.5rem] bg-cherry p-8 text-ivory sm:p-12 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className={`text-center ${i > 0 ? "lg:border-l-2 lg:border-dashed lg:border-ivory/20" : ""}`}>
            <p className="font-display text-5xl font-bold text-butter sm:text-6xl">
              <Counter to={s.to} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-ivory/75">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
