"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, requireAdmin, startSession } from "../auth";
import { passwordMatches } from "../session";
import {
  findProduct,
  imageInUse,
  insertProduct,
  patchEnquiry,
  patchMessage,
  removeEnquiry,
  removeMessage,
  removeProduct,
  slugTaken,
  toggleProductField,
  updateProduct,
  writeSettings,
} from "../db";
import { deleteFromCloudinary, publicIdFromUrl, uploadToCloudinary } from "../cloudinary";
import { CATEGORIES, ENQUIRY_STATUSES } from "../config";
import { slugify } from "../format";
import type { CategorySlug, EnquiryStatus, Product, ProductColor, Settings } from "../types";

const str = (v: FormDataEntryValue | null, max = 500) => String(v ?? "").trim().slice(0, max);

export type FormState = { ok?: boolean; error?: string; message?: string };

/* ---------- auth ---------- */

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = str(formData.get("password"), 200);
  await new Promise((r) => setTimeout(r, 400));
  if (!(await passwordMatches(password))) {
    return { error: "That password doesn't look right." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- products ---------- */

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();

  const id = str(formData.get("id"), 64);
  const name = str(formData.get("name"), 120);
  const slug = slugify(str(formData.get("slug"), 120) || name);
  const category = str(formData.get("category"), 40) as CategorySlug;
  const price = Number(formData.get("price"));
  const mrpRaw = str(formData.get("mrp"), 20);
  const mrp = mrpRaw ? Number(mrpRaw) : undefined;
  const sizes = formData.getAll("sizes").map((s) => str(s, 20)).filter(Boolean);
  const colors = parseJson<ProductColor[]>(str(formData.get("colors"), 4000), [])
    .filter((c) => c && typeof c.name === "string" && /^#[0-9a-fA-F]{6}$/.test(c.hex))
    .map((c) => ({ name: c.name.slice(0, 30), hex: c.hex }));
  const images = parseJson<string[]>(str(formData.get("images"), 8000), [])
    .filter((u) => typeof u === "string" && (u.startsWith("/") || /^https:\/\//.test(u)))
    .slice(0, 8);
  const details = str(formData.get("details"), 3000)
    .split("\n")
    .map((d) => d.trim())
    .filter(Boolean);

  if (name.length < 2) return { error: "Product name is required." };
  if (!slug) return { error: "Slug is required." };
  if (!CATEGORIES.some((c) => c.slug === category)) return { error: "Pick a category." };
  if (!Number.isFinite(price) || price <= 0) return { error: "Enter a valid price." };
  if (mrp !== undefined && (!Number.isFinite(mrp) || mrp < price))
    return { error: "MRP should be empty or greater than the price." };
  if (sizes.length === 0) return { error: "Select at least one size." };
  if (images.length === 0) return { error: "Add at least one product image." };

  if (await slugTaken(slug, id || undefined)) {
    return { error: `Another product already uses the URL "${slug}".` };
  }

  const now = new Date().toISOString();
  const data: Omit<Product, "id" | "createdAt" | "updatedAt"> = {
    slug,
    name,
    category,
    price: Math.round(price),
    mrp: mrp ? Math.round(mrp) : undefined,
    shortDescription: str(formData.get("shortDescription"), 200),
    description: str(formData.get("description"), 3000),
    details,
    sizes,
    colors: colors.length ? colors : [{ name: "As shown", hex: "#E9BDB9" }],
    images,
    badge: str(formData.get("badge"), 20) || undefined,
    featured: formData.get("featured") === "on",
    bestseller: formData.get("bestseller") === "on",
    inStock: formData.get("inStock") === "on",
  };

  const existing = id ? await findProduct({ id }) : null;
  if (existing) {
    await updateProduct(existing.id, { ...data, updatedAt: now });
  } else {
    await insertProduct({ ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now });
  }

  updateTag("products");
  redirect("/admin/products?saved=1");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await removeProduct(id);
  updateTag("products");
}

export async function toggleProductFlag(id: string, flag: "featured" | "bestseller" | "inStock") {
  await requireAdmin();
  if (!["featured", "bestseller", "inStock"].includes(flag)) return;
  await toggleProductField(id, flag);
  updateTag("products");
}

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export async function uploadImage(formData: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "No file selected." };
  if (!IMAGE_TYPES.includes(file.type)) return { error: "Use JPG, PNG, WEBP, GIF or AVIF images." };
  if (file.size > 5 * 1024 * 1024) return { error: "Images must be under 5 MB." };

  try {
    const { url } = await uploadToCloudinary(file);
    return { url };
  } catch (err) {
    console.error("[uploadImage]", err);
    return { error: "Upload failed — please try again." };
  }
}

export async function removeUploadedImage(url: string) {
  await requireAdmin();
  const folder = process.env.CLOUDINARY_FOLDER || "tumbi/products";
  const publicId = publicIdFromUrl(url);
  if (!publicId?.startsWith(`${folder}/`) || (await imageInUse(url))) return;
  await deleteFromCloudinary(publicId).catch((err) => console.error("[removeUploadedImage]", err));
}

/* ---------- enquiries ---------- */

export async function updateEnquiry(id: string, patch: { status?: EnquiryStatus; adminNote?: string }) {
  await requireAdmin();
  await patchEnquiry(id, {
    status: patch.status && ENQUIRY_STATUSES.some((s) => s.value === patch.status) ? patch.status : undefined,
    adminNote: typeof patch.adminNote === "string" ? patch.adminNote.slice(0, 1000) : undefined,
  });
  refresh();
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  await removeEnquiry(id);
  refresh();
}

/* ---------- messages ---------- */

export async function setMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await patchMessage(id, { read: Boolean(read) });
  refresh();
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await removeMessage(id);
  refresh();
}

/* ---------- settings ---------- */

const SETTINGS_FIELDS: (keyof Settings)[] = [
  "storeName",
  "tagline",
  "whatsapp",
  "phone",
  "email",
  "address",
  "city",
  "hours",
  "mapUrl",
  "instagram",
  "facebook",
  "youtube",
  "announcement",
];

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const next = Object.fromEntries(SETTINGS_FIELDS.map((k) => [k, str(formData.get(k), 300)])) as Settings;
  next.whatsapp = next.whatsapp.replace(/\D/g, "");
  if (next.whatsapp.length < 10) return { error: "WhatsApp number must include country code, e.g. 919876543210." };
  if (!next.storeName) return { error: "Store name is required." };
  for (const k of ["mapUrl", "instagram", "facebook", "youtube"] as const) {
    if (next[k] && !/^https?:\/\//.test(next[k])) return { error: `${k} must be a full URL starting with https://` };
  }
  await writeSettings(next);
  updateTag("settings");
  return { ok: true, message: "Store details saved — the website is updated." };
}
