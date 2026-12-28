import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Cloud, Heart, Star } from "@/components/decor/Doodles";
import { WhatsAppIcon } from "@/components/icons/Social";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/site/Accordion";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getSettings } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us — Chat on WhatsApp",
  description:
    "Questions about sizes, orders or gifting? Contact Tumbi on WhatsApp, phone or email. We love helping parents pick the perfect outfit.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

const FAQS = [
  { q: "How do I place an order?", a: "Add products to your bag (or tap “Enquire on WhatsApp” on any product). We receive your list on WhatsApp, confirm stock and size, then share payment details. Simple!" },
  { q: "Which payment methods do you accept?", a: "We accept UPI, bank transfer and secure payment links — all shared in your WhatsApp chat. There is no online payment on this website." },
  { q: "How long does delivery take?", a: "Most orders dispatch within 48 hours and arrive in 3–7 working days across India. We share tracking on WhatsApp as soon as it ships." },
  { q: "What if the size doesn't fit?", a: "No worries — message us within 7 days of delivery for an easy size exchange on unworn items with tags." },
  { q: "Do you do gift wrapping or bulk orders?", a: "Yes! Every order comes in a gift-ready box. For return gifts or bulk orders, choose “Bulk / gifting order” in the form or ping us on WhatsApp." },
];

export default async function ContactPage() {
  const s = await getSettings();
  const cards = [
    { Icon: WhatsAppIcon, title: "WhatsApp", value: "Fastest replies", href: waLink(s.whatsapp, "Hi Tumbi! 👋"), tone: "bg-[#dcf8e6] text-[#128C4B]", external: true },
    { Icon: Phone, title: "Call us", value: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}`, tone: "bg-blush-100 text-cherry" },
    { Icon: Mail, title: "Email", value: s.email, href: `mailto:${s.email}`, tone: "bg-sky-100 text-[#2f5d80]" },
    { Icon: MapPin, title: "Visit", value: s.city.split(",")[0], href: s.mapUrl || undefined, tone: "bg-butter-100 text-[#8a6410]", external: true },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHero
        eyebrow="we'd love to hear from you"
        title={<>Say <span className="squiggle-underline">hello!</span></>}
        tone="bg-sky-100"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
      >
        Size doubts, gifting ideas or just want to say hi? Pick your favourite way to reach us.
      </PageHero>

      <section className="container-x -mt-2">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, title, value, href, tone, external }) => (
            <StaggerItem key={title} variant="pop">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center gap-4 rounded-[2rem] bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:-rotate-1"
              >
                <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${tone} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                  <Icon className="size-7" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-semibold text-ink">{title}</span>
                  <span className="block truncate text-sm text-ink/60">{value}</span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1.1fr_1fr]">
        <Reveal variant="left" className="relative rounded-[2.5rem] bg-white p-6 shadow-card sm:p-10">
          <Star className="absolute -top-4 -right-4 size-12 animate-twinkle" />
          <h2 className="text-3xl font-bold text-cherry">Send us a message</h2>
          <p className="mt-1 mb-6 text-ink/60">We reply within a few hours on working days.</p>
          <ContactForm />
        </Reveal>

        <Reveal variant="right" className="flex flex-col gap-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-cherry p-8 text-ivory">
            <Cloud className="absolute -top-2 right-6 w-24 animate-float opacity-20" />
            <Heart className="absolute right-10 bottom-8 size-10 animate-wiggle" color="#E9BDB9" />
            <h3 className="text-2xl font-bold">Visit our studio</h3>
            <ul className="mt-5 space-y-4 text-ivory/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-blush" />
                <span>{s.address}<br />{s.city}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-blush" />
                <span>{s.hours}</span>
              </li>
            </ul>
            {s.mapUrl && (
              <a href={s.mapUrl} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-ivory text-cherry hover:-translate-y-0.5">
                Open in Google Maps
              </a>
            )}
          </div>
          <div className="rounded-[2.5rem] bg-[#dcf8e6] p-8">
            <h3 className="text-2xl font-bold text-[#0f6b3a]">In a hurry?</h3>
            <p className="mt-1 text-[#0f6b3a]/80">WhatsApp is the quickest way to reach a real human on our team.</p>
            <a href={waLink(s.whatsapp, "Hi Tumbi! 👋")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-5">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      <section className="container-x max-w-3xl" aria-labelledby="faq-title">
        <SectionHeading eyebrow="quick answers" title={<span id="faq-title">Frequently asked questions</span>} />
        <Accordion className="mt-10" items={FAQS.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} />
      </section>
    </>
  );
}
