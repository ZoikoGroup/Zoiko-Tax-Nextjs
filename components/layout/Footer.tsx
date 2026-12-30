"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import Reveal from "@/components/shared/Reveal";
import {
  footerColumns,
  legalLinks,
  offices,
  socialLinks,
  trustNotes,
} from "./nav-data";

const FOOTER_BG_STYLE = {
  backgroundColor: "#22065a",
  backgroundImage: [
    "radial-gradient(42% 30% at 0% 0%, rgba(98, 14, 140, 0.5) 0%, rgba(98, 14, 140, 0) 100%)",
    "radial-gradient(52% 24% at 100% 0%, rgba(110, 30, 160, 0.55) 0%, rgba(110, 30, 160, 0) 100%)",
    "radial-gradient(52% 30% at 45% 86%, rgba(70, 28, 150, 0.45) 0%, rgba(70, 28, 150, 0) 100%)",
    "linear-gradient(180deg, #22035a 0%, #260561 45%, #22065a 100%)",
  ].join(", "),
};

export default function Footer() {
  const year = new Date().getFullYear();
  const [cookieToastVisible, setCookieToastVisible] = useState(false);

  const topRowColumns = footerColumns.slice(0, 6);
  const bottomRowColumns = footerColumns.slice(6, 12);

  return (
    <footer
      style={FOOTER_BG_STYLE}
      className="relative overflow-hidden font-figtree text-[#f6f0ff]"
    >
      {/* Bottom-right decorative wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[190px] w-[600px] overflow-hidden select-none"
      >
        <div className="absolute inset-0">
          <Image
            src="/layout/footer-wave-br-bg.svg"
            alt=""
            width={600}
            height={190}
            unoptimized
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-[63.68%_21.67%_0_5.83%]">
          <Image
            src="/layout/footer-wave-br-h.svg"
            alt=""
            width={435}
            height={69}
            unoptimized
            className="h-full w-full"
          />
        </div>
        <div
          className="absolute inset-[63.68%_21.67%_0_5.83%]"
          style={{
            maskImage: 'url("/layout/footer-wave-br-mask.svg")',
            WebkitMaskImage: 'url("/layout/footer-wave-br-mask.svg")',
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "-35px -121px",
            WebkitMaskPosition: "-35px -121px",
            maskSize: "600px 190px",
            WebkitMaskSize: "600px 190px",
            maskMode: "luminance",
          }}
        >
          <Image
            src="/layout/footer-wave-br-grid.svg"
            alt=""
            width={435}
            height={69}
            unoptimized
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-[45.26%_0_0_51.67%]">
          <Image
            src="/layout/footer-wave-br-fill1.svg"
            alt=""
            width={290}
            height={104}
            unoptimized
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-[54.21%_0_0_61.67%]">
          <Image
            src="/layout/footer-wave-br-fill2.svg"
            alt=""
            width={230}
            height={87}
            unoptimized
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-[45.26%_0_0_51.67%]">
          <Image
            src="/layout/footer-wave-br-stroke.svg"
            alt=""
            width={291}
            height={106}
            unoptimized
            className="h-full w-full"
          />
        </div>
      </div>

      {/* Top brand + 12-column link matrix */}
      <div className="relative overflow-hidden">
        {/* Middle-left decorative wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-0 hidden h-[95px] w-[360px] overflow-hidden select-none sm:block"
        >
          <div className="absolute inset-[42.11%_8.33%_-36.84%_0]">
            <Image
              src="/layout/footer-wave-ml-fill1.svg"
              alt=""
              width={330}
              height={90}
              unoptimized
              className="h-full w-full"
            />
          </div>
          <div
            className="absolute inset-[42.11%_8.33%_-36.84%_16.67%]"
            style={{
              maskImage: 'url("/layout/footer-wave-ml-mask.svg")',
              WebkitMaskImage: 'url("/layout/footer-wave-ml-mask.svg")',
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "-60px -10px",
              WebkitMaskPosition: "-60px -10px",
              maskSize: "360px 58px",
              WebkitMaskSize: "360px 58px",
              maskMode: "luminance",
            }}
          >
            <Image
              src="/layout/footer-wave-ml-grid.svg"
              alt=""
              width={270}
              height={90}
              unoptimized
              className="h-full w-full"
            />
          </div>
          <div className="absolute inset-[25.26%_8.33%_0_0]">
            <Image
              src="/layout/footer-wave-ml-fill2.svg"
              alt=""
              width={330}
              height={71}
              unoptimized
              className="h-full w-full"
            />
          </div>
          <div className="absolute inset-[25.26%_8.33%_10.53%_0]">
            <Image
              src="/layout/footer-wave-ml-stroke1.svg"
              alt=""
              width={331}
              height={62}
              unoptimized
              className="h-full w-full"
            />
          </div>
          <div className="absolute inset-[42.11%_8.33%_0_0]">
            <Image
              src="/layout/footer-wave-ml-stroke2.svg"
              alt=""
              width={331}
              height={57}
              unoptimized
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Middle-right decorative wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 hidden h-[90px] w-[240px] select-none sm:block"
        >
          <Image
            src="/layout/footer-wave-mr.svg"
            alt=""
            width={240}
            height={90}
            unoptimized
            className="h-full w-full"
          />
        </div>

        <Reveal>
          <div className="relative z-10 mx-auto flex w-full max-w-[1536px] flex-col gap-10 px-6 pb-12 pt-10 sm:px-8 lg:flex-row lg:items-start lg:gap-8 lg:pb-[74px] lg:pl-[37px] lg:pr-[32px] lg:pt-[36px]">
            {/* Brand column */}
            <div className="flex w-full shrink-0 flex-col gap-[13px] lg:w-[285px] lg:pt-[36px]">
              <Link href="/" aria-label="ZoikoTax home" className="inline-block w-fit">
                <Image
                  src="/layout/footer-zoikotax-logo.webp"
                  alt="ZoikoTax"
                  width={252}
                  height={49}
                  className="-ml-[3px] h-auto w-[252px] object-contain"
                />
              </Link>

              <p className="pt-[17px] pb-[5px] text-[21.6px] font-semibold leading-[26.5px] text-[#f6f0ff]">
                Global Telecom Tax &amp;
                <br />
                Regulatory Obligations
                <br />
                Platform
              </p>

              <div aria-hidden="true" className="h-[4px] w-[42px] rounded-[2px] bg-[#f47b3a]" />

              <p className="text-[18px] font-medium leading-[24.5px] tracking-[0.2px] text-[#f6f0ff]">
                Determine telecom tax,
                <br />
                control obligations,
                <br />
                and prove every outcome
                <br />
                across global markets.
              </p>
            </div>

            {/* Navigation columns: 2 rows x 6 columns */}
            <div className="flex flex-1 flex-col gap-10 xl:gap-[32px]">
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-6 xl:gap-x-[10px]">
                {topRowColumns.map((column) => (
                  <div key={column.title} className="flex flex-col gap-[6px]">
                    <h3 className="text-[17.2px] font-bold uppercase leading-[22px] tracking-[-0.5px] text-[#eb7f47] xl:text-[18px]">
                      {column.title}
                    </h3>
                    <ul className="flex flex-col">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="inline-block text-[14.6px] font-medium leading-[23.8px] text-[#f6f0ff] transition-colors hover:text-white hover:underline underline-offset-4"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-6 xl:gap-x-[10px]">
                {bottomRowColumns.map((column) => (
                  <div key={column.title} className="flex flex-col gap-[6px]">
                    <h3 className="text-[17.2px] font-bold uppercase leading-[21px] tracking-[-0.55px] text-[#eb7f47]">
                      {column.title}
                    </h3>
                    <ul className="flex flex-col">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="inline-block text-[14.6px] font-medium leading-[22.8px] text-[#f6f0ff] transition-colors hover:text-white hover:underline underline-offset-4"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Offices, trust notices, and legal bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1536px] px-6 sm:px-8 lg:pl-[37px] lg:pr-[32px]">
        {/* Headquarters & Official Channels */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-y-2 border-[#b583ee] pb-[24px] pt-[28px] sm:grid-cols-2 xl:grid-cols-[minmax(0,293fr)_minmax(0,296fr)_minmax(0,315fr)_minmax(0,307fr)_minmax(0,256fr)] xl:gap-0">
            {offices.map((office) => (
              <address
                key={office.title}
                className="flex items-start gap-[12px] not-italic xl:border-r xl:border-[#b583ee] xl:pl-[20px] xl:pr-4"
              >
                <Image
                  src="/layout/footer-icon-pin.svg"
                  alt=""
                  width={20}
                  height={26}
                  unoptimized
                  aria-hidden="true"
                  className="shrink-0"
                />
                <div className="flex flex-col gap-[13px]">
                  <h3 className="text-[16px] font-bold uppercase leading-[22px] tracking-[-0.55px] text-[#eb7f47]">
                    {office.title}
                  </h3>
                  <p className="text-[14px] font-medium leading-[21.297px] text-[#f6f0ff]">
                    {office.lines.map((line, i) => (
                      <Fragment key={line}>
                        {i > 0 && <br />}
                        {line}
                      </Fragment>
                    ))}
                  </p>
                </div>
              </address>
            ))}

            <div className="flex flex-col gap-[18px] xl:pl-[29px]">
              <h3 className="text-[17.2px] font-bold uppercase leading-[22px] tracking-[-0.55px] text-[#eb7f47]">
                Official Channels
              </h3>
              <div className="flex items-center gap-[18px]">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-[39px] w-[41px] items-center justify-center rounded-[9px] border border-[#b583ee]/65 bg-[#965adc]/22 transition-colors hover:bg-[#965adc]/40"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      width={social.width}
                      height={social.height}
                      unoptimized
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Trust Notice Cards */}
        <Reveal>
          <div className="grid grid-cols-1 gap-[21px] pt-[25px] lg:grid-cols-3">
            {trustNotes.map((note) => (
              <div
                key={note.title}
                className="flex min-h-[160.97px] items-start gap-[16px] rounded-[11px] border border-[#8c4bdc]/75 bg-[#2c1273]/50 py-[16px] pl-[19px] pr-[16px]"
              >
                <div className="mt-[13px] flex size-[77px] shrink-0 items-center justify-center rounded-[11px] border border-[#ff9838]/25 bg-[#be5a28]/42">
                  <Image
                    src={note.icon}
                    alt=""
                    width={note.iconSize}
                    height={note.iconSize}
                    unoptimized
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h3 className="text-[21.5px] font-bold leading-[24px] text-[#f47b3a]">
                    {note.title}
                  </h3>
                  <p className="text-[14.3px] font-medium leading-[19.594px] text-[#f6f0ff]">
                    {note.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Legal Bar */}
        <section aria-label="Legal and copyright" className="mt-[28px] border-t-2 border-[#b583ee] pt-[24px]">
          <p className="pb-[14px] text-[15.3px] font-semibold leading-[20px] text-[#f6f0ff]">
            ZoikoTax™ is a trading name of Zoiko Tech Inc., a Zoiko Group company.
          </p>

          <div className="flex flex-col gap-4 border-b border-[#b583ee] pb-[17px] md:flex-row md:items-center md:justify-between md:pr-[11px]">
            <nav aria-label="Legal">
              <ul className="flex flex-wrap items-center gap-y-2">
                {legalLinks.map((link, i) => (
                  <li key={link.label} className="flex items-center">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="mx-3 h-[18px] w-px bg-[#b583ee] sm:mx-[22px]"
                      />
                    )}
                    <Link
                      href={link.href}
                      className="text-[14.9px] font-semibold leading-[23px] text-[#f6f0ff] transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setCookieToastVisible((prev) => !prev)}
              className="self-start whitespace-nowrap text-[14.9px] font-semibold leading-[23px] text-[#f6f0ff] transition-colors hover:text-white hover:underline underline-offset-4 md:self-auto cursor-pointer"
            >
              Manage Cookie Settings
            </button>
          </div>

          {cookieToastVisible && (
            <p role="status" className="pt-3 text-sm text-[#f47b3a]">
              Essential cookies are active for session security. Preference controls can be managed in your browser settings.
            </p>
          )}

          <p className="pb-[48px] pt-[10px] text-[14.6px] font-medium leading-[20px] text-[#f6f0ff] lg:pb-[65px]">
            © {year} ZoikoTax. All rights reserved.
            <span className="mx-[7px]" aria-hidden="true">
              |
            </span>
            Made with focus on global telecom fiscal compliance.
          </p>
        </section>
      </div>
    </footer>
  );
}
