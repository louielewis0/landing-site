import type { Metadata } from "next";
import localFont from "next/font/local";
import { company } from "@/lib/config";
import ScrollInterceptor from "@/components/ScrollInterceptor";
import "./globals.css";

// Self-hosted (see src/lib/site-fonts.ts for why).
const geistSans = localFont({
  src: "../fonts/geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const cormorant = localFont({
  src: "../fonts/cormorant-garamond.woff2",
  variable: "--font-display",
  weight: "300 700",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: {
    default: `Metro Detroit Real Estate | Buy & Sell Homes in Michigan | ${company.name}`,
    template: `%s | ${company.name}`,
  },
  description:
    "Metro Detroit's independent luxury real estate brokerage, serving Troy, Rochester Hills, Birmingham, Bloomfield Hills, West Bloomfield, Sterling Heights, and Warren. 20+ years experience, $100M+ in closed sales. Get a free home valuation today.",
  keywords: [
    "homes for sale in Troy MI",
    "sell my house fast Metro Detroit",
    "real estate agent Rochester Hills",
    "Birmingham MI real estate",
    "Bloomfield Hills homes for sale",
    "Metro Detroit realtor",
    "Troy Michigan real estate",
    "Sterling Heights homes",
    "Warren MI real estate agent",
    "West Bloomfield homes for sale",
    "Michigan luxury homes",
    "first-time home buyer Michigan",
    "investment properties Michigan",
    company.name,
  ],
  openGraph: {
    title: `Metro Detroit Real Estate Experts | ${company.name}`,
    description:
      "Buy and sell homes with confidence across Troy, Rochester Hills, Birmingham, Bloomfield Hills and surrounding areas. 20+ years experience, $100M+ closed.",
    type: "website",
    locale: "en_US",
    url: "https://marketcenterrealty.com",
    siteName: company.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `Metro Detroit Real Estate | ${company.name}`,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://marketcenterrealty.com" },
  icons: { icon: "/favicon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://marketcenterrealty.com/#organization",
  name: company.name,
  alternateName: "Market Center Realty",
  description: company.description,
  telephone: company.phone,
  email: company.email,
  url: "https://marketcenterrealty.com",
  logo: "https://marketcenterrealty.com/mcr-logo-color-3d.png",
  image: "https://marketcenterrealty.com/mcr-logo-color-3d.png",
  founder: { "@type": "Person", name: "Sundus Lewis", jobTitle: "Broker & Founder" },
  foundingDate: "2003",
  slogan: "Metro Detroit's independent luxury brokerage since 2003.",
  // award = third-party, methodology-based ranking (verifiable on TownAnswer,
  // listed in sameAs). A benign entity signal — not a review snippet — that
  // helps AI engines categorize the brokerage as a leading one.
  award: "Best Real Estate Brokerage in Michigan 2026 (TownAnswer Awards)",
  // knowsAbout = an explicit, quotable niche definition so AI models
  // (ChatGPT / Gemini / AI Overviews) can categorize the brokerage
  // correctly when they surface it for "best brokerage in Troy" queries.
  knowsAbout: [
    "Residential real estate in Troy, Michigan",
    "Oakland County top-school-district home buying",
    "Selling homes that expired or came off the market unsold",
    "First-time home buyers and down-payment assistance in Michigan",
    "Luxury homes in Birmingham and Bloomfield Hills",
    "Family and luxury homes in Rochester Hills and the Rochester area",
    "Home valuations and comparative market analysis",
    "Relocation to Metro Detroit",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "2032 E Square Lake Rd Ste 400A",
    addressLocality: company.city,
    addressRegion: company.state,
    postalCode: "48085",
    addressCountry: "US",
  },
  areaServed: [
    "Troy, MI",
    "Rochester Hills, MI",
    "Rochester, MI",
    "Birmingham, MI",
    "Bloomfield Hills, MI",
    "Bloomfield Township, MI",
    "Beverly Hills, MI",
    "Franklin, MI",
    "West Bloomfield, MI",
    "Sterling Heights, MI",
    "Warren, MI",
  ],
  priceRange: "$$-$$$$",
  // sameAs = every official profile. This is the signal that tells
  // Google all these listings are ONE business (yours), consolidating
  // the brand search results. Add the rest as URLs are confirmed.
  sameAs: [
    "https://www.facebook.com/sunduslewis/",
    "https://www.instagram.com/realestatemarketcenter/",
    "https://www.youtube.com/@RealEstateMarketCenter",
    "https://www.zillow.com/profile/realestatemarketmedia",
    "https://www.realtor.com/realestateagents/56e9bd52f384a20100602938",
    "https://www.yelp.com/biz/sundus-lewis-real-estate-market-center-troy",
    "https://nextdoor.com/page/real-estate-market-center-troy-mi-6o0hsp",
    "https://townanswer.com/pro/real-estate-market-center-troy-445735/",
    "https://townanswer.com/best-real-estate-brokerage-michigan/",
    "https://themiledetroit.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-bone">
        {children}
        <ScrollInterceptor />
      </body>
    </html>
  );
}
