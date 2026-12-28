import { Mascot } from "@/components/brand/Mascot";
import { Heart, Rainbow, Star } from "@/components/decor/Doodles";
import { Marquee } from "@/components/decor/Marquee";
import { Categories } from "@/components/home/Categories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PromoTiles } from "@/components/home/PromoTiles";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyTumbi } from "@/components/home/WhyTumbi";
import { WhatsAppIcon } from "@/components/icons/Social";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getProducts, getSettings } from "@/lib/data";
import { storeJsonLd, websiteJsonLd } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const featured = products.filter((p) => p.featured);
  const picks = [featured[0] ?? products[0], featured[1] ?? products[1]].filter(Boolean);

  return (
    <>
      <JsonLd data={[storeJsonLd(settings), websiteJsonLd(settings)]} />
      <Hero picks={picks} />

      <div className="relative -my-6 rotate-[-2deg] sm:-my-10">
        <Marquee items={["Super soft cotton", "Handpicked styles", "Order on WhatsApp", "Gift-ready packing", "Ages 0–12"]} />
        <Marquee
          tone="blush"
          reverse
          className="absolute inset-x-0 top-0 -z-10 rotate-[4deg]"
          items={["Twirl-ready frocks", "Cosy hoodies", "Festive kurtas", "Dreamy PJs", "Organic rompers"]}
        />
      </div>

      <Categories products={products} />
      <PromoTiles products={products} />

      <section className="container-x py-24" aria-labelledby="featured-title">
        <SectionHeading eyebrow="fresh from the wardrobe" title={<span id="featured-title">Little looks, big smiles</span>}>
          Hover to peek, tap <strong className="text-cherry">+</strong> to add to your bag, then order everything at once on WhatsApp.
        </SectionHeading>
        <div className="mt-12">
          <FeaturedProducts products={products} />
        </div>
      </section>

      <HowItWorks />
      <WhyTumbi />
      <Testimonials />
      <Stats />

      <section className="container-x pt-24" aria-labelledby="club-title">
        <Reveal variant="tilt" className="relative overflow-hidden rounded-[3rem] bg-blush px-6 py-14 sm:px-14 sm:py-20">
          <Rainbow className="absolute -top-6 -left-10 w-56 opacity-70" />
          <Star className="absolute top-10 right-[40%] size-8 animate-twinkle" color="#812D40" />
          <Heart className="absolute bottom-10 left-[45%] size-10 animate-float" color="#F5EDDF" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-hand text-3xl text-cherry-600">join the tumbi club</p>
              <h2 id="club-title" className="mt-1 text-4xl leading-[1.02] font-bold text-cherry sm:text-6xl">
                First dibs on new drops &amp; secret sales.
              </h2>
              <p className="mt-4 max-w-lg text-lg text-cherry-700/80">
                Say “Club” on WhatsApp and we&apos;ll add you to our broadcast list. No spam — just cute stuff, once a week.
              </p>
              <a
                href={waLink(settings.whatsapp, "Hi Tumbi! Please add me to the Tumbi Club 💕")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-8 px-8 py-4 text-lg"
              >
                <WhatsAppIcon className="size-6" /> Join on WhatsApp
              </a>
            </div>
            <div className="relative mx-auto w-56 sm:w-72">
              <div className="absolute inset-0 animate-blob bg-ivory/70" />
              <Mascot className="relative w-full" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
