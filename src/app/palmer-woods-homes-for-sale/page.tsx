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

const priceRows = [
  { measure: "Median home value (Sherwood Forest / Palmer Woods)", figure: "$545,075", source: "NeighborhoodScout, viewed Dec 2026" },
  { measure: "Same measure, earlier snapshot", figure: "$538,339", source: "NeighborhoodScout, Nov 2026" },
  { measure: "Median sale price (recent closed sales)", figure: "$800,000", source: "Neighborhoods.com, viewed Dec 2026" },
  { measure: "Recent closed-price range", figure: "$540,000 to $1,500,000", source: "Neighborhoods.com" },
  { measure: "Asking-price range of listings shown", figure: "$650,000 to $7,000,000", source: "Neighborhoods.com" },
  { measure: "Average price per square foot", figure: "about $185", source: "Neighborhoods.com" },
];

const data: GuidePageData = {
  slug: "palmer-woods-homes-for-sale",
  crumbLabel: "Palmer Woods Homes for Sale",
  eyebrow: "Luxury neighborhood guide · Detroit, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Palmer Woods</span>{" "}Homes for Sale: Prices, History &amp; What to Know
    </>
  ),
  h1Text: "Palmer Woods Homes for Sale (2026): Prices, History & What Buyers Should Know",
  sub: (
    <>
      Palmer Woods is Detroit&rsquo;s estate neighborhood: about 300 period homes on curving, wooded streets north of
      Seven Mile Road, including the only Frank Lloyd Wright house in the city. Here is what homes cost, how the
      neighborhood came to be, and the one historic-district fact many buyers get wrong.
    </>
  ),
  bullets: [
    "About 295 to 300 homes on 188 acres",
    "Recent median sale price about $800,000 (Neighborhoods.com)",
    "National Register since 1983, but not a local Detroit historic district",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Palmer Woods</strong>{" "}is a historic neighborhood of about <strong>295 to 300 homes on 188
            acres</strong>{" "}in northwest Detroit, bounded by Seven Mile Road, Woodward Avenue, and Strathcona Drive. Most
            homes were built between <strong>1917 and 1929</strong>, mainly in the Tudor Revival and Colonial Revival
            styles, on streets laid out by landscape architect Ossian Cole Simonds.
          </p>
          <p>
            Recent closed sales have a median of about <strong>$800,000</strong>{" "}and have ranged from roughly $540,000
            to $1.5 million, while listings have asked from $650,000 to $7 million (Neighborhoods.com). NeighborhoodScout
            estimates a median value of about $545,075 for the combined Sherwood Forest / Palmer Woods area.
          </p>
          <p>
            The fact buyers most often get wrong: Palmer Woods is on the <strong>National Register of Historic
            Places</strong>{" "}(since August 11, 1983), but as of the Palmer Woods Association&rsquo;s 2025 report it is{" "}
            <strong>not a City of Detroit local historic district</strong>. That affects what you can change on the
            outside of the house. Details below.
          </p>
        </>
      ),
    },
    {
      heading: "A short history",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>1883:</strong>{" "}Senator Thomas W. Palmer donated more than 100 acres to Detroit as public parkland,
              today&rsquo;s Palmer Park, just south of the neighborhood.
            </li>
            <li>
              <strong>1915:</strong>{" "}two years after Palmer&rsquo;s death, land north of the park was sold to developer{" "}
              <strong>Charles W. Burton</strong>, who planned a 188-acre residential subdivision.
            </li>
            <li>
              <strong>The layout:</strong>{" "}Burton hired <strong>Ossian Cole Simonds</strong>, who designed curving
              avenues that broke from Detroit&rsquo;s street grid. Streets carry English names such as Gloucester,
              Balmoral, and Cumberland.
            </li>
            <li>
              <strong>1920s:</strong>{" "}former Detroit mayor Frank Couzens built 14 homes in the neighborhood, and
              industrial families including the Fishers and Briggses built here.
            </li>
            <li>
              <strong>1938:</strong>{" "}the Michigan Horticultural Society gave Palmer Woods its Award of Merit as the
              finest platted subdivision in the state.
            </li>
            <li>
              <strong>1983:</strong>{" "}the Palmer Woods Historic District was listed on the National Register of
              Historic Places (August 11, 1983).
            </li>
            <li>
              <strong>2015:</strong>{" "}the neighborhood marked its centennial, and its archives went to the University of
              Detroit Mercy library.
            </li>
          </ul>
          <p style={note}>
            Sources: Palmer Woods Association (history page); Wikipedia, Palmer Woods Historic District; Detroit
            Historical Society, Encyclopedia of Detroit. All reviewed December 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Architecture and the famous homes",
      body: (
        <>
          <p>
            Tudor Revival dominates, with the details that define it: twisted chimney stacks, half-timbering, slate
            roofs, and heraldic stained glass. Homes range from an average of about 2,000 square feet to true mansions.
            Architects who worked here include Frank Lloyd Wright, Minoru Yamasaki, Albert Kahn, C. Howard Crane, Clarence
            E. Day, Alvin E. Harley, Richard H. Marr, William Kuni, Herbert and Frances Schmitz, and the Boston firm
            Maginnis &amp; Walsh.
          </p>
          <ul style={list}>
            <li>
              <strong>The Bishop&rsquo;s residence (1925):</strong>{" "}a 62-room Tudor Revival mansion designed by Maginnis
              &amp; Walsh as the residence of Detroit&rsquo;s Catholic bishop. Sources disagree on its size: Wikipedia
              lists about 40,000 square feet and calls it the largest home in Detroit, while the Detroit Historical
              Society describes a 62-room, 35,000-square-foot mansion.
            </li>
            <li>
              <strong>The Fisher homes:</strong>{" "}William Fisher&rsquo;s house at 1791 Wellesley Drive (about 35,000
              square feet, per Wikipedia) and Alfred J. Fisher&rsquo;s mansion at 1771 Balmoral Drive, both built by
              members of the Fisher Body family.
            </li>
            <li>
              <strong>The Dorothy H. Turkel House (1956):</strong>{" "}at 2760 West Seven Mile Road, the only Frank Lloyd
              Wright building in the City of Detroit. It is a rare two-story Usonian design. Owners who bought it in 2006
              completed a restoration in 2010 at a reported cost of about $1 million.
            </li>
          </ul>
          <p style={note}>
            Sources: Palmer Woods Association; Wikipedia (Palmer Woods Historic District; Turkel House); Detroit
            Historical Society. Square-footage figures for the largest homes vary by source.
          </p>
        </>
      ),
    },
    {
      heading: "Homes and prices",
      body: (
        <>
          <p>
            Palmer Woods trades slowly. With about 300 homes, only a handful sell in a typical year, so every price
            figure below rests on a small sample. Here is what the public sources show:
          </p>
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
                {priceRows.map((r) => (
                  <tr key={r.measure}>
                    <td style={td}>{r.measure}</td>
                    <td style={{ ...td, fontWeight: 600 }}>{r.figure}</td>
                    <td style={td}>{r.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            NeighborhoodScout values are modeled estimates for a combined area that includes Sherwood Forest, which is
            why they run below Palmer Woods sale prices. Neighborhoods.com figures reflect the listings and closed sales
            it showed in December 2026. Movoto showed no active Palmer Woods listings and no trend data at the same time.
          </p>
          <p>
            Two things stand out. First, price per square foot is modest for homes of this scale (about $185), because
            buyers price in the upkeep of century-old slate, copper, plaster, and leaded glass. Second, the spread is
            enormous: a restored 5,000-square-foot Tudor and an estate that needs a full mechanical update can sit on the
            same street with very different values. NeighborhoodScout reports that 97.9% of homes in the area are
            free-standing single-family houses, most built before 1940.
          </p>
          <p>
            See what is available now in{" "}
            <a href="/homes?location=Detroit" style={link}>Detroit listings</a>, or compare Palmer Woods with the
            city&rsquo;s other top neighborhoods in our guide to the{" "}
            <a href="/richest-neighborhoods-in-detroit" style={link}>richest neighborhoods in Detroit</a>, where Palmer
            Woods ranks first by Census median household income ($148,533, ACS 2020 to 2024; Wikipedia cites $155,917 for
            2020).
          </p>
        </>
      ),
    },
    {
      heading: "National Register vs. local historic district: what you can change",
      body: (
        <>
          <p>
            This is the most useful thing to understand before you buy here, and many listings blur it.
          </p>
          <ul style={list}>
            <li>
              <strong>National Register listing (Palmer Woods has it):</strong>{" "}a federal recognition of historic
              significance. For a private owner using private money, listing on the National Register generally does not
              restrict what you do to your own house. It can matter for federal historic tax credits, which apply to
              income-producing buildings.
            </li>
            <li>
              <strong>Local historic district (Palmer Woods does not have it, as of 2025):</strong>{" "}in Detroit, local
              districts are designated by City Council and overseen by the{" "}
              <strong>Historic District Commission</strong>, whose staff review building permit applications for all
              exterior changes. Owners need a Certificate of Appropriateness before work such as new windows, roofing, or
              additions. Detroit neighborhoods such as Indian Village and Boston-Edison are local districts.
            </li>
            <li>
              <strong>Where it stands:</strong>{" "}the Palmer Woods Association&rsquo;s February 2025 community report
              states that Palmer Woods &ldquo;is not listed as a historically designated neighborhood within the City of
              Detroit.&rdquo; The board has studied the question since late 2023 and held a special meeting on it in June
              2025, without reaching a conclusion in its report. Designation would require a city study and a City
              Council vote.
            </li>
          </ul>
          <p>
            <strong>What it means for you:</strong>{" "}today, exterior projects go through normal City of Detroit permits,
            not Historic District Commission review. If the neighborhood pursues local designation, that could change.
            Buyers planning major exterior work should check the current status with the Association and the city before
            closing. Sellers can point to the National Register listing as a mark of quality without implying limits that
            don&rsquo;t exist.
          </p>
          <p style={note}>
            Sources: Palmer Woods Association, Community Report on Historic Designation (published February 21, 2025,
            updated March 18, 2025) and Historic Designation page; City of Detroit Historic District Commission; National
            Park Service, National Register of Historic Places. Status can change; verify before relying on it.
          </p>
        </>
      ),
    },
    {
      heading: "Living in Palmer Woods",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>An active association.</strong>{" "}The Palmer Woods Association runs home and garden tours
              (including a 2026 Holiday Home Tour), a Music in Homes concert series, social events, and family programs.
            </li>
            <li>
              <strong>Palmer Park next door.</strong>{" "}At Woodward and Seven Mile, the park offers tennis courts, a splash
              park, a playground, a lake, and wooded trails, with free programming.
            </li>
            <li>
              <strong>The setting.</strong>{" "}Mature trees, deep lots, and curving streets give the neighborhood a
              suburban-estate feel inside the city, with Woodward Avenue running to downtown Detroit and north to Ferndale,
              Royal Oak, and Birmingham.
            </li>
          </ul>
          <p style={note}>Source: Palmer Woods Association (about and events pages), reviewed December 2026.</p>
        </>
      ),
    },
    {
      heading: "Costs to plan for",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Detroit city income tax:</strong>{" "}residents pay <strong>2.4%</strong>{" "}on income; nonresidents
              who work in the city pay 1.2% (City of Detroit). This applies to residents whether or not they work in
              Detroit, so factor it in if you&rsquo;re moving from a suburb.
            </li>
            <li>
              <strong>Property tax resets when you buy.</strong>{" "}As anywhere in Michigan, a home&rsquo;s taxable value
              uncaps the year after a sale and resets to half its market value, so the seller&rsquo;s bill is not your
              bill. Pull the parcel&rsquo;s current millage and run it through our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>.
            </li>
            <li>
              <strong>Upkeep of period homes:</strong>{" "}slate and tile roofs, copper gutters, steam or boiler heat,
              plaster walls, and leaded-glass windows cost more to maintain than modern materials. Hire inspectors who know
              older homes, and consider a sewer scope and a chimney inspection.
            </li>
            <li>
              <strong>Association dues:</strong>{" "}a listing on Neighborhoods.com showed an association fee of about $495.
              Confirm the current amount and what it covers with the Association.
            </li>
          </ul>
          <p style={note}>
            Sources: City of Detroit Income Tax Information; Michigan General Property Tax Act (uncapping);
            Neighborhoods.com. Not tax advice.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Palmer Woods",
      body: (
        <>
          <p>
            With so few sales and such different homes, automated estimates often miss badly here. Buyers do best by
            watching the neighborhood for months, viewing homes on the Association&rsquo;s tours, and moving quickly when
            the right house appears. Sellers do best with a valuation built from hand-picked comparable sales and a
            marketing plan that reaches buyers across Metro Detroit, not just inside the city.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run brokerage that has helped Metro Detroit buyers and
            sellers since 2003, with more than $100 million closed and a 5.0-star rating across 110+ Google reviews.
            Broker-owner Sundus Lewis has 20+ years of experience pricing unusual and high-end homes.{" "}
            <a href="/home-value" style={link}>Get a free valuation</a>, or compare other historic estate areas such as{" "}
            <a href="/luxury-homes-in-grosse-pointe" style={link}>Grosse Pointe</a>{" "}and the{" "}
            <a href="/most-expensive-neighborhoods-metro-detroit" style={link}>most expensive neighborhoods in Metro
            Detroit</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Palmer Woods Association; Wikipedia; Detroit Historical Society; City of Detroit; National Park
            Service; NeighborhoodScout; Neighborhoods.com; Movoto. Figures are approximate and reviewed December 2026.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Palmer Woods: common questions",
  faqs: [
    {
      question: "How much do homes in Palmer Woods cost?",
      answer:
        "Recent closed sales in Palmer Woods have a median of about $800,000 and have ranged from roughly $540,000 to $1.5 million, while listings have asked from $650,000 to $7 million (Neighborhoods.com, December 2026). NeighborhoodScout estimates a median value of about $545,075 for the combined Sherwood Forest / Palmer Woods area. Sales are infrequent, so recent comparable sales matter more than any average.",
    },
    {
      question: "Is Palmer Woods a historic district?",
      answer:
        "Palmer Woods is on the National Register of Historic Places, listed August 11, 1983. As of the Palmer Woods Association's 2025 report, it is not a City of Detroit local historic district, so exterior changes are not reviewed by the Historic District Commission. The Association has been studying local designation since late 2023, so check the current status before you buy.",
    },
    {
      question: "How many homes are in Palmer Woods?",
      answer:
        "About 295 to 300 homes on 188 acres, bounded by Seven Mile Road, Woodward Avenue, and Strathcona Drive in northwest Detroit. Most were built between 1917 and 1929.",
    },
    {
      question: "Is there a Frank Lloyd Wright house in Palmer Woods?",
      answer:
        "Yes. The Dorothy H. Turkel House at 2760 West Seven Mile Road, completed in 1956, is the only Frank Lloyd Wright building in the City of Detroit. It is a rare two-story Usonian design and was restored between 2006 and 2010.",
    },
    {
      question: "Do Palmer Woods residents pay Detroit city income tax?",
      answer:
        "Yes. Detroit residents pay a 2.4% city income tax whether or not they work in the city; nonresidents who work in Detroit pay 1.2%. Factor this into your budget if you're moving from a suburb without a city income tax.",
    },
    {
      question: "What is the largest home in Palmer Woods?",
      answer:
        "The 62-room Tudor Revival mansion built in 1925 as the residence of Detroit's Catholic bishop. Wikipedia lists it at about 40,000 square feet and calls it the largest home in Detroit; the Detroit Historical Society describes it as 35,000 square feet.",
    },
  ],
  related: [
    { href: "/indian-village-detroit-homes", label: "Indian Village homes, Detroit" },
    { href: "/richest-neighborhoods-in-detroit", label: "Richest neighborhoods in Detroit" },
    { href: "/most-expensive-neighborhoods-metro-detroit", label: "Most expensive neighborhoods in Metro Detroit" },
    { href: "/luxury-homes-in-grosse-pointe", label: "Luxury homes in Grosse Pointe" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/home-value", label: "What's my home worth? (free valuation)" },
  ],
  ctaHeading: "Buying or selling in Palmer Woods?",
  ctaBody: (
    <>
      We&rsquo;ll price a Palmer Woods home from the neighborhood&rsquo;s own sales, not an algorithm, and market it to
      buyers across Metro Detroit. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free valuation" },
  metaTitle: "Palmer Woods Homes for Sale (2026): Prices, History & Rules",
  metaDescription:
    "Palmer Woods, Detroit: about 300 historic homes on 188 acres, recent median sale ~$800K, the Frank Lloyd Wright Turkel House, and why National Register listing isn't the same as a local historic district.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
