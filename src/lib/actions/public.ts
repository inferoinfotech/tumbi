"use server";

import { headers } from "next/headers";
import { enquiryStatuses, findProductsByIds, insertEnquiry, insertMessage, readSettings } from "../db";
import { SITE_URL } from "../config";
import { enquiryMessage, waLink } from "../whatsapp";
import type { EnquiryItem, EnquiryStatus } from "../types";

const hits = new Map<string, number[]>();

async function rateLimit(bucket: string, max: number, windowMs: number) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return false;
  recent.push(now);
  hits.set(key, recent);
  return true;
}

const clean = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);

function makeRef() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (const b of crypto.getRandomValues(new Uint8Array(6))) s += alphabet[b % alphabet.length];
  return `TMB-${s}`;
}

export type EnquiryInput = {
  name: string;
  phone: string;
  city?: string;
  note?: string;
  items: { productId: string; size: string; color: string; qty: number }[];
};

export type EnquiryResult =
  | { ok: true; id: string; ref: string; waUrl: string; total: number; createdAt: string; items: EnquiryItem[] }
  | { ok: false; error: string };

export async function createEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const name = clean(input.name, 80);
  const phone = clean(input.phone, 20);
  const city = clean(input.city, 80);
  const note = clean(input.note, 500);

  if (name.length < 2) return { ok: false, error: "Please tell us your name." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "Please enter a valid phone number." };
  if (!Array.isArray(input.items) || input.items.length === 0) return { ok: false, error: "Your bag is empty." };
  if (!(await rateLimit("enquiry", 8, 10 * 60_000)))
    return { ok: false, error: "Too many enquiries — please try again in a few minutes." };

  const requested = input.items.slice(0, 30);
  const [products, settings] = await Promise.all([
    findProductsByIds(requested.map((r) => String(r.productId))),
    readSettings(),
  ]);
  const items: EnquiryItem[] = [];
  for (const raw of requested) {
    const p = products.find((x) => x.id === raw.productId);
    if (!p) continue;
    const qty = Math.min(20, Math.max(1, Math.floor(Number(raw.qty) || 1)));
    items.push({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      image: p.images[0] ?? "",
      price: p.price,
      size: clean(raw.size, 20) || "—",
      color: clean(raw.color, 30) || "—",
      qty,
    });
  }
  if (items.length === 0) return { ok: false, error: "Those products are no longer available." };

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const now = new Date().toISOString();
  const enquiry = {
    id: crypto.randomUUID(),
    ref: makeRef(),
    name,
    phone,
    city,
    note,
    items,
    total,
    status: "new" as EnquiryStatus,
    adminNote: "",
    createdAt: now,
    updatedAt: now,
  };
  await insertEnquiry(enquiry);

  const text = enquiryMessage({ ref: enquiry.ref, name, city, note, items, siteUrl: SITE_URL });
  return {
    ok: true,
    id: enquiry.id,
    ref: enquiry.ref,
    total,
    createdAt: now,
    items,
    waUrl: waLink(settings.whatsapp, text),
  };
}

export async function getEnquiryStatuses(ids: string[]) {
  if (!Array.isArray(ids)) return [];
  return enquiryStatuses(ids.slice(0, 50).map(String));
}

export type ContactState = { ok?: boolean; error?: string };

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = clean(formData.get("name"), 80);
  const email = clean(formData.get("email"), 120);
  const phone = clean(formData.get("phone"), 20);
  const subject = clean(formData.get("subject"), 120);
  const message = clean(formData.get("message"), 2000);

  if (clean(formData.get("company"))) return { ok: true };
  if (name.length < 2) return { error: "Please tell us your name." };
  if (!/^\S+@\S+\.\S+$/.test(email) && phone.replace(/\D/g, "").length < 10)
    return { error: "Please share a valid email or phone number so we can reply." };
  if (message.length < 5) return { error: "Your message looks a little short." };
  if (!(await rateLimit("contact", 5, 10 * 60_000)))
    return { error: "Too many messages — please try again in a few minutes." };

  await insertMessage({
    id: crypto.randomUUID(),
    name,
    email,
    phone,
    subject,
    message,
    read: false,
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}
