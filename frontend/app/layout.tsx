import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import ContactModalHost from "@/components/ContactModalHost";
import RouteProgress from "@/components/RouteProgress";
import ToastHost from "@/components/Toast";
import { SITE, organizationJsonLd, websiteJsonLd, professionalServiceJsonLd, jsonLdScript } from "@/lib/seo";

// Two families, both served from this site: no request goes to a font host at runtime,
// and Next generates size-adjusted fallbacks so text does not shift when they load.
//
//   Newsreader     display and headings: an editorial serif that echoes the logo wordmark
//   IBM Plex Sans  text and interface: an engineered sans that stays legible at small sizes
//
// Newsreader is used at one weight only. The files in ./fonts are that single weight cut
// from the open-source variable font (regular 400, optical size 40, Latin subset), which
// brings each file to about 25 KB instead of about 140 KB for the full variable font.
// The licence travels with them in ./fonts/Newsreader-OFL.txt.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/newsreader-400-italic.woff2", weight: "400", style: "italic" },
  ],
  // "optional", not "swap". The files are small and preloaded, so on a normal connection
  // they are there for the first paint. On a slow one a swap would arrive about a second
  // late and re-wrap every headline, pushing the page under the reader's eyes (measured:
  // a 39px jump, a layout shift of 0.14, on a throttled phone). With "optional" a late
  // font is simply not swapped in for that page view; it is cached for the next.
  display: "optional",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex",
});
const fontVariables = `${newsreader.variable} ${plexSans.variable}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Techsara | IT Staffing, Recruiting & AI Solutions Company USA",
    // Child pages set just their page name; this stamps the brand on every title.
    template: "%s | Techsara",
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "IT staffing company USA",
    "recruiting firm USA",
    "healthcare recruitment",
    "recruitment process outsourcing",
    "AI development company USA",
    "enterprise AI engineering",
    "generative AI development",
    "LLM development company",
    "MLOps services",
    "on-premise AI deployment",
    "AI talent staffing",
    "dedicated engineering teams",
    "Frisco Texas AI company",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: "Techsara | IT Staffing, Recruiting & AI Solutions Company USA",
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "Techsara | IT Staffing, Recruiting & AI Solutions Company USA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techsara | IT Staffing, Recruiting & AI Solutions Company USA",
    description: SITE.description,
    site: SITE.twitter,
    creator: SITE.twitter,
    images: [SITE.ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0B1F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={fontVariables}>
      <head>
        {/* Warm the GA connection early, but only when analytics is actually configured. */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
        ) : null}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Techsara llms.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="me" href={SITE.linkedIn} />
        {/* Brand + site entity for Google Knowledge Graph and AI search. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd()) }} />
        {/* LocalBusiness entity - NAP, hours and US service area for local + AI search. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(professionalServiceJsonLd()) }}
        />
      </head>
      <body>
        <RouteProgress />
        <ToastHost />
        {children}
        <ContactModalHost />
        {/* Google Analytics 4 - env-driven and non-render-blocking (afterInteractive). Renders
            nothing until NEXT_PUBLIC_GA_ID (format G-XXXXXXXXXX) is set in the environment, so
            no fake/placeholder ID ever ships. Add the real Measurement ID to .env.local. */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
