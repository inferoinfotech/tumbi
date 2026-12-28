import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Feather, Heart as HeartIcon, Palette, Sprout } from "lucide-react";
import { Timeline } from "@/components/about/Timeline";
import { Mascot } from "@/components/brand/Mascot";
import { FatStar, Heart, Rainbow, SmileCloud, Star } from "@/components/decor/Doodles";
import { Marquee } from "@/components/decor/Marquee";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Tumbi — Our Story",
  description:
    "Meet Tumbi: a luxury + playful kidswear label making super-soft, happy clothes for babies and kids. Learn about our story, values and the mascot behind it all.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const VALUES = [
  { Icon: Feather, title: "Softness first", text: "Every fabric passes the cheek test before it makes the cut.", tone: "bg-blush-100" },
  { Icon: Palette, title: "Joyful design", text: "Happy colours, tiny details and prints that spark stories.", tone: "bg-butter-100" },
  { Icon: Sprout, title: "Kind choices", text: "Cotton-first, AZO-free dyes and minimal plastic packaging.", tone: "bg-sage-100" },
  { Icon: HeartIcon, title: "Human service", text: "Real people on WhatsApp who love helping you choose.", tone: "bg-sky-100" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="hello, nice to meet you!"
        title={<>We&apos;re <span className="squiggle-underline">Tumbi</span></>}
        tone="bg-butter-100"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
      >
        A luxury + playful kidswear label, made for the giggles, the puddle-jumps and the bedtime cuddles.
      </PageHero>

      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="font-hand text-3xl text-cherry-400">our little story</p>
          <h2 className="mt-1 text-4xl leading-[1.05] font-bold text-cherry sm:text-5xl">Clothes that feel like a hug.</h2>
          <div className="mt-6 space-y-4 text-lg text-ink/70">
            <p>
              Tumbi started at a kitchen table with a simple wish — kidswear that&apos;s as soft as a cuddle, as fun as
              a playground and still beautiful enough for the family album.
            </p>
            <p>
              Our name comes from the round, happy tummy of our mascot: a little cherry-coloured buddy who&apos;s
              always ready for an adventure (and a snack). Everything we make carries that same spirit — cosy,
              cheerful and made with love.
            </p>
            <p>
              We keep things personal: no faceless checkout, just friendly chats on WhatsApp where we help you pick
              the perfect size, wrap gifts and send you tracking — like shopping with a friend.
            </p>
          </div>
          <Link href="/products" className="btn-primary group mt-8 px-8 py-4 text-lg">
            Explore the collection <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal variant="pop" className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 animate-blob bg-blush" />
          <div className="absolute inset-[12%] animate-blob bg-ivory [animation-delay:-5s]" />
          <Mascot className="absolute inset-[18%] w-[64%]" />
          <span className="absolute top-[6%] left-[2%] -rotate-12 rounded-2xl bg-cherry px-4 py-2 font-display font-semibold text-ivory shadow-pop-sm">
            Made in India 🇮🇳
          </span>
          <span className="absolute right-0 bottom-[10%] rotate-6 rounded-2xl bg-butter px-4 py-2 font-display font-semibold text-cherry-700 shadow-[0_4px_0_0_#c99a2e]">
            100% cuddle-tested
          </span>
          <SmileCloud className="absolute -bottom-2 left-[6%] w-28 animate-float" />
          <FatStar className="absolute top-[2%] right-[10%] w-14 animate-wiggle" />
        </Reveal>
      </section>

      <Marquee tone="butter" items={["Soft", "Playful", "Kind", "Handpicked", "Cuddle-tested", "Made with love"]} className="-rotate-1" />

      <section className="container-x py-24" aria-labelledby="values-title">
        <SectionHeading eyebrow="what we believe" title={<span id="values-title">The Tumbi promise</span>} />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ Icon, title, text, tone }, i) => (
            <StaggerItem key={title} variant="pop">
              <div className={`group h-full rounded-[2rem] ${tone} p-7 transition duration-500 hover:-translate-y-2 ${i % 2 ? "hover:rotate-2" : "hover:-rotate-2"}`}>
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-cherry shadow-card transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-ink">{title}</h3>
                <p className="mt-2 text-ink/65">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-ivory py-24" aria-labelledby="journey-title">
        <div className="container-x">
          <SectionHeading eyebrow="how we got here" title={<span id="journey-title">Our journey so far</span>} />
          <Timeline />
        </div>
      </section>

      <section className="container-x pt-24">
        <Reveal variant="tilt" className="relative overflow-hidden rounded-[3rem] bg-cherry px-6 py-16 text-center text-ivory sm:px-16">
          <Rainbow className="absolute -top-4 -right-8 w-52 opacity-40" />
          <Star className="absolute top-12 left-[12%] size-8 animate-twinkle" />
          <Heart className="absolute bottom-10 left-[30%] size-8 animate-float" color="#E9BDB9" />
          <div className="mx-auto w-28">
            <Mascot body="#F5EDDF" face="#812D40" />
          </div>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl leading-[1.05] font-bold sm:text-5xl">Ready to dress your little adventurer?</h2>
          <p className="mx-auto mt-3 max-w-lg text-ivory/75">Browse the collection and send us your faves — we&apos;ll take it from there.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn bg-ivory px-8 py-4 text-lg text-cherry shadow-[0_6px_0_0_#E9BDB9] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none">
              Shop now
            </Link>
            <Link href="/contact" className="btn border-2 border-ivory/40 px-8 py-4 text-lg text-ivory hover:bg-ivory/10">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
