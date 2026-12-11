import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

/*
 * Rebuilt in place 2026-12-11 (same slug, every prior internal link kept).
 * Market figures: Real Estate Market Center aggregates of Realcomp II Ltd. MLS
 * data, residential, Northville mailing city (Northville_Oakland +
 * Northville_Wayne = City + Township), pulled 2026-12-11. Prices are averages.
 * "Sale-to-list" = total sold dollars / total final list dollars.
 */

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const th = { textAlign: "left" as const, padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 13, color: "var(--s-ink)", whiteSpace: "nowrap" as const };
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 14, color: "var(--s-muted)", whiteSpace: "nowrap" as const };
const usd = (n: number) => "$" + n.toLocaleString("en-US");

// Calendar years; 2026 runs through December 11.
const HISTORY = [
  { y: "2019", n: 464, avg: 475368, stl: 96.8, dom: 41, mil: 21 },
  { y: "2020", n: 503, avg: 468225, stl: 97.5, dom: 50, mil: 18 },
  { y: "2021", n: 595, avg: 549948, stl: 99.9, dom: 29, mil: 43 },
  { y: "2022", n: 465, avg: 624165, stl: 100.7, dom: 29, mil: 57 },
  { y: "2023", n: 411, avg: 609018, stl: 99.9, dom: 22, mil: 39 },
  { y: "2024", n: 505, avg: 695564, stl: 100.7, dom: 25, mil: 79 },
  { y: "2025", n: 491, avg: 681729, stl: 99.7, dom: 20, mil: 81 },
  { y: "2026*", n: 588, avg: 694298, stl: 98.6, dom: 29, mil: 97 },
];

// Last 12 months to Dec 11, 2026; active = listed on Dec 11.
const TIERS = [
  { t: "Under $750K", sold: 424, avg: 466916, stl: 99.6, dom: 28, active: 82, mos: 2.3 },
  { t: "$750K–$1M", sold: 82, avg: 859622, stl: 99.8, dom: 27, active: 20, mos: 2.9 },
  { t: "$1M–$1.5M", sold: 60, avg: 1193301, stl: 98.5, dom: 28, active: 11, mos: 2.2 },
  { t: "$1.5M–$2M", sold: 23, avg: 1681206, stl: 97.2, dom: 30, active: 9, mos: 4.7 },
  { t: "$2M+", sold: 14, avg: 2665357, stl: 93.4, dom: 31, active: 6, mos: 5.1 },
];

// $750K+ closed sales, last 24 months, by MLS subdivision (plats combined where noted).
const SUBS = [
  { name: "Northville Hills Golf Club (incl. East Northville Hills, 4 plats)", n: 16, avg: 1272188, max: 1600000 },
  { name: "Woodlands North & South", n: 13, avg: 950462, max: 1100000 },
  { name: "Kirkway Estates", n: 9, avg: 915111, max: 1100000 },
  { name: "Tuscany Reserve", n: 5, avg: 2934000, max: 3750000 },
  { name: "Bellagio", n: 5, avg: 2210500, max: 3430000 },
  { name: "Maybury Park Estates", n: 5, avg: 1786000, max: 2290000 },
  { name: "Orchard Heights", n: 5, avg: 1265747, max: 1505000 },
  { name: "Woods of Edenderry", n: 4, avg: 1371250, max: 1625000 },
  { name: "Windridge Estates", n: 4, avg: 1126857, max: 1250000 },
  { name: "Brooklane Ridge", n: 5, avg: 852000, max: 935000 },
  { name: "The Cascades of Northville", n: 4, avg: 856249, max: 910000 },
  { name: "Crestwood Manor (City & Township plats)", n: 7, avg: 835214, max: 919000 },
];

const data: GuidePageData = {
  slug: "luxury-homes-in-northville",
  crumbLabel: "Luxury Homes in Northville",
  eyebrow: "Luxury market guide · Northville, MI · MLS data",
  h1: (
    <>
      Luxury homes in <span style={{ color: "var(--s-gold)" }}>Northville, Michigan</span>
    </>
  ),
  h1Text: "Luxury Homes in Northville, MI: Prices, Price History & Neighborhoods (2026)",
  sub: (
    <>
      Northville&rsquo;s $1 million market has quietly quadrupled. Here&rsquo;s what luxury homes actually sell for, how
      fast, in which subdivisions, and how prices have moved since 2019, from MLS sales rather than asking prices.
    </>
  ),
  bullets: [
    "97 sales of $1M+ in 2026 so far, up from 21 in 2019",
    "$1M–$1.5M homes: about 2 months of supply",
    "Subdivision-level sales: golf, gated and estate enclaves",
  ],
  publishedISO: "2026-10-11",
  modifiedISO: "2026-12-11",
  publishedLabel: "October 11, 2026 · updated December 11, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            In the 12 months to December 11, 2026, <strong>179 Northville homes sold for $750,000 or more</strong>{" "}through
            the MLS. Homes between $1 million and $1.5 million averaged <strong>{usd(1193301)}</strong>, closed at{" "}
            <strong>98.5% of their final list price</strong>, and sold in about 28 days. With just 11 on the market, that
            band has about <strong>2.2 months of supply</strong>, a seller&rsquo;s market.
          </p>
          <p>
            The idea that Northville luxury &ldquo;sits for months&rdquo; doesn&rsquo;t match the data. Only above about $1.5
            million does the market loosen, to roughly 5 months of supply, and the 14 sales over $2 million closed at 93.4% of
            list. Under that line, well-priced luxury homes in Northville move about as fast as everything else in town.
          </p>
          <p style={{ fontSize: 13, color: "var(--s-muted)" }}>
            &ldquo;Northville&rdquo; here is the MLS mailing city, which covers both the City of Northville and Northville
            Township. Prices are averages.
          </p>
        </>
      ),
    },
    {
      heading: "Northville house price history, 2019 to 2026",
      body: (
        <>
          <p>
            The average Northville home sale has climbed from about <strong>{usd(475368)}</strong>{" "}in 2019 to{" "}
            <strong>{usd(694298)}</strong>{" "}in 2026, up roughly 46%. The bigger story is the top of the market: sales of $1
            million or more went from 21 in 2019 to 97 in 2026, more than four and a half times as many.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
              <thead>
                <tr>
                  <th style={th}>Year</th>
                  <th style={th}>Homes sold</th>
                  <th style={th}>Average sale</th>
                  <th style={th}>Sale-to-list</th>
                  <th style={th}>Avg. days on market</th>
                  <th style={th}>$1M+ sales</th>
                </tr>
              </thead>
              <tbody>
                {HISTORY.map((r) => (
                  <tr key={r.y}>
                    <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>{r.y}</td>
                    <td style={td}>{r.n}</td>
                    <td style={td}>{usd(r.avg)}</td>
                    <td style={td}>{r.stl}%</td>
                    <td style={td}>{r.dom}</td>
                    <td style={td}>{r.mil}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 13, color: "var(--s-muted)" }}>
            *2026 is January 1 through December 11. Averages shift with the mix of homes sold each year, so read the trend,
            not any single year&rsquo;s change.
          </p>
          <p>
            Two shifts stand out. Sellers routinely got more than asking in 2022 and 2024 (above 100% of list on average), and
            2026 cooled slightly to 98.6% with homes taking longer to sell. And the volume of million-dollar sales has kept
            rising even as the rest of the market flattened, consistent with new construction at The Downs and steady
            demand for the school district.
          </p>
        </>
      ),
    },
    {
      heading: "Northville luxury by price tier",
      body: (
        <>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
              <thead>
                <tr>
                  <th style={th}>Price</th>
                  <th style={th}>Sold (12 mo)</th>
                  <th style={th}>Average sale</th>
                  <th style={th}>Sale-to-list</th>
                  <th style={th}>Days</th>
                  <th style={th}>For sale now</th>
                  <th style={th}>Months of supply</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((r) => (
                  <tr key={r.t}>
                    <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>{r.t}</td>
                    <td style={td}>{r.sold}</td>
                    <td style={td}>{usd(r.avg)}</td>
                    <td style={td}>{r.stl}%</td>
                    <td style={td}>{r.dom}</td>
                    <td style={td}>{r.active}</td>
                    <td style={td}>{r.mos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Months of supply is homes for sale divided by the monthly pace of sales; economists treat roughly 4 to 6 months as
            balanced. By that measure Northville is a seller&rsquo;s market up to about $1.5 million and close to balanced
            above it. Compare the whole metro on our live{" "}
            <a href="/buyers-or-sellers-market-metro-detroit" style={link}>buyer&rsquo;s or seller&rsquo;s market meter</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Where Northville's luxury homes sell: subdivision by subdivision",
      body: (
        <>
          <p>
            These are the subdivisions with at least three MLS sales of $750,000 or more in the last 24 months. Subdivision
            names come from the MLS record; several neighborhoods are recorded as multiple plats, combined here.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
              <thead>
                <tr>
                  <th style={th}>Subdivision</th>
                  <th style={th}>$750K+ sales (24 mo)</th>
                  <th style={th}>Average</th>
                  <th style={th}>Highest</th>
                </tr>
              </thead>
              <tbody>
                {SUBS.map((r) => (
                  <tr key={r.name}>
                    <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600, whiteSpace: "normal" }}>{r.name}</td>
                    <td style={td}>{r.n}</td>
                    <td style={td}>{usd(r.avg)}</td>
                    <td style={td}>{usd(r.max)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10 }}>
            <li>
              <strong>Northville Hills Golf Club</strong>{" "}is the volume leader: 16 sales of $750K+ across its plats, averaging
              about $1.27 million. It&rsquo;s the default choice for buyers who want a golf community; see our{" "}
              <a href="/golf-course-homes-oakland-county" style={link}>golf course homes guide</a>.
            </li>
            <li>
              <strong>Tuscany Reserve</strong>{" "}and <strong>Bellagio</strong>{" "}are the top of the market, averaging about
              $2.9 million and $2.2 million. Both are gated; see our{" "}
              <a href="/gated-communities-oakland-county" style={link}>gated communities guide</a>.
            </li>
            <li>
              <strong>Maybury Park Estates</strong>{" "}borders Maybury State Park and averaged about $1.79 million.
            </li>
            <li>
              <strong>Woodlands, Kirkway Estates, Brooklane Ridge, Cascades and Crestwood Manor</strong>{" "}are where most
              $750K to $1M buyers land.
            </li>
          </ul>
          <p style={{ fontSize: 13, color: "var(--s-muted)" }}>
            Small samples: one or two sales can move a subdivision average a lot. Many luxury sales have no subdivision recorded
            (acreage parcels and custom homes), so this list isn&rsquo;t every luxury sale.
          </p>
        </>
      ),
    },
    {
      heading: "“The Downs”: Northville's defining new development",
      body: (
        <>
          <p>
            The former <strong>Northville Downs</strong>{" "}harness track, which ran from 1944 until 2024, is being redeveloped
            as <strong>&ldquo;The Downs&rdquo;</strong>, a roughly 48-acre mixed-use neighborhood in the heart of town with new
            homes, commercial space, parks and a daylighted stretch of the Rouge River. Toll Brothers has been selling new
            luxury homes there. For buyers who want new construction a walk from a historic downtown, it&rsquo;s one of the
            most significant projects in the region, and it&rsquo;s likely part of why $1M+ sales keep climbing.
          </p>
        </>
      ),
    },
    {
      heading: "Schools, lifestyle & location",
      body: (
        <>
          <p>
            <strong>Northville Public Schools</strong>{" "}is a major draw, rated among the very best in Michigan (Niche 2026:
            A+, around #2 statewide). Add a genuinely <strong>walkable historic downtown</strong>{" "}anchored by the 1925 Marquis
            Theater, <strong>Maybury State Park</strong>, and golf, and you have a rare mix of small-town character and
            amenity. For crime data on Northville and its luxury neighbors, see the{" "}
            <a href="/safest-luxury-communities-near-northville" style={link}>safest luxury communities near Northville</a>. Weighing
            the town next door? Read{" "}
            <a href="/novi-vs-northville" style={link}>Novi vs Northville</a>.
          </p>
          <p style={{ fontSize: 13, color: "var(--s-muted)" }}>
            The City of Northville straddles the Wayne/Oakland county line, while Northville Township is entirely in Wayne
            County; confirm taxes and school assignment for a specific address.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling a Northville luxury home",
      body: (
        <>
          <p>
            <strong>Selling under $1.5 million:</strong>{" "}supply is tight and sellers are getting about 98% to 100% of list.
            Pricing to the subdivision&rsquo;s recent sales, not the city average, is what gets you there. Start with a{" "}
            <a href="/what-is-my-home-worth-northville" style={link}>Northville home value estimate</a>.
          </p>
          <p>
            <strong>Selling above $1.5 million:</strong>{" "}buyers have more choice and negotiate harder (93.4% of list over
            $2M). Condition, presentation and a realistic first price matter most; consider whether a{" "}
            <a href="/off-market-luxury-homes-metro-detroit" style={link}>quiet, off-market approach</a>{" "}fits.
          </p>
          <p>
            <strong>Buying:</strong>{" "}be ready to move quickly under $1.5M, and look for negotiating room at the very top.
            Browse{" "}
            <a href="/homes?location=Northville" style={link}>homes for sale in Northville</a>, read the{" "}
            <a href="/living-in-northville" style={link}>Northville relocation guide</a>, or compare{" "}
            <a href="/luxury-homes-in-novi" style={link}>luxury homes in Novi</a>.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Northville luxury homes: common questions",
  faqs: [
    {
      question: "How much do luxury homes cost in Northville, MI?",
      answer:
        "In the 12 months to December 11, 2026, Northville homes that sold for $750,000 to $1 million averaged about $860,000, $1 million to $1.5 million averaged about $1.19 million, $1.5 million to $2 million averaged about $1.68 million, and the 14 sales over $2 million averaged about $2.67 million, based on Realcomp MLS data for the Northville mailing city.",
    },
    {
      question: "What is the Northville house price history?",
      answer:
        "The average Northville home sale rose from about $475,000 in 2019 to about $694,000 in 2026 (January 1 to December 11), roughly 46%. Sales of $1 million or more grew from 21 in 2019 to 97 in 2026. Figures are MLS averages for the Northville mailing city, which covers the City and Township.",
    },
    {
      question: "Is Northville a buyer's or seller's market for luxury homes?",
      answer:
        "Mostly a seller's market. Homes from $1 million to $1.5 million had about 2.2 months of supply and sold for 98.5% of list in about 28 days. Above $1.5 million the market is closer to balanced, about 5 months of supply, and homes over $2 million sold for 93.4% of list on average.",
    },
    {
      question: "What are the best luxury neighborhoods in Northville?",
      answer:
        "By MLS sales of $750,000 or more in the last two years, Northville Hills Golf Club leads in volume (about $1.27 million average), Tuscany Reserve and Bellagio are the most expensive (about $2.9 million and $2.2 million), and Maybury Park Estates, Woods of Edenderry, Orchard Heights and the Woodlands are other frequent luxury addresses. New construction is underway at The Downs downtown.",
    },
    {
      question: "Are Northville schools good?",
      answer:
        "Yes. Northville Public Schools ranks among the very best in Michigan (Niche 2026: A+, around #2 statewide), and strong schools are a core driver of home demand and value in Northville.",
    },
    {
      question: "What is 'The Downs' in Northville?",
      answer:
        "The Downs is the redevelopment of the former Northville Downs harness racetrack, which operated from 1944 to 2024, into a roughly 48-acre mixed-use neighborhood with new homes, retail, parks and riverfront, with Toll Brothers selling new luxury homes there.",
    },
  ],
  related: [
    { href: "/novi-vs-northville", label: "Novi vs Northville" },
    { href: "/golf-course-homes-oakland-county", label: "Golf course homes in Oakland County" },
    { href: "/living-in-northville", label: "Living in Northville: the relocation guide" },
    { href: "/home-value", label: "What's my home worth? (free valuation)" },
    { href: "/luxury-homes-in-novi", label: "Luxury homes in Novi" },
    { href: "/safest-luxury-communities-near-northville", label: "Safest luxury communities near Northville" },
    { href: "/most-exclusive-neighborhoods-oakland-county", label: "Most exclusive neighborhoods in Oakland County" },
    { href: "/sell-your-home-metro-detroit", label: "Sell your home for more" },
    { href: "/what-is-my-home-worth-northville", label: "What's my Northville home worth?" },
    { href: "/buyers-or-sellers-market-metro-detroit", label: "Buyer's or seller's market? Live city meter" },
  ],
  ctaHeading: "Buying or selling a luxury home in Northville?",
  ctaBody: (
    <>
      We&rsquo;ll pull the actual sales in your subdivision, not the city average, and tell you what your home should list for
      or what a fair offer looks like. Discreet, no pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to a Northville luxury expert" },
  metaTitle: "Northville MI Luxury Homes: Prices, Price History & Top Subdivisions (2026)",
  metaDescription:
    "Northville luxury homes from MLS sales: $1M+ sales up from 21 (2019) to 97 (2026), $1M–$1.5M homes selling at 98.5% of list in 28 days, price history since 2019, and sales by subdivision (Northville Hills, Tuscany Reserve, Maybury Park).",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
