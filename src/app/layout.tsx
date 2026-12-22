import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { series } from "@/content/events";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getEventTimeline, timeText } from "@/lib/events";
import { siteOrigin } from "@/lib/metadata";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title = `${series.name} — ${site.name}`;
const description = `${site.description} Home of ${series.name}: an intimate evening of deep music, worship, reflection, and professional therapeutic support, in collaboration with ${series.partner}.`;

export const metadata: Metadata = {
  metadataBase: siteOrigin(),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  applicationName: site.name,
  openGraph: { title, description, type: "website", siteName: site.name, locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#070e24",
  colorScheme: "dark",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { next } = await getEventTimeline();
  return (
    <html lang="en-NG" className={`${instrumentSerif.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <SiteHeader
          next={next ? { title: next.title, dateLabel: next.dateLabel, time: timeText(next), venue: next.venue } : null}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
