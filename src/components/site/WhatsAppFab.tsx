"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { waLink } from "@/lib/whatsapp";
import { useBag } from "./BagProvider";

export function WhatsAppFab() {
  const { store } = useBag();
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("tumbi:fab")) return;
    const t = setTimeout(() => setBubble(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setBubble(false);
    sessionStorage.setItem("tumbi:fab", "1");
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-end gap-3 transition-[bottom] duration-300 sm:right-6 sm:bottom-6 in-data-sticky-cta:max-sm:bottom-24">
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, x: 20, y: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, x: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mb-2 max-w-[220px] origin-bottom-right rounded-3xl rounded-br-md bg-white p-4 pr-9 text-sm shadow-soft"
          >
            <button type="button" onClick={dismiss} aria-label="Dismiss" className="absolute top-1 right-1 grid size-8 place-items-center rounded-full text-ink/40 hover:text-cherry">
              <X className="size-4" />
            </button>
            <p className="font-display font-semibold text-cherry">Hi there! 👋</p>
            <p className="mt-0.5 text-ink/70">Need a size tip or styling help? Chat with us!</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={waLink(store.whatsapp, "Hi Tumbi! 👋")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={dismiss}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 14 }}
        whileHover={{ scale: 1.1, rotate: 8 }}
        whileTap={{ scale: 0.9 }}
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,.7)] sm:size-16"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="relative size-7 sm:size-8" />
      </motion.a>
    </div>
  );
}
