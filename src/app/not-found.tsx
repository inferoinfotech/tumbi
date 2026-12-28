import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Cloud, Star } from "@/components/decor/Doodles";

export default function NotFound() {
  return (
    <main className="paper relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <Cloud className="absolute top-16 left-[10%] w-32 animate-float-slow" />
      <Cloud className="absolute right-[8%] bottom-24 w-40 animate-float" />
      <Star className="absolute top-[30%] right-[20%] size-10 animate-twinkle" />
      <div>
        <Link href="/" aria-label="Tumbi home" className="mx-auto block w-36">
          <Logo className="w-full" />
        </Link>
        <div className="relative mx-auto mt-10 w-48">
          <Mascot />
        </div>
        <p className="mt-6 font-display text-8xl font-bold text-cherry">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Oops! This page went out to play.</h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65">We looked under the bed and behind the toy box — it&apos;s not here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back home</Link>
          <Link href="/products" className="btn-ghost">Shop cuties</Link>
        </div>
      </div>
    </main>
  );
}
