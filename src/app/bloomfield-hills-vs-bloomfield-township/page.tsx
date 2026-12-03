import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const th = { padding: "10px 12px", borderBottom: "2px solid var(--line)", fontWeight: 700 } as const;
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;

const rows: [string, string, string][] = [
  ["Government", "City (incorporated 1932)", "Charter township (established 1827)"],
  ["Population (2020 Census)", "4,460", "44,253"],
  ["Size", "5.04 sq mi", "24.63 sq mi of land"],
  ["Home value", "Median value ~$1,077,468 (NeighborhoodScout, Q1 2026)", "Median list price ~$1,022,497 (Movoto, Nov 2026, 49 listings)"],
  ["2025 total millage, primary home", "35.9981 mills", "36.5911 (Bloomfield Hills Schools) to 37.1874 (Birmingham Schools)"],
  ["Police & fire", "Integrated Department of Public Safety (cross-trained police, fire & EMS)", "Separate township police and fire departments"],
  ["Schools", "Mostly Bloomfield Hills Schools; southern portion Birmingham", "Mostly Bloomfield Hills Schools; southeast corner and western edges Birmingham"],
  ["Mailing address", "Bloomfield Hills", "Bloomfield Hills (48301, 48302, 48304) or Birmingham (48009)"],
];

const data: GuidePageData = {
  slug: "bloomfield-hills-vs-bloomfield-township",
  crumbLabel: "Bloomfield Hills vs. Bloomfield Township",
  eyebrow: "Comparison guide · Oakland County, MI · 2026",
  h1: (
    <>
      Bloomfield Hills vs. <span style={{ color: "var(--s-gold)" }}>Bloomfield Township</span>
    </>
  ),
  h1Text: "Bloomfield Hills vs. Bloomfield Township (2026): The Difference, Taxes, Schools & Prices",
  sub: (
    <>
      Most homes with a &ldquo;Bloomfield Hills&rdquo; address aren&rsquo;t in the City of Bloomfield Hills at all. Here
      is how the small city and the much larger township differ on government, taxes, schools, safety, and price, with
      every figure sourced.
    </>
  ),
  bullets: [
    "City: 4,460 people · Township: 44,253",
    "Same mailing address, different governments",
    "2025 millage and schools compared",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            The <strong>City of Bloomfield Hills</strong>{" "}is a small city of about <strong>4,460 residents</strong>{" "}on 5
            square miles. <strong>Bloomfield Township</strong>{" "}is a separate charter township of about{" "}
            <strong>44,253 residents</strong>{" "}that wraps around it. Many township homes use a Bloomfield Hills mailing
            address (ZIP codes 48301, 48302, and 48304), which is why the two are constantly confused.
          </p>
          <p>
            Both are among Metro Detroit&rsquo;s most expensive places, both are mostly in Bloomfield Hills Schools, and
            their property tax rates are close. The real differences are government and services, the size and type of
            lots, and which school district a specific street falls in.
          </p>
        </>
      ),
    },
    {
      heading: "Side by side",
      body: (
        <>
          <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "#fff" }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 13.5, textAlign: "left" }}>
              <caption style={{ position: "absolute", left: -9999 }}>
                City of Bloomfield Hills compared with Bloomfield Township
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={th}></th>
                  <th scope="col" style={th}>City of Bloomfield Hills</th>
                  <th scope="col" style={th}>Bloomfield Township</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" style={{ ...td, fontWeight: 700, whiteSpace: "nowrap" }}>{r[0]}</th>
                    <td style={td}>{r[1]}</td>
                    <td style={td}>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: U.S. Census 2020 via Wikipedia; NeighborhoodScout (Q1 2026); Movoto (November 29, 2026); City of
            Bloomfield Hills 2025 millage rates; Bloomfield Township 2025 summer and winter tax-rate tables; City of
            Bloomfield Hills Public Safety. The two home-value figures use different measures (estimated value vs. list
            price), so compare them loosely.
          </p>
        </>
      ),
    },
    {
      heading: "Why the addresses are confusing",
      body: (
        <>
          <p>
            The U.S. Postal Service assigns Bloomfield Hills ZIP codes to large parts of Bloomfield Township, and some of
            the township near Birmingham uses Birmingham&rsquo;s 48009. So a listing that says &ldquo;Bloomfield Hills&rdquo;
            may be in the city or the township. Online price averages for &ldquo;Bloomfield Hills&rdquo; often blend both,
            which is why they can look lower than you&rsquo;d expect for an estate city. Always check the municipality on
            the tax record.
          </p>
        </>
      ),
    },
    {
      heading: "Property taxes: closer than people think",
      body: (
        <>
          <p>
            For 2025, a primary residence paid <strong>35.9981 mills</strong>{" "}in the City of Bloomfield Hills and{" "}
            <strong>36.5911 mills</strong>{" "}in the township&rsquo;s Bloomfield Hills Schools area, or{" "}
            <strong>37.1874 mills</strong>{" "}in its Birmingham Schools area. Inside Bloomfield Village, a special police and
            fire assessment brings the township total to 38.6964.
          </p>
          <ul style={list}>
            <li>On a newly purchased $1 million home in the city: about $17,999 a year.</li>
            <li>In the township (Bloomfield Hills Schools): about $18,296 a year.</li>
            <li>In the township (Birmingham Schools): about $18,594 a year.</li>
          </ul>
          <p>
            Those estimates assume Michigan&rsquo;s reset to full taxable value the year after a sale. Second homes and
            rentals pay roughly 13 to 14 mills more. Try any price in our{" "}
            <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Services and safety",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>City:</strong>{" "}an integrated Department of Public Safety, created in the 1970s, with cross-trained
              officers who handle police, fire, and EMS. NeighborhoodScout&rsquo;s 2024 data shows 1.13 violent and 5.85
              property crimes per 1,000 residents.
            </li>
            <li>
              <strong>Township:</strong>{" "}separate police and fire departments, and within Bloomfield Village, the
              Village&rsquo;s own police. We could not find a comparable crime index for the township as a whole.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Which one fits you?",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Choose the city</strong>{" "}for the estate setting around Cranbrook, larger wooded lots, and a small-city government. See{" "}
              <a href="/homes-near-cranbrook" style={link}>homes near Cranbrook</a>.
            </li>
            <li>
              <strong>Choose the township</strong>{" "}for more choice: lake neighborhoods, golf communities like Wabeek,
              established subdivisions, and{" "}
              <a href="/bloomfield-village" style={link}>Bloomfield Village</a>{" "}with Birmingham schools.
            </li>
            <li>
              <strong>Either way, verify the school district</strong>{" "}street by street. Both are split between Bloomfield
              Hills Schools and Birmingham Public Schools.
            </li>
          </ul>
          <p>
            Real Estate Market Center has sold homes across Oakland County since 2003, with more than $100 million closed
            and a 5.0-star rating across 110+ Google reviews. Compare with our{" "}
            <a href="/west-bloomfield-vs-bloomfield-hills" style={link}>West Bloomfield vs. Bloomfield Hills</a>{" "}and{" "}
            <a href="/birmingham-vs-bloomfield-hills" style={link}>Birmingham vs. Bloomfield Hills</a>{" "}guides.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Bloomfield Hills vs. Bloomfield Township: common questions",
  faqs: [
    {
      question: "Is Bloomfield Township the same as Bloomfield Hills?",
      answer:
        "No. The City of Bloomfield Hills is a small city of about 4,460 residents, while Bloomfield Township is a separate charter township of about 44,253 residents surrounding it. Many township homes use a Bloomfield Hills mailing address (48301, 48302, 48304), which causes the confusion.",
    },
    {
      question: "Which has higher property taxes, Bloomfield Hills or Bloomfield Township?",
      answer:
        "They are close. For 2025, a primary residence paid 35.9981 mills in the City of Bloomfield Hills, 36.5911 mills in the township's Bloomfield Hills Schools area, and 37.1874 mills in its Birmingham Schools area. On a newly purchased $1 million home, that is roughly $18,000 to $18,600 a year.",
    },
    {
      question: "How do I know if a home is in the city or the township?",
      answer:
        "Check the municipality on the property's tax record or the assessor's site, not the mailing address. A Bloomfield Hills ZIP code doesn't mean the home is in the City of Bloomfield Hills.",
    },
    {
      question: "What schools serve Bloomfield Hills and Bloomfield Township?",
      answer:
        "Both are mostly in Bloomfield Hills Schools. The city's southern portion and the township's southeast corner and western edges are in Birmingham Public Schools. Confirm the district for each specific address.",
    },
    {
      question: "Which is more expensive?",
      answer:
        "Both are among Metro Detroit's priciest places. NeighborhoodScout puts the city's median home value near $1,077,468 (Q1 2026), and Movoto showed a township median list price near $1,022,497 in November 2026. The two figures use different measures, and prices vary widely by neighborhood.",
    },
  ],
  related: [
    { href: "/wing-lake-homes-bloomfield", label: "Wing Lake homes, Bloomfield" },
    { href: "/luxury-homes-in-bloomfield-hills", label: "Luxury homes in Bloomfield Hills" },
    { href: "/bloomfield-village", label: "Bloomfield Village" },
    { href: "/homes-near-cranbrook", label: "Homes near Cranbrook" },
    { href: "/west-bloomfield-vs-bloomfield-hills", label: "West Bloomfield vs. Bloomfield Hills" },
    { href: "/homes-in-the-bloomfield-hills-school-district", label: "Bloomfield Hills School District homes" },
    { href: "/what-is-my-home-worth-bloomfield-hills", label: "What's my Bloomfield Hills home worth?" },
  ],
  ctaHeading: "Buying in the Bloomfields?",
  ctaBody: (
    <>
      Tell us your must-haves and we&rsquo;ll confirm the municipality, school district, and real tax number for every
      home you consider. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to a Bloomfield expert" },
  metaTitle: "Bloomfield Hills vs. Bloomfield Township (2026): Taxes, Schools & Prices",
  metaDescription:
    "Bloomfield Hills vs. Bloomfield Township, explained: city of 4,460 vs. township of 44,253, same mailing address, 2025 millage (35.9981 vs. 36.59–37.19), police and fire, school districts, and home values.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
