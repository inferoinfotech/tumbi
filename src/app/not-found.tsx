import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Cloud, Star } from "@/components/decor/Doodles";

export default function NotFound() {
  return (
    <main className="paper relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <Cloud className="absolute top-6 left-[4%] w-20 animate-float-slow opacity-80 sm:top-16 sm:left-[10%] sm:w-32" />
      <Cloud className="absolute right-[4%] bottom-6 w-24 animate-float opacity-80 sm:right-[8%] sm:bottom-24 sm:w-40" />
      <Star className="absolute top-[30%] right-[20%] size-10 animate-twinkle" />
      <div className="relative z-10 py-16">
        <Link href="/" aria-label="Tumbi home" className="mx-auto block w-36">
          <Logo className="w-full" />
        </Link>
        <div className="relative mx-auto mt-8 w-36 sm:mt-10 sm:w-48">
          <Mascot />
        </div>
        <p className="mt-6 font-display text-7xl font-bold text-cherry sm:text-8xl">404</p>
        <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Oops! This page went out to play.</h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65">We looked under the bed and behind the toy box — it&apos;s not here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back home</Link>
          <Link href="/products" className="btn-ghost">Shop cuties</Link>
        </div>
      </div>
    </main>
  );
}
