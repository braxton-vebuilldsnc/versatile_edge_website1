import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BackToTop } from "@/components/back-to-top";
import { PhoneLinkAnalytics } from "@/components/phone-link-analytics";
import { serviceAreas } from "@/lib/site-data";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-display", subsets: ["latin"] });
const analyticsId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const analyticsConfig = analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId)
  ? `if (window.location.hostname === 'versatileedgellc.com') gtag('config', '${analyticsId}');`
  : "";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://versatileedgellc.com"),
  title: { default: "Versatile Edge | Raleigh Remodeling & Renovations", template: "%s | Versatile Edge" },
  description: "Licensed Raleigh general contractor for kitchens, bathrooms, additions, decks, window replacement, and whole-home renovations across Wake County.",
  icons: { icon: "/images/brand/versatile-edge-official-logo-v2.png" },
  openGraph: { type: "website", locale: "en_US", siteName: "Versatile Edge LLC", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Versatile Edge — Quality Renovations and Builds. Improving the Way You Live." }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": "https://versatileedgellc.com/#contractor",
    name: "Versatile Edge LLC",
    description: "Licensed residential general contractor providing home remodeling and renovations in Raleigh, Wake County, and surrounding Triangle communities.",
    url: "https://versatileedgellc.com/",
    telephone: "+1-888-381-1033",
    identifier: "NC General Contractor License #107393",
    logo: "https://versatileedgellc.com/images/brand/versatile-edge-official-logo-v2.png",
    sameAs: ["https://www.google.com/maps/place/Versatile+Edge+LLC/data=!4m2!3m1!1s0x0:0x44ab82a7e5cfd9cc"],
    image: "https://versatileedgellc.com/og.png",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Wake County" },
      ...serviceAreas.map((name) => ({ "@type": "City", name })),
    ],
  };
  return <html lang="en"><head><Script async src="https://www.googletagmanager.com/gtag/js?id=AW-18513529553" strategy="afterInteractive" /><Script id="google-ads-tag" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-11226844396'); gtag('config', 'AW-18513529553');${analyticsConfig}`}</Script></head><body className={`${manrope.variable} ${playfair.variable}`}><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /><BackToTop />{analyticsConfig && <PhoneLinkAnalytics />}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></body></html>;
}
