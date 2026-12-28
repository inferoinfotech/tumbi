"use client";

import { useActionState, useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, LoaderCircle, Lock } from "lucide-react";
import { login, type FormState } from "@/lib/actions/admin";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="mt-8 space-y-4">
      <div>
        <label htmlFor="password" className="label">Admin password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-cherry/50" />
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            required
            autoFocus
            autoComplete="current-password"
            className="field pr-12 pl-11"
          />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute top-1/2 right-4 -translate-y-1/2 text-ink/40 hover:text-cherry">
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>
      {state.error && (
        <motion.p animate={{ x: [0, -8, 8, -6, 6, 0] }} className="rounded-2xl bg-cherry-50 px-4 py-2 text-sm font-semibold text-cherry" role="alert">
          {state.error}
        </motion.p>
      )}
      <button type="submit" disabled={pending} className="btn-primary w-full py-4 text-lg">
        {pending && <LoaderCircle className="size-5 animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
