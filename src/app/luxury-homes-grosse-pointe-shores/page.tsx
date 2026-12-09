import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const tableWrap = { overflowX: "auto", border: "1px solid var(--line)", borderRadius: 8, background: "#fff" } as const;
const table = { width: "100%", minWidth: 560, borderCollapse: "collapse", fontSize: 14, textAlign: "left" } as const;
const th = {
  padding: "12px 14px",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  color: "var(--s-muted)",
  borderBottom: "1px solid var(--line)",
} as const;
const td = { padding: "12px 14px", borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;

const market = [
  { measure: "Homes for sale", value: "18", source: "Movoto, Dec 3, 2026" },
  { measure: "Median list price", value: "$899,999 (up 10.5% year over year)", source: "Movoto, Dec 3, 2026" },
  { measure: "Median list price per sq ft", value: "$258", source: "Movoto, Dec 3, 2026" },
  { measure: "Median days on market", value: "65", source: "Movoto, Dec 3, 2026" },
  { measure: "Median house or condo value", value: "Over $1,000,000", source: "City-Data (Census-based), 2024" },
];

const data: GuidePageData = {
  slug: "luxury-homes-grosse-pointe-shores",
  crumbLabel: "Luxury Homes in Grosse Pointe Shores",
  eyebrow: "Luxury neighborhood guide · Grosse Pointe Shores, MI · 2026",
  h1: (
    <>
      Luxury Homes in <span style={{ color: "var(--s-gold)" }}>Grosse Pointe Shores</span>
    </>
  ),
  h1Text: "Luxury Homes in Grosse Pointe Shores, MI (2026): Lake Shore Road, Prices & the County Line",
  sub: (
    <>
      Grosse Pointe Shores is the least populated and most lake-focused of the five Pointes: a little over one square mile of
      land, most of it facing Lake St. Clair. Here is what sets it apart, what Lake Shore Road waterfront is really about,
      and the Wayne and Macomb county line every buyer should check.
    </>
  ),
  bullets: [
    "Only 1.11 sq mi of land; 94% of the city is lake",
    "Split between Wayne and Macomb counties (and two school districts)",
    "Median list price $899,999 and 18 homes for sale, Dec 2026",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Grosse Pointe Shores is a small lakefront city of about <strong>2,647 residents</strong>{" "}(2020 Census) on
            Lake St. Clair, northeast of Detroit. It covers 19.08 square miles, but only <strong>1.11 square miles is
            land</strong>; the rest is water. It is the only one of the five Grosse Pointes that does not border Detroit,
            and it&rsquo;s home to the Edsel &amp; Eleanor Ford House and the Grosse Pointe Yacht Club.
          </p>
          <p>
            For a luxury buyer, two things matter most here. First, <strong>Lake Shore Road</strong>: the waterfront estates
            along it are some of the most valuable homes in Metro Detroit. Second, <strong>the county line</strong>: most of
            the Shores is in Wayne County and served by Grosse Pointe Public Schools, but a small northern section is in
            Macomb County and served by South Lake Schools. Two homes a few blocks apart can have different schools and
            different tax bills.
          </p>
          <p style={note}>
            Sources: U.S. Census 2020 and land area via Wikipedia, &ldquo;Grosse Pointe Shores, Michigan&rdquo; (reviewed
            December 2026).
          </p>
        </>
      ),
    },
    {
      heading: "How the Shores differs from the other four Pointes",
      body: (
        <>
          <p>
            The five Grosse Pointes share a name, a lakefront, and (mostly) a school system, but they buy very differently.
            Our{" "}
            <a href="/luxury-homes-in-grosse-pointe" style={link}>guide to all five Grosse Pointes</a>{" "}compares them side
            by side. What&rsquo;s specific to the Shores:
          </p>
          <ul style={list}>
            <li>
              <strong>It&rsquo;s almost all residential.</strong>{" "}There&rsquo;s no downtown like the Village in Grosse
              Pointe City or the Hill in the Farms. Buyers here trade walk-to-shops convenience for quiet streets and the
              lake.
            </li>
            <li>
              <strong>It&rsquo;s tiny.</strong>{" "}With about 1.11 square miles of land, the Shores has a small housing stock.
              Movoto showed just 18 homes for sale on December 3, 2026. A thin market means pricing depends heavily on the
              handful of recent comparable sales, and one unusual sale can swing the averages.
            </li>
            <li>
              <strong>It doesn&rsquo;t border Detroit.</strong>{" "}Its neighbors are Grosse Pointe Woods, Grosse Pointe
              Farms, St. Clair Shores, and the lake.
            </li>
            <li>
              <strong>It sits in two counties.</strong>{" "}No other Pointe has this split. More on why it matters below.
            </li>
            <li>
              <strong>The homes skew single-family and owner-occupied.</strong>{" "}NeighborhoodScout reports a higher share of
              single-family detached homes than 98.7% of U.S. neighborhoods.
            </li>
          </ul>
          <p style={note}>
            Sources: Wikipedia (Census 2020 data); Movoto market trends (December 3, 2026); NeighborhoodScout (reviewed
            December 2026).
          </p>
        </>
      ),
    },
    {
      heading: "Lake Shore Road: the waterfront estates",
      body: (
        <>
          <p>
            Lake Shore Road is the main road through the Shores and follows the shoreline of Lake St. Clair. The homes on
            its lake side are the trophy tier of the Grosse Pointe market: large estates with direct water frontage,
            views across the lake, and in many cases private docks or boat wells. The road&rsquo;s best-known address is
            the <strong>Edsel &amp; Eleanor Ford House</strong>{" "}at 1100 Lake Shore Road, an 87-acre estate completed in
            1928, designed by architect Albert Kahn with landscape by Jens Jensen. It was named a National Historic
            Landmark on October 31, 2016, and is open to the public.
          </p>
          <p>Value on the lake side of Lake Shore Road comes down to a handful of things:</p>
          <ul style={list}>
            <li>
              <strong>Frontage and lot depth.</strong>{" "}Wider frontage and a deeper lot (more room between the road and
              the house, and between the house and the water) command a premium.
            </li>
            <li>
              <strong>The seawall.</strong>{" "}Lake St. Clair water levels rise and fall over the years. A sound breakwall is
              a must; a failing one is a five- or six-figure line item. Ask for its age, any engineering reports, and
              permits.
            </li>
            <li>
              <strong>Boat access.</strong>{" "}A private dock or protected boat well adds real value for boaters. If the home
              doesn&rsquo;t have one, Shores residents can use the city&rsquo;s residents-only Osius Park marina (see
              below).
            </li>
            <li>
              <strong>Flood zone and insurance.</strong>{" "}Check the FEMA flood map for the parcel and get an insurance quote
              before you write an offer. It affects carrying cost and, if you finance, lender requirements.
            </li>
            <li>
              <strong>Condition and pedigree.</strong>{" "}Many Lake Shore Road homes are older estates. A restored home with
              updated systems sells differently from one that needs a full renovation, even on the same frontage.
            </li>
          </ul>
          <p>
            Homes on the land side of Lake Shore Road and on the side streets cost less than true waterfront but still
            carry the Shores address and lake views from some lots. For a wider look at waterfront along this lake, see
            our{" "}
            <a href="/lake-st-clair-waterfront-homes" style={link}>Lake St. Clair waterfront homes guide</a>, which covers
            open-lake versus canal frontage.
          </p>
          <p style={note}>
            Sources: Ford House (fordhouse.org, address, acreage, completion year, landmark status); Wikipedia, &ldquo;Edsel
            and Eleanor Ford House&rdquo; (architect, landscape architect, landmark date), reviewed December 2026. We
            don&rsquo;t publish asking prices for individual estates; ask us for current waterfront comparables.
          </p>
        </>
      ),
    },
    {
      heading: "The county line: Wayne vs. Macomb",
      body: (
        <>
          <p>
            Most of Grosse Pointe Shores is in <strong>Wayne County</strong>, in the northeast corner of the county. A
            small northern section is in <strong>Macomb County</strong>. This split is the single most important thing to
            check on any Shores address, because it changes three things:
          </p>
          <ul style={list}>
            <li>
              <strong>Schools.</strong>{" "}The Wayne County portion is served by the Grosse Pointe Public School System. The
              Macomb County portion is served by South Lake Schools. If a specific district matters to you, confirm it for
              the exact parcel with the district before you make an offer, not from a listing description.
            </li>
            <li>
              <strong>Property taxes.</strong>{" "}County and school millages differ between the two sides, so two homes with
              the same taxable value can have different bills. Ask for the parcel&rsquo;s actual summer and winter tax bills
              and remember that the bill will reset after you buy (see the next section).
            </li>
            <li>
              <strong>Records and services.</strong>{" "}Deeds, county services, and some assessment records are handled by
              the county the home sits in. Your title company will know, but it&rsquo;s good to know too.
            </li>
          </ul>
          <p>
            For sellers in the Macomb section, this cuts both ways: some buyers specifically want Grosse Pointe schools and
            will discount the home, while others are drawn by the Shores address and lake access at a lower price. Pricing
            needs comparables from the same side of the line.
          </p>
          <p style={note}>
            Source: Wikipedia, &ldquo;Grosse Pointe Shores, Michigan&rdquo; (county split and school districts), reviewed
            December 2026. School boundaries can change; verify with the district.
          </p>
        </>
      ),
    },
    {
      heading: "Prices and the market right now",
      body: (
        <>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Measure</th>
                  <th style={th}>Figure</th>
                  <th style={th}>Source</th>
                </tr>
              </thead>
              <tbody>
                {market.map((m) => (
                  <tr key={m.measure}>
                    <td style={{ ...td, fontWeight: 600 }}>{m.measure}</td>
                    <td style={td}>{m.value}</td>
                    <td style={td}>{m.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The two sources measure different things, which is why they don&rsquo;t match. Movoto&rsquo;s figure is the
            median <strong>asking price</strong>{" "}of homes listed right now; City-Data&rsquo;s figure is a Census-based
            estimate of what all homes are worth, and Census value brackets top out at &ldquo;$1,000,000 or more,&rdquo; so
            it can&rsquo;t show how far above $1 million the typical home is. Both agree the Shores sits at the top of the
            Metro Detroit market. With only 18 homes listed, the mix of what&rsquo;s for sale (a few waterfront estates
            versus mostly side-street homes) moves these numbers a lot.
          </p>
          <p>
            For context against other top addresses, see{" "}
            <a href="/most-expensive-neighborhoods-metro-detroit" style={link}>
              the richest and most expensive neighborhoods in Metro Detroit
            </a>{" "}
            and{" "}
            <a href="/richest-neighborhoods-in-detroit" style={link}>the richest neighborhoods inside Detroit</a>.
          </p>
          <p style={note}>
            Sources: Movoto market trends for Grosse Pointe Shores (December 3, 2026); City-Data (2024 estimate). Figures
            are approximate.
          </p>
        </>
      ),
    },
    {
      heading: "Osius Park and resident perks",
      body: (
        <>
          <p>
            Living in the Shores comes with access to <strong>Osius Park</strong>, an 8.3-acre, residents-only park on the
            lake. The city lists an updated marina with docks for boats and yachts, plus tennis and pickleball courts, a
            basketball court, a swimming pool and wading pool, playscapes, pavilions, picnic areas, lockers, and showers.
            Harbor well fees are set each year; the 2026 schedule is available from the city&rsquo;s harbormaster.
          </p>
          <p>
            For a buyer who wants to boat but doesn&rsquo;t need (or can&rsquo;t find) direct waterfront, a side-street home
            plus an Osius Park harbor well can be a far less expensive way to live on the lake.
          </p>
          <p style={note}>
            Source: City of Grosse Pointe Shores, Parks &amp; Harbor (gpshoresmi.gov), reviewed December 2026. Well
            availability and fees are set by the city.
          </p>
        </>
      ),
    },
    {
      heading: "Taxes and carrying costs to plan for",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Uncapping.</strong>{" "}Michigan caps a home&rsquo;s taxable value while the owner keeps it, then resets
              it to half of market value the year after it sells. On a long-held Shores home, the seller&rsquo;s tax bill
              can be far below what yours will be. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}estimates the
              new bill.
            </li>
            <li>
              <strong>Two bills a year.</strong>{" "}The city collects summer taxes due July 1 (no penalty through September
              14) and winter taxes due December 1 (no penalty through February 15).
            </li>
            <li>
              <strong>Second home?</strong>{" "}If the Shores home won&rsquo;t be your primary residence, you won&rsquo;t get
              the Principal Residence Exemption, and the school operating millage applies in full.
            </li>
            <li>
              <strong>Waterfront upkeep.</strong>{" "}Seawall maintenance, dock work, and flood insurance are real line items
              on lakefront homes. Budget for them alongside taxes.
            </li>
          </ul>
          <p style={note}>
            Sources: City of Grosse Pointe Shores Treasury &amp; Taxes (due dates), reviewed December 2026; Michigan General
            Property Tax Act (uncapping). We don&rsquo;t publish millage rates here; ask for the parcel&rsquo;s current
            bills.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Grosse Pointe Shores",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run brokerage based in Troy, in Oakland County, and we
            represent luxury buyers and sellers across Metro Detroit, including the Grosse Pointes. Broker-owner Sundus
            Lewis has been selling homes since 2003, with more than $100 million closed and a 5.0-star rating across 110+
            Google reviews.
          </p>
          <ul style={list}>
            <li>
              <strong>Buyers:</strong>{" "}we confirm the county, school district, flood zone, and real tax bill for any
              address before you offer, and we pull the waterfront comparables that matter (frontage, seawall, boat access).
            </li>
            <li>
              <strong>Sellers:</strong>{" "}in a market this thin, pricing is everything. We price against same-side,
              same-frontage sales and can market discreetly. See how{" "}
              <a href="/off-market-luxury-homes-metro-detroit" style={link}>private and off-market sales</a>{" "}work.
            </li>
          </ul>
          <p>
            Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: U.S. Census 2020 and area data via Wikipedia; Ford House; City of Grosse Pointe Shores; Movoto (December
            3, 2026); City-Data (2024); NeighborhoodScout. Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Grosse Pointe Shores luxury homes: common questions",
  faqs: [
    {
      question: "How much does a home cost in Grosse Pointe Shores, MI?",
      answer:
        "On December 3, 2026, Movoto showed 18 homes for sale with a median list price of $899,999 and a median of $258 per square foot. City-Data's Census-based estimate puts the median home value at over $1,000,000 (2024). Direct Lake St. Clair waterfront on Lake Shore Road sells well above the median.",
    },
    {
      question: "Is Grosse Pointe Shores in Wayne County or Macomb County?",
      answer:
        "Both. Most of Grosse Pointe Shores is in Wayne County, and a small northern section is in Macomb County. It's the only Grosse Pointe split between two counties, so always confirm the county for a specific address.",
    },
    {
      question: "What school district serves Grosse Pointe Shores?",
      answer:
        "The Wayne County portion is served by Grosse Pointe Public Schools. The small Macomb County portion is served by South Lake Schools. Verify the district for the exact parcel with the school district before you buy.",
    },
    {
      question: "Is Grosse Pointe Shores the same as Grosse Pointe?",
      answer:
        "No. There are five separate cities: Grosse Pointe, Grosse Pointe Park, Grosse Pointe Farms, Grosse Pointe Woods, and Grosse Pointe Shores. The Shores has the fewest residents (about 2,647 in 2020), is the only one that doesn't border Detroit, and the only one split between Wayne and Macomb counties.",
    },
    {
      question: "Can Grosse Pointe Shores residents keep a boat in the city?",
      answer:
        "Yes. Osius Park is an 8.3-acre, residents-only park with a marina that has docks for boats and yachts. Harbor well fees are set each year by the city, so check current availability and pricing with the harbormaster.",
    },
    {
      question: "What should I check before buying a Lake Shore Road home?",
      answer:
        "Confirm the county and school district, the FEMA flood zone and an insurance quote, the age and condition of the seawall, any dock or boat well permits, and the real property tax bill after uncapping. Waterfront comparables should match frontage and condition, not just square footage.",
    },
  ],
  related: [
    { href: "/luxury-homes-grosse-pointe-park", label: "Luxury homes in Grosse Pointe Park" },
    { href: "/luxury-homes-grosse-pointe-farms", label: "Luxury homes in Grosse Pointe Farms" },
    { href: "/luxury-homes-in-grosse-pointe", label: "Luxury homes in the five Grosse Pointes" },
    { href: "/lake-st-clair-waterfront-homes", label: "Lake St. Clair waterfront homes" },
    { href: "/most-expensive-neighborhoods-metro-detroit", label: "Richest & most expensive neighborhoods" },
    { href: "/richest-neighborhoods-in-detroit", label: "Richest neighborhoods in Detroit" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/off-market-luxury-homes-metro-detroit", label: "Off-market luxury homes" },
  ],
  ctaHeading: "Buying or selling in Grosse Pointe Shores?",
  ctaBody: (
    <>
      We&rsquo;ll confirm the county, schools, and real tax bill for any address and pull the waterfront comparables that
      actually match. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free home valuation" },
  metaTitle: "Luxury Homes in Grosse Pointe Shores, MI (2026): Lake Shore Road & Prices",
  metaDescription:
    "Grosse Pointe Shores luxury guide: Lake Shore Road waterfront estates, the Wayne vs. Macomb county line (Grosse Pointe vs. South Lake schools), Dec 2026 prices ($899,999 median list), Osius Park marina, and taxes.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
