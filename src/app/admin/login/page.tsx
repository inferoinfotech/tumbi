import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Cloud, Heart, Star } from "@/components/decor/Doodles";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="paper relative grid min-h-screen place-items-center overflow-hidden p-6">
      <Cloud className="absolute top-16 left-[8%] w-36 animate-float-slow" />
      <Star className="absolute top-[20%] right-[14%] size-10 animate-twinkle" color="#812D40" />
      <Heart className="absolute bottom-[18%] left-[16%] size-12 animate-wiggle" />
      <div className="relative w-full max-w-md">
        <div className="absolute -top-24 left-1/2 w-32 -translate-x-1/2">
          <Mascot />
        </div>
        <div className="pop-in rounded-[2.5rem] bg-white p-8 pt-12 shadow-soft sm:p-10 sm:pt-14">
          <Logo className="mx-auto h-12 w-auto" />
          <h1 className="mt-6 text-center text-3xl font-bold text-cherry">Welcome back!</h1>
          <p className="mt-1 text-center text-ink/60">Sign in to manage your Tumbi store.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
