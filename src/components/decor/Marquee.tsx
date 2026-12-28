import { cn } from "@/lib/format";
import { Star } from "./Doodles";

export function Marquee({
  items,
  className,
  reverse = false,
  tone = "cherry",
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  tone?: "cherry" | "blush" | "butter";
}) {
  const tones = {
    cherry: "bg-cherry text-ivory",
    blush: "bg-blush text-cherry-700",
    butter: "bg-butter text-cherry-700",
  } as const;
  const row = (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-8 font-display text-xl font-semibold whitespace-nowrap sm:text-3xl">
          {t}
          <Star className="size-6 animate-twinkle sm:size-8" color={tone === "cherry" ? "#F4C95D" : "#812D40"} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("overflow-hidden py-4 sm:py-5", tones[tone], className)}>
      <div className={cn("flex w-max hover:[animation-play-state:paused]", reverse ? "animate-marquee-rev" : "animate-marquee")}>
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </div>
  );
}
