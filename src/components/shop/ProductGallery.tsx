"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductImage } from "@/components/site/ProductImage";
import { cn } from "@/lib/format";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const go = (next: number) => {
    const n = (next + images.length) % images.length;
    setState([n, next > index ? 1 : -1]);
  };

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row lg:sticky lg:top-28">
      {images.length > 1 && (
        <div className="flex gap-3 lg:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1}`}
              className={cn(
                "relative aspect-[4/5] w-20 overflow-hidden rounded-2xl bg-blush-100 ring-offset-2 ring-offset-ivory-50 transition",
                i === index ? "ring-4 ring-cherry" : "opacity-70 hover:opacity-100",
              )}
            >
              <ProductImage src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[2.5rem] bg-blush-100"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onPointerLeave={() => setZoom(null)}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0"
            initial={{ x: dir >= 0 ? "100%" : "-100%", opacity: 0.4 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir >= 0 ? "-100%" : "100%", opacity: 0.4 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
          >
            <ProductImage
              src={images[index]}
              alt={index === 0 ? name : `${name} — view ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-200 ease-out"
              style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous image" className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-cherry shadow-lg transition hover:scale-110">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next image" className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-cherry shadow-lg transition hover:scale-110">
              <ChevronRight className="size-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((src, i) => (
                <span key={src} className={cn("h-2 rounded-full bg-white transition-all", i === index ? "w-6" : "w-2 opacity-60")} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
