import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Heart, Star } from "@/components/decor/Doodles";
import { Wave } from "@/components/decor/Wave";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/icons/Social";
import { CATEGORIES } from "@/lib/config";
import type { Settings } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";

const YEAR = new Date().getFullYear();

export function Footer({ settings }: { settings: Settings }) {
  const socials = [
    { href: settings.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: settings.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative mt-24 text-ivory">
      <Wave color="#812D40" />
      <div className="relative overflow-hidden bg-cherry pt-10 pb-8">
        <Star className="absolute top-10 left-[8%] size-8 animate-twinkle" />
        <Heart className="absolute top-24 right-[12%] size-10 animate-float" color="#E9BDB9" />
        <Star className="absolute right-[30%] bottom-40 size-5 animate-twinkle [animation-delay:1s]" color="#E9BDB9" />

        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-cherry-600/60 p-8 ring-2 ring-ivory/10 md:flex-row md:items-center md:p-10">
            <div>
              <p className="font-hand text-2xl text-blush">psst… need help choosing?</p>
              <h2 className="mt-1 max-w-xl text-3xl font-bold sm:text-4xl">
                Chat with a real human — we reply super fast on WhatsApp!
              </h2>
            </div>
            <a
              href={waLink(settings.whatsapp, "Hi Tumbi! I need help choosing an outfit 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp shrink-0 px-8 py-4 text-lg"
            >
              <WhatsAppIcon className="size-6" /> Say hello
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <Logo variant="reverse" className="h-14 w-auto" />
              <p className="mt-4 max-w-xs text-ivory/75">
                {settings.tagline}. Soft fabrics, happy colours and little details made for big adventures.
              </p>
              {socials.length > 0 && (
                <div className="mt-5 flex gap-2">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full bg-ivory/10 transition hover:-translate-y-1 hover:rotate-6 hover:bg-blush hover:text-cherry"
                    >
                      <Icon className="size-5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-blush">Shop</h3>
              <ul className="mt-3 space-y-0.5">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/products?category=${c.slug}`} className="inline-block py-1.5 text-ivory/80 transition hover:pl-1 hover:text-white">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-blush">Tumbi</h3>
              <ul className="mt-3 space-y-0.5">
                {[
                  ["/about", "Our story"],
                  ["/products", "All products"],
                  ["/my-orders", "My orders"],
                  ["/contact", "Contact us"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-1.5 text-ivory/80 transition hover:pl-1 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-lg font-semibold text-blush">Say hi</h3>
              <ul className="mt-4 space-y-3 text-ivory/80">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-blush" />
                  <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-white">{settings.phone}</a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-blush" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-blush" />
                  <span>
                    {settings.address}
                    <br />
                    {settings.city}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-blush" />
                  <span>{settings.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="relative mt-16">
          <p
            aria-hidden
            className="pointer-events-none text-center font-display text-[24vw] leading-[0.75] font-bold tracking-tighter text-cherry-600 select-none"
          >
            tumbi
          </p>
          <div className="absolute right-[6%] bottom-0 w-28 translate-y-6 sm:w-40">
            <Mascot body="#F5EDDF" face="#812D40" />
          </div>
        </div>

        <div className="container-x relative mt-6 flex flex-col items-center justify-between gap-2 border-t border-ivory/15 pt-6 text-sm text-ivory/60 sm:flex-row">
          <p>© {YEAR} {settings.storeName}. Made with love for little ones.</p>
          <p>Orders, payments &amp; delivery are handled personally on WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
