import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { company } from "@/lib/config";

/**
 * Footer (DOBI-inspired, clean): centered logo, email / phone / address,
 * reliability disclaimer, REALTOR® + Equal Housing Opportunity marks, a
 * hairline rule, then copyright + Privacy Policy + Accessibility.
 *
 * The large set of internal SEO links (guides, tools, city pages) is preserved
 * inside a subtle collapsible "Site directory" — it keeps those pages linked
 * and crawlable without cluttering the clean footer.
 */

function RealtorMark() {
  return (
    <span className="df-badge" aria-label="REALTOR®">
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden>
        <defs>
          <mask id="df-r">
            <rect width="64" height="64" fill="#fff" />
            <text x="32" y="47" textAnchor="middle" fontSize="44" fontWeight="800"
              fontFamily="Georgia, serif" fill="#000">R</text>
          </mask>
        </defs>
        <rect width="64" height="64" rx="4" fill="currentColor" mask="url(#df-r)" />
      </svg>
      <span className="df-badge-label">REALTOR&reg;</span>
    </span>
  );
}

function EqualHousingMark() {
  return (
    <span className="df-badge" aria-label="Equal Housing Opportunity">
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none"
        stroke="currentColor" strokeWidth="4" strokeLinejoin="round" aria-hidden>
        <path d="M7 31 L32 11 L57 31" />
        <path d="M14 30 V52 H50 V30" />
        <line x1="25" y1="40" x2="39" y2="40" strokeWidth="4.5" />
        <line x1="25" y1="47" x2="39" y2="47" strokeWidth="4.5" />
      </svg>
      <span className="df-badge-label">Equal Housing<br />Opportunity</span>
    </span>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  const directory = [
    { label: "Sell Your Home", href: "/sell-your-home-metro-detroit" },
    { label: "What's My Home Worth?", href: "/home-value" },
    { label: "Search Homes", href: "/homes" },
    { label: "Listings", href: "/#listings" },
    { label: "Team", href: "/#about" },
    { label: "Contact", href: "/contact" },
    { label: "Market Update", href: "/metro-detroit-housing-market-update" },
    { label: "Buyer's or Seller's Market?", href: "/buyers-or-sellers-market-metro-detroit" },
    { label: "Best Suburbs Guide", href: "/best-metro-detroit-suburbs" },
    { label: "Safest Suburbs in Metro Detroit", href: "/safest-suburbs-metro-detroit" },
    { label: "Safest Luxury Near Northville", href: "/safest-luxury-communities-near-northville" },
    { label: "Richest Neighborhoods in Detroit", href: "/richest-neighborhoods-in-detroit" },
    { label: "Off-Market Luxury Homes", href: "/off-market-luxury-homes-metro-detroit" },
    { label: "Bloomfield Village", href: "/bloomfield-village" },
    { label: "Bloomfield Hills vs. Township", href: "/bloomfield-hills-vs-bloomfield-township" },
    { label: "Homes Near Cranbrook", href: "/homes-near-cranbrook" },
    { label: "Downsizing in Birmingham", href: "/downsizing-in-birmingham-bloomfield" },
    { label: "Golf Course Homes", href: "/golf-course-homes-oakland-county" },
    { label: "Best School Districts in Michigan", href: "/best-school-districts-michigan" },
    { label: "Gated Communities in Michigan", href: "/gated-communities-michigan" },
    { label: "School Districts Guide", href: "/best-school-districts-metro-detroit" },
    { label: "Home Budget Guide", href: "/how-much-home-metro-detroit-budget" },
    { label: "First-Time Buyer Programs", href: "/first-time-home-buyer-programs-michigan" },
    { label: "Michigan FHA Loans", href: "/michigan-fha-loans" },
    { label: "Michigan Home Loans", href: "/michigan-home-loans" },
    { label: "How to Buy in Michigan", href: "/how-to-buy-a-home-in-michigan" },
    { label: "Michigan Closing Costs", href: "/michigan-closing-costs" },
    { label: "Michigan Property Taxes", href: "/michigan-property-taxes-explained" },
    { label: "Sell My House As-Is", href: "/sell-my-house-as-is-metro-detroit" },
    { label: "Cost of Selling a House in MI", href: "/cost-of-selling-a-house-in-michigan" },
    { label: "Who Pays Realtor Commission?", href: "/who-pays-realtor-commission-michigan" },
    { label: "Selling a House in a Divorce", href: "/selling-a-house-during-divorce-michigan" },
    { label: "Selling an Inherited House", href: "/selling-an-inherited-house-michigan" },
    { label: "Selling a Rental Property", href: "/sell-rental-property-michigan" },
    { label: "When Heirs Disagree", href: "/heirs-disagree-selling-inherited-house-michigan" },
    { label: "Franklin & Bingham Farms Homes", href: "/luxury-homes-franklin-bingham-farms" },
    { label: "Luxury Homes in West Bloomfield", href: "/luxury-homes-in-west-bloomfield" },
    { label: "Luxury Homes in Orchard Lake", href: "/luxury-homes-in-orchard-lake" },
    { label: "Luxury Homes in Grosse Pointe", href: "/luxury-homes-in-grosse-pointe" },
    { label: "Grosse Pointe Shores Luxury Homes", href: "/luxury-homes-grosse-pointe-shores" },
    { label: "Grosse Pointe Farms Luxury Homes", href: "/luxury-homes-grosse-pointe-farms" },
    { label: "Grosse Pointe Park Luxury Homes", href: "/luxury-homes-grosse-pointe-park" },
    { label: "Novi vs Northville", href: "/novi-vs-northville" },
    { label: "Oakland Township Homes", href: "/oakland-township-homes-for-sale" },
    { label: "Palmer Woods, Detroit", href: "/palmer-woods-homes-for-sale" },
    { label: "Indian Village, Detroit", href: "/indian-village-detroit-homes" },
    { label: "Birmingham vs Royal Oak", href: "/birmingham-vs-royal-oak" },
    { label: "Luxury Homes in Clarkston", href: "/luxury-homes-in-clarkston" },
    { label: "Luxury Homes in Washington Twp", href: "/luxury-homes-washington-township" },
    { label: "Lake Angelus Luxury Homes", href: "/luxury-homes-lake-angelus" },
    { label: "Metamora Horse Country", href: "/metamora-horse-country" },
    { label: "Oakhurst (Clarkston)", href: "/oakhurst-clarkston" },
    { label: "Turtle Lake, Bloomfield Hills", href: "/turtle-lake-bloomfield-hills" },
    { label: "Lake St. Clair Waterfront Homes", href: "/lake-st-clair-waterfront-homes" },
    { label: "Cass Lake Homes", href: "/luxury-homes-cass-lake" },
    { label: "Pine Lake Homes", href: "/luxury-homes-pine-lake" },
    { label: "Upper Straits Lake Homes", href: "/upper-straits-lake-homes" },
    { label: "Wing Lake Homes", href: "/wing-lake-homes-bloomfield" },
    { label: "Lake Orion Lakefront Homes", href: "/lake-orion-lakefront-homes" },
    { label: "Lakeville Lake Homes", href: "/lakeville-lake-homes" },
    { label: "Union Lake Homes", href: "/union-lake-homes" },
    { label: "Luxury Homes in Troy", href: "/luxury-homes-in-troy" },
    { label: "Most Expensive Metro Detroit Communities", href: "/most-expensive-neighborhoods-metro-detroit" },
    { label: "Best Agent in Novi", href: "/best-real-estate-agent-novi" },
    { label: "Best Agent in Northville", href: "/best-real-estate-agent-northville" },
    { label: "Best Agent in Royal Oak", href: "/best-real-estate-agent-royal-oak" },
    { label: "Best Agent in Farmington Hills", href: "/best-real-estate-agent-farmington-hills" },
    { label: "Best Agent in Shelby Township", href: "/best-real-estate-agent-shelby-township" },
    { label: "Seller Disclosure Rules", href: "/michigan-seller-disclosure-requirements" },
    { label: "Damage: Sell or Restore?", href: "/water-damage-sell-or-restore" },
    { label: "Inspection vs. Appraisal", href: "/home-inspection-vs-appraisal" },
    { label: "Buy or Sell Now?", href: "/should-i-buy-or-sell-now-metro-detroit" },
    { label: "Oakland County Brokerages", href: "/best-real-estate-brokerages-oakland-county" },
    { label: "Michigan Brokerages", href: "/best-real-estate-brokerages-michigan" },
    { label: "Home Sale Proceeds", href: "/home-sale-proceeds-calculator" },
    { label: "Affordability Calculator", href: "/home-affordability-calculator" },
    { label: "Tax Uncapping Calculator", href: "/michigan-property-tax-uncapping-calculator" },
    { label: "Rental ROI Calculator", href: "/rental-property-roi-calculator" },
    { label: "Best Suburbs to Invest In", href: "/best-metro-detroit-suburbs-to-invest" },
    { label: "Investing in Sterling Heights", href: "/real-estate-investment-sterling-heights" },
    { label: "Investing in Warren", href: "/real-estate-investment-warren" },
    { label: "Detroit Duplex Prices", href: "/detroit-duplex-multifamily-market" },
    { label: "Terra at Novi", href: "/terra-at-novi" },
    { label: "Rent vs. Buy", href: "/rent-vs-buy-calculator" },
    { label: "1031 Exchange", href: "/1031-exchange-calculator" },
    { label: "1031 Exchange in Michigan", href: "/1031-exchange-michigan" },
    { label: "Sell or Rent?", href: "/sell-or-rent-calculator" },
    { label: "Keep or Sell a Rental?", href: "/keep-or-sell-rental-property-calculator" },
    { label: "Down Payment Help", href: "/michigan-down-payment-assistance" },
    { label: "Troy", href: "/troy-real-estate-agent" },
    { label: "Rochester Hills", href: "/rochester-hills-real-estate-agent" },
    { label: "Birmingham", href: "/birmingham-real-estate-agent" },
    { label: "Bloomfield Hills", href: "/bloomfield-hills-real-estate-agent" },
    { label: "West Bloomfield", href: "/west-bloomfield-real-estate-agent" },
    { label: "Sterling Heights", href: "/sterling-heights-real-estate-agent" },
    { label: "Warren", href: "/warren-real-estate-agent" },
    { label: "Madison Heights", href: "/madison-heights-real-estate-agent" },
    { label: "Auburn Hills", href: "/auburn-hills-real-estate-agent" },
  ];

  return (
    <footer className="df-foot">
      <div className="df-inner">
        <Link href="/" className="df-logo" aria-label={`${company.name} home`}>
          <Image src="/mcr-logo-color-3d.png" alt={company.name} width={180} height={180} />
        </Link>

        <div className="df-contact">
          <a className="df-contact-item" href={`mailto:${company.email}`}>
            <Mail width={22} height={22} aria-hidden />
            <span>{company.email}</span>
          </a>
          <a className="df-contact-item" href={`tel:${company.phoneTel}`}>
            <Phone width={22} height={22} aria-hidden />
            <span>{company.phone}</span>
          </a>
          <div className="df-contact-item">
            <MapPin width={22} height={22} aria-hidden />
            <span>{company.address}</span>
          </div>
        </div>

        <p className="df-disclaimer">
          All information is deemed reliable but not guaranteed and should be independently reviewed and verified.
        </p>

        <div className="df-badges">
          <RealtorMark />
          <EqualHousingMark />
        </div>

        <div className="df-rule" />

        <div className="df-legal">
          <span>&copy; {year} {company.name}</span>
          <span className="df-dot">&middot;</span>
          <Link href="/privacy">Privacy Policy</Link>
          <span className="df-dot">&middot;</span>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <div className="df-license">Licensed in Michigan &middot; Equal Housing Opportunity</div>

        <details className="df-more">
          <summary>Site directory</summary>
          <nav className="df-more-links" aria-label="Site directory">
            {directory.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </nav>
        </details>
      </div>
    </footer>
  );
}
