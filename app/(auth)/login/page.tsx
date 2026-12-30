import type { Metadata } from "next";
import Image from "next/image";
import { BrandShowcaseSection, LoginCardSection } from "@/components/login";

export const metadata: Metadata = {
  title: "Login | ZoikoTax",
  description: "Sign in to your ZoikoTax account.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center overflow-x-clip bg-[#120d2e] font-sans">
      <div className="relative flex min-h-dvh w-full max-w-[1440px] flex-col justify-between overflow-hidden lg:min-h-[960px] lg:flex-row lg:items-stretch">
        <Image
          src="/login/login-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="pointer-events-none select-none object-cover object-top lg:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120d2e]/70 via-[#120d2e]/30 to-transparent lg:hidden"
        />

        <BrandShowcaseSection />
        <LoginCardSection />
      </div>
    </div>
  );
}
