import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getText, isLocale, locales } from "@/content/salon";
import "../globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

async function locale() {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function generateMetadata(): Promise<Metadata> {
  const l = await locale();
  const t = getText(l);
  return {
    title: t.meta.title,
    description: t.meta.description,
    // A concept site for a business that doesn't exist: never listed by search engines.
    robots: { index: false, follow: false },
    alternates: { languages: { en: "/", es: "/es" } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await locale()} className={`${cormorant.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
