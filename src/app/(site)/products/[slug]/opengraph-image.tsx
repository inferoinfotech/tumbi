import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { categoryName } from "@/lib/config";
import { getProductBySlug, getProducts } from "@/lib/data";
import { discountPercent, formatPrice } from "@/lib/format";

export const alt = "Tumbi Kidswear product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

const MIME: Record<string, string> = { svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg" };

async function imageSrc(src: string | undefined) {
  const fallback = "/brand/04_Tumbi_Mascot.svg";
  const path = src ?? fallback;
  if (/^https:\/\//.test(path)) {
    // Satori can't decode WebP/AVIF, so ask Cloudinary for a JPG.
    return path.replace(
      /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/,
      "$1f_jpg,q_auto,c_fill,w_800,h_1000/",
    );
  }
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  const mime = MIME[ext];
  const file = join(process.cwd(), "public", mime ? path : fallback);
  try {
    const data = await readFile(file, "base64");
    return `data:${mime ?? MIME.svg};base64,${data}`;
  } catch {
    const data = await readFile(join(process.cwd(), "public", fallback), "base64");
    return `data:${MIME.svg};base64,${data}`;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const src = await imageSrc(product?.images[0]);
  const off = product ? discountPercent(product.price, product.mrp) : 0;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFF8EF" }}>
        <div style={{ display: "flex", width: 520, height: "100%", background: "#F6D9D6", alignItems: "center", justifyContent: "center" }}>
          <img src={src} width={420} height={525} alt="" style={{ objectFit: "cover", borderRadius: 36 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 70px" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#812D40", letterSpacing: 4, textTransform: "uppercase" }}>
            {`Tumbi · ${product ? categoryName(product.category) : "Kidswear"}`}
          </div>
          <div style={{ fontSize: 72, fontWeight: 800, color: "#3A1720", lineHeight: 1.05, marginTop: 18 }}>{product?.name ?? "Kidswear"}</div>
          {product && (
            <div style={{ display: "flex", alignItems: "baseline", marginTop: 30 }}>
              <div style={{ fontSize: 64, fontWeight: 800, color: "#812D40" }}>{formatPrice(product.price)}</div>
              {off > 0 && <div style={{ fontSize: 36, color: "rgba(58,23,32,0.5)", textDecoration: "line-through", marginLeft: 20 }}>{formatPrice(product.mrp!)}</div>}
              {off > 0 && (
                <div style={{ fontSize: 28, fontWeight: 800, color: "#5c1f2e", background: "#F4C95D", padding: "8px 18px", borderRadius: 9999, marginLeft: 20 }}>
                  {`${off}% OFF`}
                </div>
              )}
            </div>
          )}
          <div style={{ display: "flex", marginTop: 40, background: "#25D366", color: "white", fontSize: 28, fontWeight: 700, padding: "14px 30px", borderRadius: 9999, alignSelf: "flex-start" }}>
            Enquire on WhatsApp
          </div>
        </div>
      </div>
    ),
    size,
  );
}
