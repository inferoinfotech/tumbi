import type { CategorySlug, EnquiryStatus } from "./types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const CURRENCY = "INR";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  bg: string;
  ring: string;
  emoji: string;
};

export const CATEGORIES: Category[] = [
  { slug: "girls", name: "Girls", blurb: "Frocks, skirts & twirly things", bg: "bg-blush-100", ring: "ring-blush", emoji: "🎀" },
  { slug: "boys", name: "Boys", blurb: "Tees, shorts & co-ords", bg: "bg-sky-100", ring: "ring-sky", emoji: "🚀" },
  { slug: "baby", name: "Baby", blurb: "Soft rompers for tiny humans", bg: "bg-butter-100", ring: "ring-butter", emoji: "🍼" },
  { slug: "ethnic", name: "Festive", blurb: "Kurtas & celebration sets", bg: "bg-cherry-50", ring: "ring-cherry-300", emoji: "🪔" },
  { slug: "nightwear", name: "Nightwear", blurb: "Dreamy PJs & sleep sets", bg: "bg-lilac-100", ring: "ring-lilac", emoji: "🌙" },
  { slug: "accessories", name: "Accessories", blurb: "Beanies, caps & cute extras", bg: "bg-sage-100", ring: "ring-sage", emoji: "🧢" },
];

export const categoryName = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

export const SIZE_OPTIONS = [
  "0-6M",
  "6-12M",
  "1-2Y",
  "2-3Y",
  "3-4Y",
  "4-5Y",
  "5-6Y",
  "6-7Y",
  "7-8Y",
  "8-10Y",
  "10-12Y",
  "Free Size",
];

export const ENQUIRY_STATUSES: { value: EnquiryStatus; label: string; tone: string }[] = [
  { value: "new", label: "New", tone: "bg-butter-100 text-[#8a6410]" },
  { value: "contacted", label: "Contacted", tone: "bg-sky-100 text-[#2f5d80]" },
  { value: "confirmed", label: "Confirmed", tone: "bg-lilac-100 text-[#5b3d7a]" },
  { value: "shipped", label: "Shipped", tone: "bg-blush-100 text-cherry" },
  { value: "delivered", label: "Delivered", tone: "bg-sage-100 text-[#3d6b39]" },
  { value: "cancelled", label: "Cancelled", tone: "bg-ink/10 text-ink/60" },
];
