import type { Metadata } from "next";
import { DM_Sans, Figtree, Inter, JetBrains_Mono, Manrope, Roboto_Mono, Sora } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora-next",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono-next",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans-next",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree-next",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope-next",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono-next",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZoikoTax | Telecom Fiscal Compliance Platform",
  description:
    "See how ZoikoTax fits your telecom architecture. Explore the operating model, governed capabilities and market-ready approach for fiscal compliance transformation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${dmSans.variable} ${figtree.variable} ${robotoMono.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[color:var(--foreground)]">
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
