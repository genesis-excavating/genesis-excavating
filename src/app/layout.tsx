import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { company } from "@/content/company";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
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
    "Excavation, demolition, site prep and hauling along the I-5 corridor from Olympia to Everett. Call Stan at (253) 232-8481 for a bid.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyCallBar />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
