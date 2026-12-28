import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { findProduct, listProducts, readSettings } from "./db";
import type { Product } from "./types";

export async function getSettings() {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  return readSettings();
}

export async function getProducts() {
  "use cache";
  cacheLife("max");
  cacheTag("products");
  return listProducts();
}

export async function getProductBySlug(slug: string) {
  "use cache";
  cacheLife("max");
  cacheTag("products");
  return findProduct({ slug });
}

export async function getRelatedProducts(product: Product, limit = 4) {
  "use cache";
  cacheLife("max");
  cacheTag("products");
  const all = (await listProducts()).filter((p) => p.id !== product.id);
  const same = all.filter((p) => p.category === product.category);
  const rest = all.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, limit);
}
