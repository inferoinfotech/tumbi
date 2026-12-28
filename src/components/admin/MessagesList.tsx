"use client";

import { useTransition } from "react";
import { Mail, MailOpen, Phone, Trash2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Social";
import { deleteMessage, setMessageRead } from "@/lib/actions/admin";
import { cn, formatDateTime } from "@/lib/format";
import type { ContactMessage } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { Empty } from "./ui";

export function MessagesList({ messages }: { messages: ContactMessage[] }) {
  const [pending, start] = useTransition();
  if (messages.length === 0) return <Empty title="Inbox zero 🎉" text="Messages from the contact page will appear here." />;

  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {messages.map((m) => {
        const digits = m.phone.replace(/\D/g, "");
        return (
          <li key={m.id} className={cn("flex flex-col rounded-[1.75rem] bg-white p-5 shadow-card", !m.read && "ring-2 ring-cherry/30")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 font-display text-lg font-semibold">
                  {!m.read && <span className="size-2.5 rounded-full bg-cherry" />}
                  {m.name}
                </p>
                <p className="text-sm text-ink/50">{formatDateTime(m.createdAt)}{m.subject && ` · ${m.subject}`}</p>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => start(() => setMessageRead(m.id, !m.read))}
                  aria-label={m.read ? "Mark as unread" : "Mark as read"}
                  title={m.read ? "Mark as unread" : "Mark as read"}
                  className="grid size-9 place-items-center rounded-full text-ink/50 hover:bg-ivory hover:text-cherry"
                >
                  {m.read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => confirm("Delete this message?") && start(() => deleteMessage(m.id))}
                  aria-label="Delete message"
                  className="grid size-9 place-items-center rounded-full text-ink/50 hover:bg-cherry-50 hover:text-cherry"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
            <p className="mt-3 flex-1 whitespace-pre-line text-ink/75">{m.message}</p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-ivory-200 pt-4 text-sm">
              {m.email && (
                <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || "Your message to Tumbi"}`)}`} className="flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 font-semibold text-[#2f5d80]">
                  <Mail className="size-4" /> {m.email}
                </a>
              )}
              {digits && (
                <>
                  <a href={`tel:${m.phone}`} className="flex items-center gap-1.5 rounded-full bg-blush-100 px-3 py-1.5 font-semibold text-cherry">
                    <Phone className="size-4" /> {m.phone}
                  </a>
                  <a href={waLink(digits.length === 10 ? `91${digits}` : digits, `Hi ${m.name.split(" ")[0]}! Thanks for reaching out to Tumbi 💕`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#dcf8e6] px-3 py-1.5 font-semibold text-[#128C4B]">
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
