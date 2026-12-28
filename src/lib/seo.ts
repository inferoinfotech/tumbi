import { CURRENCY, SITE_URL, categoryName } from "./config";
import type { Product, Settings } from "./types";

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export function storeJsonLd(s: Settings) {
  const sameAs = [s.instagram, s.facebook, s.youtube].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${SITE_URL}/#store`,
    name: s.storeName,
    description: `${s.tagline}. Kidswear for babies and kids, ordered easily on WhatsApp.`,
    url: SITE_URL,
    logo: abs("/brand/01_Tumbi_Primary_Horizontal.svg"),
    image: abs("/opengraph-image"),
    telephone: s.phone,
    email: s.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: s.address,
      addressLocality: s.city,
      addressCountry: "IN",
    },
    openingHours: s.hours,
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${s.whatsapp}`,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteJsonLd(s: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: s.storeName,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#store` },
  };
}

export function productJsonLd(p: Product, s: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/products/${p.slug}#product`,
    name: p.name,
    description: p.description || p.shortDescription,
    image: p.images.map(abs),
    sku: p.id,
    category: `Kids Clothing > ${categoryName(p.category)}`,
    brand: { "@type": "Brand", name: s.storeName },
    audience: { "@type": "PeopleAudience", suggestedMaxAge: 12 },
    color: p.colors.map((c) => c.name).join(", "),
    size: p.sizes.join(", "),
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${p.slug}`,
      priceCurrency: CURRENCY,
      price: p.price,
      availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE_URL}/#store` },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function itemListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/products/${p.slug}`,
      name: p.name,
    })),
  };
}
