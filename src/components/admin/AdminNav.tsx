"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, MessageCircle, Settings, Shirt, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { logout } from "@/lib/actions/admin";
import { cn } from "@/lib/format";

const LINKS = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", Icon: Shirt },
  { href: "/admin/enquiries", label: "Enquiries", Icon: MessageCircle },
  { href: "/admin/messages", label: "Messages", Icon: Inbox },
  { href: "/admin/settings", label: "Store details", Icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav className="flex h-full flex-col">
      <Link href="/admin" className="px-3">
        <Logo variant="reverse" className="h-11 w-auto" />
      </Link>
      <p className="mt-1 px-3 text-xs font-bold tracking-widest text-blush uppercase">Admin</p>
      <ul className="mt-8 space-y-1">
        {LINKS.map(({ href, label, Icon }) => (
          <li key={href} className="relative">
            {active(href) && (
              <motion.span layoutId="admin-nav" className="absolute inset-0 rounded-2xl bg-ivory" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "relative flex items-center gap-3 rounded-2xl px-4 py-3 font-display font-semibold transition-colors",
                active(href) ? "text-cherry" : "text-ivory/80 hover:bg-white/10 hover:text-white",
              )}
            >
              <Icon className="size-5" /> {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-1 pt-6">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-2xl px-4 py-3 font-display font-semibold text-ivory/80 hover:bg-white/10 hover:text-white">
          <ExternalLink className="size-5" /> View website
        </a>
        <form action={logout}>
          <button type="submit" className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 font-display font-semibold text-ivory/80 hover:bg-white/10 hover:text-white">
            <LogOut className="size-5" /> Sign out
          </button>
        </form>
      </div>
    </nav>
  );

  return (
    <>
      <aside className="fixed inset-y-3 left-3 z-30 hidden w-64 rounded-[2rem] bg-cherry p-5 lg:block">{nav}</aside>
      <div className="sticky top-0 z-30 flex items-center justify-between bg-cherry px-4 py-3 lg:hidden">
        <Logo variant="reverse" className="h-9 w-auto" />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full bg-ivory text-cherry">
          <Menu className="size-5" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} className="absolute inset-y-0 left-0 w-72 bg-cherry p-5">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute top-5 right-4 grid size-9 place-items-center rounded-full bg-ivory text-cherry">
              <X className="size-4" />
            </button>
            {nav}
          </motion.aside>
        </div>
      )}
    </>
  );
}
