"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { WhatsAppIcon } from "@/components/icons/Social";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { useBag } from "./BagProvider";

export const NAV = [
  { href: "/", label: "Home", color: "bg-blush" },
  { href: "/products", label: "Shop", color: "bg-butter" },
  { href: "/about", label: "About", color: "bg-sky" },
  { href: "/contact", label: "Contact", color: "bg-sage" },
  { href: "/my-orders", label: "My Orders", color: "bg-lilac" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export function Header({ announcement }: { announcement: string }) {
  const pathname = usePathname();
  const { count, bump, setDrawerOpen, store } = useBag();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    setHidden(y > 320 && y > prev && !open);
  });

  useEffect(() => {
    lockScroll("menu", open);
  }, [open]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu on navigation
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {announcement && (
        <div className="relative z-50 bg-cherry text-ivory">
          <p className="container-x py-2 text-center text-xs font-bold tracking-wide sm:text-sm">{announcement}</p>
        </div>
      )}
      <motion.header
        className="sticky top-0 z-40"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
      >
        <div
          className={cn(
            "transition-all duration-300",
            scrolled ? "bg-ivory-50/85 py-2 shadow-[0_10px_30px_-18px_rgba(129,45,64,.5)] backdrop-blur-lg" : "bg-transparent py-4",
          )}
        >
          <div className="container-x flex items-center justify-between gap-4">
            <Link href="/" aria-label="Tumbi home" className="shrink-0">
              <Logo className={cn("w-auto transition-all duration-300", scrolled ? "h-10" : "h-12 sm:h-14")} />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul
                className="flex items-center gap-1 rounded-full border-2 border-cherry/10 bg-white/70 p-1.5 backdrop-blur"
                onMouseLeave={() => setHover(null)}
              >
                {NAV.map((item) => {
                  const active = isActive(pathname, item.href);
                  const show = hover ? hover === item.href : active;
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHover(item.href)}
                        className={cn(
                          "relative z-10 block rounded-full px-4 py-2 font-display text-[15px] font-semibold transition-colors",
                          show ? "text-cherry-700" : "text-ink/70 hover:text-cherry",
                        )}
                      >
                        {item.label}
                      </Link>
                      {show && (
                        <motion.span
                          layoutId="nav-pill"
                          className={cn("absolute inset-0 rounded-full", item.color)}
                          transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={waLink(store.whatsapp, "Hi Tumbi! 👋")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="hidden size-11 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-110 hover:rotate-6 sm:grid"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Open bag, ${count} items`}
                className="relative grid size-11 place-items-center rounded-full bg-cherry text-ivory shadow-pop-sm transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <motion.span key={bump} initial={bump ? { scale: 1.5, rotate: -20 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
                  <ShoppingBag className="size-5" />
                </motion.span>
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 600, damping: 15 }}
                      className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full border-2 border-ivory-50 bg-butter px-1 text-[11px] font-black text-cherry-700"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="grid size-11 place-items-center rounded-full border-2 border-cherry/15 bg-white text-cherry lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] overflow-hidden bg-cherry text-ivory lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
            data-lenis-prevent
          >
            <div className="container-x flex items-center justify-between py-4">
              <Logo variant="reverse" className="h-12 w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full bg-ivory text-cherry"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x mt-6">
              <ul className="space-y-2">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -40, rotate: -4 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    transition={{ delay: 0.2 + i * 0.07, type: "spring", stiffness: 200, damping: 18 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-4 font-display text-5xl font-bold",
                        isActive(pathname, item.href) ? "text-butter" : "text-ivory",
                      )}
                    >
                      <span className={cn("size-4 rounded-full", item.color)} />
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="absolute -right-10 -bottom-10 w-64"
              initial={{ y: 200, rotate: 20 }}
              animate={{ y: 0, rotate: -8 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 120, damping: 14 }}
            >
              <Mascot body="#F5EDDF" face="#812D40" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
