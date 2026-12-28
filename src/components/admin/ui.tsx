import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function AdminHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-cherry sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-ink/60">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  const hasBg = /(^|\s)bg-/.test(className ?? "");
  return <div className={cn("rounded-[2rem] p-6 shadow-card", !hasBg && "bg-white", className)}>{children}</div>;
}

export function PanelSkeleton({ header = false }: { header?: boolean }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      {header && <div className="h-10 w-64 animate-pulse rounded-2xl bg-blush-100" />}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-[2rem] bg-white" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-[2rem] bg-white" />
    </div>
  );
}

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading">
      <div className="h-12 animate-pulse rounded-2xl bg-white" />
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-[1.75rem] bg-white" />
      ))}
    </div>
  );
}

export function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[2rem] border-2 border-dashed border-cherry/15 bg-white/60 px-6 py-14 text-center">
      <p className="font-display text-xl font-semibold text-cherry">{title}</p>
      <p className="mt-1 text-ink/60">{text}</p>
    </div>
  );
}
