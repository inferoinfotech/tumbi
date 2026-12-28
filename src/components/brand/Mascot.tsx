"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MASCOT_ARM, MASCOT_BODY, MASCOT_EYES, MASCOT_MOUTH } from "./paths";

type Props = {
  className?: string;
  body?: string;
  arm?: string;
  face?: string;
  /** Eyes follow the pointer. */
  track?: boolean;
  /** Gentle idle bounce. */
  bounce?: boolean;
  title?: string;
};

export function Mascot({
  className,
  body = "#812D40",
  arm = "#E9BDB9",
  face = "#F5EDDF",
  track = true,
  bounce = true,
  title = "Tumbi mascot",
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const ex = useMotionValue(0);
  const ey = useMotionValue(0);
  const sx = useSpring(ex, { stiffness: 220, damping: 18 });
  const sy = useSpring(ey, { stiffness: 220, damping: 18 });

  useEffect(() => {
    if (!track) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * 0.5);
      const dy = e.clientY - (r.top + r.height * 0.35);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400);
      ex.set((dx / d) * 9 * k);
      ey.set((dy / d) * 9 * k);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [track, ex, ey]);

  return (
    <svg
      ref={ref}
      viewBox="-20 -20 724 924"
      className={className}
      role="img"
      aria-label={title}
    >
      <g className={bounce ? "animate-bob [transform-box:fill-box] origin-bottom" : undefined}>
        <path d={MASCOT_BODY} fill={body} />
        <motion.path
          d={MASCOT_ARM}
          fill={arm}
          style={{ transformBox: "fill-box", transformOrigin: "10% 20%" }}
          animate={{ rotate: [0, -6, 0, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
        />
        <motion.g style={{ x: sx, y: sy }}>
          <g className="animate-blink [transform-box:fill-box] origin-center">
            {MASCOT_EYES.map((e) => (
              <g key={e.cx}>
                <circle cx={e.cx} cy={e.cy} r={21} fill={face} />
                <circle cx={e.cx + 6} cy={e.cy - 7} r={6} fill={body} opacity={0.35} />
              </g>
            ))}
          </g>
        </motion.g>
        <path d={MASCOT_MOUTH} fill={face} />
        <ellipse cx={230} cy={390} rx={34} ry={20} fill="#F2A3A0" opacity={0.55} />
        <ellipse cx={520} cy={345} rx={34} ry={20} fill="#F2A3A0" opacity={0.55} />
      </g>
    </svg>
  );
}
