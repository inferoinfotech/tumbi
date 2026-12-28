import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && <p className="font-hand text-2xl text-cherry-400 sm:text-3xl">{eyebrow}</p>}
      <h2 className="mt-1 text-4xl leading-[1.05] font-bold text-cherry sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-ink/65">{children}</p>}
    </Reveal>
  );
}
