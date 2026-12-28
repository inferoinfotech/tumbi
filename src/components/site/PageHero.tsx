import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Cloud, Heart, Star, Sun } from "@/components/decor/Doodles";
import { Wave } from "@/components/decor/Wave";

export function PageHero({
  eyebrow,
  title,
  children,
  crumbs,
  tone = "bg-blush-100",
  waveColor = "#FDFAF4",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  crumbs?: { href: string; label: string }[];
  tone?: string;
  waveColor?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${tone}`}>
      <div className="dot-grid absolute inset-0 -z-10 opacity-60" />
      <Cloud className="absolute top-8 left-[6%] -z-10 w-24 animate-float-slow" />
      <Sun className="absolute top-6 right-[8%] -z-10 w-16 animate-spin-slow sm:w-20" />
      <Star className="absolute bottom-16 left-[18%] -z-10 size-6 animate-twinkle" color="#812D40" />
      <Heart className="absolute right-[20%] bottom-14 -z-10 size-8 animate-wiggle" color="#E9BDB9" />

      <div className="container-x pt-12 pb-16 text-center sm:pt-16 sm:pb-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="page-in mb-5 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1 rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-ink/60 backdrop-blur">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="size-3.5" />}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-cherry">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-cherry">{c.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="rise font-hand text-3xl text-cherry-400">{eyebrow}</p>}
        <h1 className="rise mt-1 text-5xl leading-[1] font-bold text-cherry sm:text-7xl" style={{ animationDelay: "120ms" }}>
          {title}
        </h1>
        {children && (
          <p className="rise mx-auto mt-5 max-w-2xl text-lg text-ink/65" style={{ animationDelay: "240ms" }}>
            {children}
          </p>
        )}
      </div>
      <Wave color={waveColor} className="-mb-px" />
    </section>
  );
}
