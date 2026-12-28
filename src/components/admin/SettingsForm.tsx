"use client";

import { startTransition, useActionState } from "react";
import { CircleCheck, LoaderCircle, Save } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { saveSettings, type FormState } from "@/lib/actions/admin";
import type { Settings } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { Card } from "./ui";

type Field = { name: keyof Settings; label: string; hint?: string; type?: string; wide?: boolean };

const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: "Brand",
    fields: [
      { name: "storeName", label: "Store name" },
      { name: "tagline", label: "Tagline" },
      { name: "announcement", label: "Announcement bar", hint: "Shown at the very top of every page. Leave empty to hide.", wide: true },
    ],
  },
  {
    title: "WhatsApp & contact",
    fields: [
      { name: "whatsapp", label: "WhatsApp number", hint: "With country code, digits only — e.g. 919876543210" },
      { name: "phone", label: "Display phone", type: "tel" },
      { name: "email", label: "Email", type: "email" },
      { name: "hours", label: "Opening hours" },
      { name: "address", label: "Street address", wide: true },
      { name: "city", label: "City, state & PIN" },
      { name: "mapUrl", label: "Google Maps link", type: "url" },
    ],
  },
  {
    title: "Social links",
    fields: [
      { name: "instagram", label: "Instagram URL", type: "url" },
      { name: "facebook", label: "Facebook URL", type: "url" },
      { name: "youtube", label: "YouTube URL", type: "url" },
    ],
  },
];

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveSettings, {});
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="max-w-4xl space-y-6"
    >
      {GROUPS.map((g) => (
        <Card key={g.title}>
          <h2 className="mb-5 text-xl font-bold text-ink">{g.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {g.fields.map((f) => (
              <div key={f.name} className={f.wide ? "sm:col-span-2" : undefined}>
                <label htmlFor={f.name} className="label">{f.label}</label>
                <input id={f.name} name={f.name} type={f.type ?? "text"} defaultValue={settings[f.name]} className="field" />
                {f.hint && <p className="mt-1 text-xs text-ink/50">{f.hint}</p>}
              </div>
            ))}
          </div>
          {g.title === "WhatsApp & contact" && (
            <a href={waLink(settings.whatsapp, "Test message from Tumbi admin ✅")} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#128C4B] hover:underline">
              <WhatsAppIcon className="size-4" /> Test the saved WhatsApp number
            </a>
          )}
        </Card>
      ))}

      <div className="sticky bottom-4 flex flex-wrap items-center justify-end gap-4 rounded-full bg-white/90 p-2 pl-6 shadow-soft backdrop-blur">
        {state.error && <p className="mr-auto text-sm font-semibold text-cherry" role="alert">{state.error}</p>}
        {state.ok && (
          <p className="mr-auto flex items-center gap-2 text-sm font-semibold text-[#0f6b3a]">
            <CircleCheck className="size-4" /> {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? <LoaderCircle className="size-5 animate-spin" /> : <Save className="size-5" />}
          {pending ? "Saving…" : "Save details"}
        </button>
      </div>
    </form>
  );
}
