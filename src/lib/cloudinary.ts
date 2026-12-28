import "server-only";
import { createHash } from "node:crypto";

function config() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) throw new Error("Cloudinary is not configured. Set CLOUDINARY_* in .env.local.");
  return { cloud, key, secret, folder: process.env.CLOUDINARY_FOLDER || "tumbi/products" };
}

/** Cloudinary signature: sorted `k=v` pairs joined by `&`, followed by the API secret, SHA-1 hex. */
function sign(params: Record<string, string | number>, secret: string) {
  const payload = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(payload + secret).digest("hex");
}

export async function uploadToCloudinary(file: File): Promise<{ url: string; publicId: string }> {
  const { cloud, key, secret, folder } = config();
  const params = { folder, timestamp: Math.floor(Date.now() / 1000) };
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", key);
  body.append("folder", params.folder);
  body.append("timestamp", String(params.timestamp));
  body.append("signature", sign(params, secret));

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body });
  const json = (await res.json()) as { secure_url?: string; public_id?: string; error?: { message: string } };
  if (!res.ok || !json.secure_url || !json.public_id) {
    throw new Error(json.error?.message ?? `Cloudinary upload failed (${res.status})`);
  }
  return { url: json.secure_url, publicId: json.public_id };
}

/** Extracts the public id from a delivery URL like `.../image/upload/v123/tumbi/products/abc.jpg`. */
export function publicIdFromUrl(url: string) {
  const m = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/(?:[^/]*,[^/]*\/)*(?:v\d+\/)?(.+)\.[a-z0-9]+$/i.exec(url);
  return m?.[1] ?? null;
}

export async function deleteFromCloudinary(publicId: string) {
  const { cloud, key, secret } = config();
  const params = { public_id: publicId, timestamp: Math.floor(Date.now() / 1000) };
  const body = new FormData();
  body.append("public_id", publicId);
  body.append("api_key", key);
  body.append("timestamp", String(params.timestamp));
  body.append("signature", sign(params, secret));
  await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/destroy`, { method: "POST", body });
}
