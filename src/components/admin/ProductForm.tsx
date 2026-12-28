"use client";

import Link from "next/link";
import { startTransition, useActionState, useRef, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Link2, LoaderCircle, Plus, Save, Star, Trash2, X } from "lucide-react";
import { ProductImage } from "@/components/site/ProductImage";
import { saveProduct, uploadImage, type FormState } from "@/lib/actions/admin";
import { CATEGORIES, SIZE_OPTIONS } from "@/lib/config";
import { cn, discountPercent, formatPrice, slugify } from "@/lib/format";
import type { Product, ProductColor } from "@/lib/types";
import { Card } from "./ui";

export function ProductForm({ product }: { product?: Product }) {
  const [state, action, saving] = useActionState<FormState, FormData>(saveProduct, {});
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!product);
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [mrp, setMrp] = useState(product?.mrp?.toString() ?? "");
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [colors, setColors] = useState<ProductColor[]>(product?.colors ?? [{ name: "", hex: "#E9BDB9" }]);
  const [urlInput, setUrlInput] = useState("");
  const [uploadErr, setUploadErr] = useState("");
  const [uploading, startUpload] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    setUploadErr("");
    startUpload(async () => {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await uploadImage(fd);
        if (res.url) setImages((prev) => [...prev, res.url!]);
        else setUploadErr(res.error ?? "Upload failed");
      }
      if (fileRef.current) fileRef.current.value = "";
    });
  };

  const move = (i: number, d: -1 | 1) =>
    setImages((prev) => {
      const next = [...prev];
      const j = i + d;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const off = discountPercent(Number(price), Number(mrp) || undefined);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="grid gap-6 xl:grid-cols-[1fr_340px]"
    >
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <input type="hidden" name="colors" value={JSON.stringify(colors.filter((c) => c.name.trim()))} />

      <div className="space-y-6">
        <Card>
          <h2 className="mb-5 text-xl font-bold text-ink">Basics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="label">Product name *</label>
              <input
                id="name"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!slugTouched) setSlug(slugify(e.target.value));
                }}
                className="field"
                placeholder="e.g. Cherry Blossom Frock"
              />
            </div>
            <div>
              <label htmlFor="slug" className="label">URL slug</label>
              <div className="flex items-center rounded-2xl border-2 border-ivory-200 bg-ivory-100 pl-4 text-sm text-ink/50 focus-within:border-cherry-300">
                /products/
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlug(slugify(e.target.value));
                    setSlugTouched(true);
                  }}
                  className="w-full bg-transparent py-3 pr-4 text-ink outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="category" className="label">Category *</label>
              <select id="category" name="category" defaultValue={product?.category ?? ""} required className="field">
                <option value="" disabled>Choose…</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.emoji} {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="price" className="label">Selling price (₹) *</label>
              <input id="price" name="price" type="number" min={1} required value={price} onChange={(e) => setPrice(e.target.value)} className="field" />
            </div>
            <div>
              <label htmlFor="mrp" className="label">MRP (₹) <span className="font-normal text-ink/50">— optional, shows discount</span></label>
              <input id="mrp" name="mrp" type="number" min={1} value={mrp} onChange={(e) => setMrp(e.target.value)} className="field" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="shortDescription" className="label">Short description</label>
              <input id="shortDescription" name="shortDescription" maxLength={200} defaultValue={product?.shortDescription} className="field" placeholder="One cute line shown near the price" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="description" className="label">Full description</label>
              <textarea id="description" name="description" rows={5} defaultValue={product?.description} className="field resize-y" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="details" className="label">Details &amp; care <span className="font-normal text-ink/50">— one per line</span></label>
              <textarea id="details" name="details" rows={4} defaultValue={product?.details.join("\n")} className="field resize-y" placeholder={"100% cotton\nMachine wash cold"} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-ink">Images *</h2>
            <p className="text-sm text-ink/50">First image is the cover. JPG, PNG or WEBP up to 5 MB.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {images.map((src, i) => (
              <div key={src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush-100">
                <ProductImage src={src} alt="" fill sizes="200px" className="object-cover" />
                {i === 0 && (
                  <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-cherry px-2 py-0.5 text-[11px] font-bold text-ivory">
                    <Star className="size-3 fill-current" /> Cover
                  </span>
                )}
                <div className="absolute inset-x-2 bottom-2 flex justify-center gap-1 opacity-0 transition group-hover:opacity-100 max-sm:opacity-100">
                  <button type="button" onClick={() => move(i, -1)} aria-label="Move left" className="grid size-8 place-items-center rounded-full bg-white text-cherry shadow"><ArrowUp className="size-4 -rotate-90" /></button>
                  <button type="button" onClick={() => move(i, 1)} aria-label="Move right" className="grid size-8 place-items-center rounded-full bg-white text-cherry shadow"><ArrowDown className="size-4 -rotate-90" /></button>
                  <button type="button" onClick={() => setImages((p) => p.filter((x) => x !== src))} aria-label="Remove image" className="grid size-8 place-items-center rounded-full bg-white text-cherry shadow"><Trash2 className="size-4" /></button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onFiles(e.dataTransfer.files);
              }}
              className="flex aspect-[4/5] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cherry/25 bg-ivory-100 text-cherry transition hover:border-cherry hover:bg-blush-100"
            >
              {uploading ? <LoaderCircle className="size-8 animate-spin" /> : <ImagePlus className="size-8" />}
              <span className="text-sm font-semibold">{uploading ? "Uploading…" : "Upload / drop"}</span>
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" multiple hidden onChange={(e) => onFiles(e.target.files)} />
          <div className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Link2 className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
              <input value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="…or paste an image URL (https://…)" className="field pl-11" />
            </div>
            <button
              type="button"
              onClick={() => {
                const u = urlInput.trim();
                if (/^https:\/\/|^\//.test(u)) {
                  setImages((p) => [...p, u]);
                  setUrlInput("");
                }
              }}
              className="btn-ghost px-5"
            >
              Add
            </button>
          </div>
          {uploadErr && <p className="mt-2 text-sm font-semibold text-cherry">{uploadErr}</p>}
        </Card>

        <Card>
          <h2 className="mb-5 text-xl font-bold text-ink">Sizes &amp; colours</h2>
          <p className="label">Available sizes *</p>
          <div className="flex flex-wrap gap-2">
            {SIZE_OPTIONS.map((s) => (
              <label key={s} className="cursor-pointer">
                <input type="checkbox" name="sizes" value={s} defaultChecked={product?.sizes.includes(s)} className="peer sr-only" />
                <span className="block rounded-2xl border-2 border-ivory-200 bg-white px-4 py-2 font-display font-semibold text-ink/70 transition peer-checked:border-cherry peer-checked:bg-cherry peer-checked:text-ivory peer-focus-visible:ring-4 peer-focus-visible:ring-blush-200">
                  {s}
                </span>
              </label>
            ))}
          </div>

          <p className="label mt-6">Colours</p>
          <div className="space-y-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="color"
                  value={c.hex}
                  onChange={(e) => setColors((p) => p.map((x, j) => (j === i ? { ...x, hex: e.target.value } : x)))}
                  className="size-12 shrink-0 cursor-pointer rounded-2xl border-2 border-ivory-200 bg-white p-1"
                  aria-label="Colour swatch"
                />
                <input
                  value={c.name}
                  onChange={(e) => setColors((p) => p.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                  placeholder="Colour name, e.g. Blush"
                  className="field"
                />
                <button type="button" onClick={() => setColors((p) => p.filter((_, j) => j !== i))} aria-label="Remove colour" className="grid size-11 shrink-0 place-items-center rounded-full text-ink/40 hover:bg-cherry-50 hover:text-cherry">
                  <X className="size-4" />
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setColors((p) => [...p, { name: "", hex: "#F4C95D" }])} className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-cherry hover:underline">
            <Plus className="size-4" /> Add colour
          </button>
        </Card>
      </div>

      <div className="space-y-6 xl:sticky xl:top-8 xl:self-start">
        <Card>
          <h2 className="mb-4 text-xl font-bold text-ink">Visibility</h2>
          {[
            { name: "inStock", label: "In stock", hint: "Customers can enquire", def: product?.inStock ?? true },
            { name: "featured", label: "Featured", hint: "Shown on the home page", def: product?.featured ?? false },
            { name: "bestseller", label: "Bestseller", hint: "Appears in the Bestsellers tab", def: product?.bestseller ?? false },
          ].map((f) => (
            <label key={f.name} className="flex cursor-pointer items-center justify-between gap-3 border-b border-ivory-200 py-3 last:border-0">
              <span>
                <span className="block font-semibold">{f.label}</span>
                <span className="text-sm text-ink/50">{f.hint}</span>
              </span>
              <input type="checkbox" name={f.name} defaultChecked={f.def} className="size-5 accent-cherry" />
            </label>
          ))}
          <div className="mt-4">
            <label htmlFor="badge" className="label">Badge text</label>
            <input id="badge" name="badge" maxLength={20} defaultValue={product?.badge} className="field" placeholder="New, Bestseller, Festive…" />
          </div>
        </Card>

        <Card className="bg-blush-100">
          <p className="mb-3 text-xs font-bold tracking-wider text-cherry uppercase">Live preview</p>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-white">
            {images[0] ? (
              <ProductImage src={images[0]} alt="" fill sizes="300px" className="object-cover" />
            ) : (
              <span className="grid h-full place-items-center text-sm text-ink/40">Add an image</span>
            )}
            {off > 0 && (
              <span className="absolute top-3 right-3 grid size-12 rotate-12 place-items-center rounded-full bg-butter text-center font-display text-[11px] leading-none font-bold text-cherry-700">
                {off}%<br />OFF
              </span>
            )}
          </div>
          <p className="mt-3 font-display text-lg font-semibold">{name || "Product name"}</p>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-cherry">{price ? formatPrice(Number(price)) : "₹—"}</span>
            {off > 0 && <span className="text-sm text-ink/40 line-through">{formatPrice(Number(mrp))}</span>}
          </p>
        </Card>

        {state.error && (
          <p className="rounded-2xl bg-cherry-50 px-4 py-3 text-sm font-semibold text-cherry" role="alert">{state.error}</p>
        )}
        <div className="flex gap-3">
          <Link href="/admin/products" className="btn-ghost flex-1">Cancel</Link>
          <button type="submit" disabled={saving || uploading} className={cn("btn-primary flex-[2]")}>
            {saving ? <LoaderCircle className="size-5 animate-spin" /> : <Save className="size-5" />}
            {saving ? "Saving…" : product ? "Save changes" : "Create product"}
          </button>
        </div>
      </div>
    </form>
  );
}
