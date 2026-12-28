import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { ProductExplorer, ProductExplorerFromUrl } from "@/components/shop/ProductExplorer";
import { getProducts } from "@/lib/data";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Shop Kids Clothes — Frocks, Rompers, Tees & Festive Wear",
  description:
    "Browse Tumbi's full kidswear collection: girls' frocks, boys' tees & dungarees, organic baby rompers, festive kurtas, PJs and accessories. Order on WhatsApp.",
  alternates: { canonical: "/products" },
  openGraph: { url: "/products" },
};

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <>
      <JsonLd
        data={[
          itemListJsonLd(products),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="the whole wardrobe"
        title={<>Shop all <span className="squiggle-underline">cuties</span></>}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Shop" },
        ]}
      >
        Soft, playful pieces for ages 0–12. Add your favourites to the bag and send one easy enquiry on WhatsApp.
      </PageHero>
      <div className="pt-6">
        <Suspense fallback={<ProductExplorer products={products} />}>
          <ProductExplorerFromUrl products={products} />
        </Suspense>
      </div>
    </>
  );
}
