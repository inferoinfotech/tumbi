import { Star } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";

const REVIEWS = [
  { name: "Priya S.", city: "Mumbai", text: "The cherry frock is SO soft. My daughter refused to take it off after her birthday party!", tone: "bg-blush-100", emoji: "👧" },
  { name: "Rahul M.", city: "Pune", text: "Ordering on WhatsApp was super easy — they even helped me pick the right size for my son.", tone: "bg-sky-100", emoji: "👦" },
  { name: "Ananya K.", city: "Bengaluru", text: "Gorgeous festive kurta, the embroidery is beautiful. Packaging felt like a gift!", tone: "bg-butter-100", emoji: "🪔" },
  { name: "Meera J.", city: "Delhi", text: "Organic romper is the softest thing I've touched. Perfect for my newborn's sensitive skin.", tone: "bg-sage-100", emoji: "👶" },
  { name: "Sneha R.", city: "Ahmedabad", text: "The teddy hoodie is beyond cute. Washed it many times — still looks brand new.", tone: "bg-lilac-100", emoji: "🧸" },
  { name: "Karan P.", city: "Surat", text: "Quick replies, quick delivery and lovely quality. Tumbi is now our go-to kids store.", tone: "bg-cherry-50", emoji: "🚀" },
];

function Card({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <figure className={`w-[320px] shrink-0 rounded-[2rem] ${r.tone} p-6 transition-transform duration-300 hover:-rotate-2 hover:scale-[1.03] sm:w-[380px]`}>
      <div className="flex text-butter">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-current stroke-[#c99a2e]" />
        ))}
      </div>
      <blockquote className="mt-3 text-lg leading-snug text-ink/80">“{r.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-white text-xl shadow-card">{r.emoji}</span>
        <span>
          <span className="block font-display font-semibold text-ink">{r.name}</span>
          <span className="text-sm text-ink/55">{r.city}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const rowA = REVIEWS;
  const rowB = [...REVIEWS].reverse();
  return (
    <section className="py-24" aria-labelledby="love-title">
      <SectionHeading eyebrow="from our tumbi family" title={<span id="love-title">Notes from happy parents</span>} />
      <div className="mt-14 space-y-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        {[rowA, rowB].map((row, i) => (
          <div key={i} className="overflow-hidden">
            <div className={`flex w-max gap-6 hover:[animation-play-state:paused] ${i ? "animate-marquee-rev" : "animate-marquee"} [animation-duration:60s]`}>
              {[...row, ...row].map((r, j) => (
                <Card key={`${r.name}-${j}`} r={r} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
