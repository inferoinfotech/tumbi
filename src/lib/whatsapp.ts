import { formatPrice } from "./format";
import type { EnquiryItem } from "./types";

export const waDigits = (n: string) => n.replace(/\D/g, "");

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${waDigits(number)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function enquiryMessage(opts: {
  ref: string;
  name: string;
  city?: string;
  note?: string;
  items: EnquiryItem[];
  siteUrl: string;
}) {
  const lines = opts.items.map(
    (it, i) =>
      `${i + 1}. *${it.name}*\n   Size: ${it.size} | Colour: ${it.color} | Qty: ${it.qty}\n   ${formatPrice(it.price * it.qty)}\n   ${opts.siteUrl}/products/${it.slug}`,
  );
  const total = opts.items.reduce((s, it) => s + it.price * it.qty, 0);
  return [
    `Hi Tumbi! 👋 I'd like to order:`,
    ``,
    ...lines,
    ``,
    `*Estimated total:* ${formatPrice(total)}`,
    `*Enquiry ref:* ${opts.ref}`,
    `*Name:* ${opts.name}`,
    opts.city ? `*City:* ${opts.city}` : null,
    opts.note ? `*Note:* ${opts.note}` : null,
    ``,
    `Please confirm availability & payment details. Thank you! 💕`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
