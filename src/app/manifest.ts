import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tumbi Kidswear",
    short_name: "Tumbi",
    description: "Cute, comfy kidswear for little ones — browse and order easily on WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8EF",
    theme_color: "#812D40",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
