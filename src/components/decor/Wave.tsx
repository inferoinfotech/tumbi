import { cn } from "@/lib/format";

/** Seamless, horizontally drifting wave used as a section divider. */
export function Wave({
  className,
  color = "#812D40",
  flip = false,
  speed = "animate-wave",
}: {
  className?: string;
  color?: string;
  flip?: boolean;
  speed?: string;
}) {
  const d =
    "M0 40 C 150 80 350 0 600 40 C 850 80 1050 0 1200 40 L1200 100 L0 100 Z";
  return (
    <div
      className={cn("pointer-events-none relative h-10 w-full overflow-hidden sm:h-14", flip && "rotate-180", className)}
      aria-hidden
    >
      <div className={cn("absolute inset-y-0 left-0 flex w-[200%]", speed)}>
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="h-full w-1/2">
          <path d={d} fill={color} />
        </svg>
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="h-full w-1/2">
          <path d={d} fill={color} />
        </svg>
      </div>
    </div>
  );
}
