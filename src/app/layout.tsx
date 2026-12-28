import type { Metadata, Viewport } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tumbi — Luxury + Playful Kidswear | Order on WhatsApp",
    template: "%s | Tumbi Kidswear",
  },
  description:
    "Tumbi is a luxury + playful kidswear label. Shop soft, handpicked frocks, rompers, tees, festive kurtas and nightwear for babies & kids — order easily on WhatsApp.",
  keywords: [
    "kids clothes",
    "kidswear India",
    "baby clothes",
    "girls frocks",
    "boys t-shirts",
    "kids ethnic wear",
    "organic baby rompers",
    "kids nightwear",
    "Tumbi",
  ],
  applicationName: "Tumbi",
  authors: [{ name: "Tumbi" }],
  creator: "Tumbi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Tumbi Kidswear",
    locale: "en_IN",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#812D40",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
