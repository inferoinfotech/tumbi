"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LoaderCircle, Send } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot";
import { burst } from "@/components/motion/confetti";
import { submitContact, type ContactState } from "@/lib/actions/public";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, {});
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state.ok && btn.current) {
      const r = btn.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top, 40);
    }
  }, [state]);

  return (
    <AnimatePresence mode="wait">
      {state.ok ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-10 text-center">
          <Mascot className="w-32" />
          <h3 className="mt-4 text-3xl font-bold text-cherry">Message received! 💌</h3>
          <p className="mt-2 max-w-sm text-ink/65">Thank you for writing to us. We usually reply within a few hours (Mon–Sat).</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            startTransition(() => action(fd));
          }}
          exit={{ opacity: 0, y: -20 }} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="label">Your name *</label>
              <input id="c-name" name="name" required minLength={2} className="field" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="c-phone" className="label">Phone</label>
              <input id="c-phone" name="phone" type="tel" className="field" autoComplete="tel" placeholder="+91" />
            </div>
          </div>
          <div>
            <label htmlFor="c-email" className="label">Email</label>
            <input id="c-email" name="email" type="email" className="field" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="c-subject" className="label">What&apos;s it about?</label>
            <select id="c-subject" name="subject" className="field">
              <option>Product question</option>
              <option>Size help</option>
              <option>Bulk / gifting order</option>
              <option>Collaboration</option>
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label htmlFor="c-msg" className="label">Message *</label>
            <textarea id="c-msg" name="message" required rows={5} className="field resize-none" placeholder="Tell us everything…" />
          </div>
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {state.error && (
            <p className="rounded-2xl bg-cherry-50 px-4 py-2 text-sm font-semibold text-cherry" role="alert">{state.error}</p>
          )}
          <button ref={btn} type="submit" disabled={pending} className="btn-primary w-full py-4 text-lg">
            {pending ? <LoaderCircle className="size-5 animate-spin" /> : <Send className="size-5" />}
            {pending ? "Sending…" : "Send message"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
