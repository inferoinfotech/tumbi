import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronRight, Gift, RefreshCw, Star, Truck } from "lucide-react";
import { Heart, Star as StarDoodle } from "@/components/decor/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/site/Accordion";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { categoryName } from "@/lib/config";
import { getProductBySlug, getProducts, getRelatedProducts, getSettings } from "@/lib/data";
import { discountPercent, formatPrice } from "@/lib/format";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Product not found" };
  const title = `${p.name} — ${categoryName(p.category)} Kidswear`;
  const description = `${p.shortDescription} ${formatPrice(p.price)}. Sizes ${p.sizes.join(", ")}. Order on WhatsApp from Tumbi.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { type: "website", title, description, url: `/products/${p.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function ProductPage(props: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={props.params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!product) notFound();
  const related = await getRelatedProducts(product);
  const off = discountPercent(product.price, product.mrp);

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product, settings),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
            { name: categoryName(product.category), path: `/products?category=${product.category}` },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />

      <div className="container-x pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm font-semibold text-ink/55">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Shop" },
              { href: `/products?category=${product.category}`, label: categoryName(product.category) },
            ].map((c) => (
              <li key={c.href} className="flex items-center gap-1">
                <Link href={c.href} className="hover:text-cherry">{c.label}</Link>
                <ChevronRight className="size-3.5" />
              </li>
            ))}
            <li aria-current="page" className="text-cherry">{product.name}</li>
          </ol>
        </nav>
      </div>

      <section className="container-x relative mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <StarDoodle className="absolute -top-2 right-6 size-8 animate-twinkle" color="#F4C95D" />
        <div className="page-in">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div className="relative">
          <Heart className="absolute top-0 right-0 size-10 animate-wiggle opacity-60" />
          <div className="rise flex flex-wrap items-center gap-2">
            <span className="chip">{categoryName(product.category)}</span>
            {product.badge && <span className="chip bg-butter-100 text-[#8a6410]">{product.badge}</span>}
            {!product.inStock && <span className="chip bg-ink/10 text-ink/60">Sold out</span>}
          </div>
          <h1 className="rise mt-4 text-4xl leading-[1.05] font-bold text-ink sm:text-5xl" style={{ animationDelay: "80ms" }}>
            {product.name}
          </h1>
          <div className="rise mt-3 flex items-center gap-2 text-sm text-ink/60" style={{ animationDelay: "140ms" }}>
            <span className="flex text-butter">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current stroke-[#c99a2e]" />
              ))}
            </span>
            Loved by Tumbi parents
          </div>
          <div className="rise mt-5 flex items-baseline gap-3" style={{ animationDelay: "200ms" }}>
            <span className="font-display text-4xl font-bold text-cherry">{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="text-lg text-ink/40 line-through">{formatPrice(product.mrp!)}</span>
                <span className="rounded-full bg-butter px-3 py-1 font-display text-sm font-bold text-cherry-700">Save {off}%</span>
              </>
            )}
          </div>
          <p className="rise mt-1 text-xs text-ink/50" style={{ animationDelay: "220ms" }}>Inclusive of all taxes · Final price confirmed on WhatsApp</p>
          <p className="rise mt-5 text-lg text-ink/75" style={{ animationDelay: "260ms" }}>{product.shortDescription}</p>

          <div className="rise mt-8" style={{ animationDelay: "320ms" }}>
            <ProductPurchase product={product} />
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-ink/70 sm:text-sm">
            {[
              { Icon: Truck, t: "Pan-India delivery" },
              { Icon: RefreshCw, t: "Easy size exchange" },
              { Icon: Gift, t: "Gift-ready box" },
            ].map(({ Icon, t }) => (
              <li key={t} className="flex flex-col items-center gap-2 rounded-3xl bg-ivory p-4">
                <Icon className="size-6 text-cherry" />
                {t}
              </li>
            ))}
          </ul>

          <Accordion
            className="mt-8"
            items={[
              { title: "Description", content: <p>{product.description}</p> },
              {
                title: "Details & care",
                content: (
                  <ul className="list-inside list-disc space-y-1 marker:text-cherry">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Ordering, payment & delivery",
                content: (
                  <p>
                    Send us an enquiry on WhatsApp and our team will confirm availability, share payment options (UPI,
                    bank transfer or payment link) and dispatch within 48 hours. Tracking details are shared right in
                    your chat. Questions? Message {settings.phone}.
                  </p>
                ),
              },
            ]}
          />
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x pt-28" aria-labelledby="related-title">
          <SectionHeading eyebrow="complete the look" title={<span id="related-title">You might also love</span>} />
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.08}>
                <ProductCard product={p} index={i + 1} />
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-x mt-12 grid animate-pulse gap-10 lg:grid-cols-2">
      <div className="aspect-[4/5] rounded-[2.5rem] bg-blush-100" />
      <div className="space-y-4">
        <div className="h-6 w-24 rounded-full bg-blush-100" />
        <div className="h-12 w-3/4 rounded-2xl bg-blush-100" />
        <div className="h-10 w-1/3 rounded-2xl bg-blush-100" />
        <div className="h-24 rounded-2xl bg-ivory" />
      </div>
    </div>
  );
}
