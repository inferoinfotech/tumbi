"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

/** Lets Cloudinary resize and pick the best format (AVIF/WebP) per device. */
const cloudinaryLoader: ImageLoader = ({ src, width, quality }) => {
  const m = CLOUDINARY.exec(src);
  if (!m) return src;
  return `${m[1]}f_auto,q_${quality ?? "auto"},c_limit,w_${width}/${m[2]}`;
};

/** next/image wrapper: Cloudinary images are transformed on their CDN, SVG art and other URLs are served as-is. */
export function ProductImage(props: ImageProps & { src: string }) {
  const { src: raw, alt, ...rest } = props;
  const src = raw || "/brand/04_Tumbi_Mascot.svg";
  if (CLOUDINARY.test(src)) return <Image src={src} alt={alt} loader={cloudinaryLoader} {...rest} />;
  const unoptimized = src.endsWith(".svg") || /^https?:\/\//.test(src);
  return <Image src={src} alt={alt} unoptimized={unoptimized} {...rest} />;
}
