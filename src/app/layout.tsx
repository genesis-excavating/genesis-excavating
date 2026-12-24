import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { company } from "@/content/company";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageFade } from "@/components/layout/PageFade";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyQuoteBar } from "@/components/layout/StickyQuoteBar";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";

/**
 * One family, three roles. Archivo is a single variable font carrying wdth
 * 62-125 and wght 100-900, so display (wdth 125), body (100) and figures (75)
 * all come from this one download. See .type-* utilities in globals.css.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "Excavation & Demolition Contractor | Seattle",
    template: `%s | ${company.name}`,
  },
  description:
    "Heavy civil contractor for demolition, earthwork, utilities and site development. Public and commercial projects across Western Washington.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: page changes jump to the top instead of smooth
    // scrolling there, which would fight the page fade.
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        <PageFade>{children}</PageFade>
        <SiteFooter />
        <StickyQuoteBar />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
