import Image from "next/image";
import Link from "next/link";

const FEATURE_PILLARS = [
  {
    icon: "/login/feature-tax-compliance.svg",
    lines: ["Tax", "Compliance"],
  },
  {
    icon: "/login/feature-regulatory-updates.svg",
    lines: ["Regulatory", "Updates"],
  },
  {
    icon: "/login/feature-expert-guidance.svg",
    lines: ["Expert", "Guidance"],
  },
  {
    icon: "/login/feature-global-coverage.svg",
    lines: ["Global", "Coverage"],
  },
];

export default function BrandShowcaseSection() {
  return (
    <section
      aria-label="ZoikoTax platform highlights"
      className="relative z-10 flex flex-col justify-start px-5 pt-8 pb-6 sm:px-10 sm:pt-10 lg:pl-[58px] lg:pt-[49px] lg:pr-6 lg:pb-12 lg:flex-1"
    >
      <div className="flex w-full max-w-[512px] flex-col gap-6">
        <Link
          href="/"
          aria-label="ZoikoTax home"
          className="inline-flex h-[66px] w-[273px] items-center justify-center rounded-[8px] bg-white px-[16px] py-[12px] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f58230]"
        >
          <Image
            src="/login/zoikotax-logo-pill.webp"
            alt="ZoikoTax"
            width={226}
            height={37}
            priority
            className="h-auto w-full object-contain"
          />
        </Link>

        <div className="flex flex-col gap-[13px]">
          <h1 className="px-1 lg:px-[12px] font-figtree text-[38px] font-extrabold leading-[36px] tracking-[-0.703px] text-white sm:text-[48px] sm:leading-[44px] lg:text-[58.6px] lg:leading-[51.094px]">
            <span className="block">Simpler tax</span>
            <span className="block">compliance,</span>
            <span className="block">for a stronger</span>
            <span className="block text-[#f58230]">tomorrow.</span>
          </h1>

          <p className="px-1 lg:px-[12px] font-figtree text-[18px] font-normal leading-[24px] tracking-[0.283px] text-white sm:text-[21px] lg:text-[23.6px] lg:leading-[26.719px]">
            <span className="block">AI-powered tax intelligence.</span>
            <span className="block">Global coverage. Confident compliance.</span>
          </p>

          <ul className="grid grid-cols-2 gap-4 pt-1 sm:flex sm:flex-nowrap sm:items-start sm:gap-[20.6px]">
            {FEATURE_PILLARS.map((pillar) => (
              <li
                key={pillar.lines.join(" ")}
                className="flex flex-col items-center gap-[6.63px] sm:w-[112.48px]"
              >
                <div className="flex h-[54.36px] w-[58.11px] items-center justify-center rounded-[11.25px] border border-[#ee7b2c] bg-[#0e0b28]/55">
                  <Image
                    src={pillar.icon}
                    alt=""
                    width={34}
                    height={34}
                    unoptimized
                    aria-hidden="true"
                    className="h-[33.73px] w-[33.73px]"
                  />
                </div>
                <p className="font-figtree text-[15px] font-medium leading-[18.281px] text-white text-center lg:text-[16.1px]">
                  {pillar.lines[0]}
                  <br />
                  {pillar.lines[1]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
