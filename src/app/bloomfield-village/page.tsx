import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;

const data: GuidePageData = {
  slug: "bloomfield-village",
  crumbLabel: "Bloomfield Village",
  eyebrow: "Luxury neighborhood guide · Bloomfield Township, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Bloomfield Village</span>, Michigan: homes, prices &amp; schools
    </>
  ),
  h1Text: "Bloomfield Village, MI (2026): Homes, Prices, Schools & What Makes It Unique",
  sub: (
    <>
      Bloomfield Village is a square mile of about 1,000 homes between Birmingham and Bloomfield Hills, with its own
      police, a century of building rules, and Birmingham schools. Here is what it is, what homes cost, and what buyers
      should know.
    </>
  ),
  bullets: [
    "~1,000 homes in about 1 square mile",
    "Median value ~$1.05M (NeighborhoodScout)",
    "Its own police & volunteer fire department",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Bloomfield Village</strong>{" "}is a private residential community inside{" "}
            <strong>Bloomfield Township</strong>, not a city or village government. It runs from Quarton Road south to
            Maple Road and from Lahser Road east to the City of Birmingham, about one square mile with{" "}
            <strong>nearly 1,000 homes</strong>. NeighborhoodScout puts its median home value at about{" "}
            <strong>$1,048,341</strong>, higher than 98.2% of Michigan neighborhoods, and the area is served by{" "}
            <strong>Birmingham Public Schools</strong>.
          </p>
          <p>
            What makes it different is the <strong>Bloomfield Village Association</strong>, which enforces recorded
            building rules and funds the Village&rsquo;s own police, paid for through a special assessment on residents&rsquo;
            tax bills.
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
              <strong>1924:</strong>{" "}Judson Bradway established Bloomfield Village as a non-political community within
              Bloomfield Township. Early homes rose on the former Hupp Farm, with about 60 homes by 1928 and 167 by 1929.
            </li>
            <li>
              <strong>1942:</strong>{" "}residents incorporated the Bloomfield Village Protective Association, a World War II
              civil-defense group for police and fire protection.
            </li>
            <li>
              <strong>1966:</strong>{" "}it became the Bloomfield Village Association, which now enforces the Village&rsquo;s
              recorded building and use restrictions through a 12-member board of trustees.
            </li>
          </ul>
          <p style={note}>Sources: Bloomfield Village Association; Bloomfield Historical Society.</p>
        </>
      ),
    },
    {
      heading: "Homes and prices",
      body: (
        <>
          <p>
            Village homes are mostly large single-family houses built between 1940 and 1969, with some older homes from
            the Village&rsquo;s first decades. NeighborhoodScout&rsquo;s figures:
          </p>
          <ul style={list}>
            <li><strong>Median home value:</strong>{" "}about $1,048,341, higher than 98.2% of Michigan neighborhoods and 88.6% of U.S. neighborhoods</li>
            <li><strong>Average rent:</strong>{" "}about $3,412 a month, for the few homes that rent</li>
            <li><strong>Income:</strong>{" "}among the top 15% highest-income neighborhoods in America</li>
            <li><strong>Education:</strong>{" "}85.8% of adults hold a bachelor&rsquo;s degree or higher</li>
          </ul>
          <p>
            For comparison, the wider Bloomfield Township market had a median list price of about $1,022,497 in late
            November 2026 (Movoto, 49 listings). With only around 1,000 homes, the Village usually has very few listings
            at any time.{" "}
            <a href="/homes?location=Bloomfield%20Hills" style={link}>See current Bloomfield-area listings</a>.
          </p>
          <p style={note}>
            NeighborhoodScout figures are estimates and update periodically; a recent snapshot of the same page showed a
            higher median, so treat the figure as approximate.
          </p>
        </>
      ),
    },
    {
      heading: "Village rules: what the Association controls",
      body: (
        <>
          <p>
            Buying in Bloomfield Village means buying into its building and use restrictions. The Association reviews
            exterior plans, and its architectural guidelines include features such as <strong>rear-entrance garages</strong>,
            which is part of why the streets look the way they do. Before you plan an addition, new garage, or teardown,
            review the restrictions and the Association&rsquo;s approval process.
          </p>
        </>
      ),
    },
    {
      heading: "Police, fire, and property taxes",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Its own police:</strong>{" "}Bloomfield Village Police provide dedicated service to residents, and a
              volunteer fire department supplements Bloomfield Township Fire, with part-time paramedic lieutenants on duty
              during the day.
            </li>
            <li>
              <strong>The cost:</strong>{" "}Village homeowners pay a <strong>1.5090-mill</strong>{" "}Bloomfield Village Police &amp;
              Fire special assessment on the winter tax bill.
            </li>
            <li>
              <strong>Total millage:</strong>{" "}for 2025, a Village home in the Birmingham school district paid about{" "}
              <strong>38.6964 mills</strong>{" "}as a primary residence (52.0758 non-homestead), versus 37.1874 for other
              township homes in the same district.
            </li>
          </ul>
          <p>
            Remember that Michigan resets a home&rsquo;s taxable value the year after it sells. On a $1 million Village
            home at 38.6964 mills, the uncapped bill would be roughly $19,350 a year. Run your own numbers in our{" "}
            <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
          </p>
          <p style={note}>Sources: Bloomfield Village Association; Bloomfield Township 2025 summer and winter tax-rate tables.</p>
        </>
      ),
    },
    {
      heading: "Schools and location",
      body: (
        <>
          <p>
            Bloomfield Village is in <strong>Birmingham Public Schools</strong>, rated A+ by Niche, so buyers here get
            Birmingham schools with a Bloomfield address. Confirm the elementary assignment for any specific home. The
            Village&rsquo;s eastern edge meets the City of Birmingham, so much of it is a short drive or bike ride to
            downtown Birmingham&rsquo;s restaurants and shops. See{" "}
            <a href="/homes-in-birmingham-public-schools" style={link}>homes in Birmingham Public Schools</a>{" "}and our{" "}
            <a href="/best-neighborhoods-in-birmingham" style={link}>best Birmingham neighborhoods</a>{" "}guide.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Bloomfield Village",
      body: (
        <>
          <p>
            With so few homes trading each year, pricing in the Village depends on a handful of recent sales, lot size,
            and condition, so online estimates can miss badly. Buyers do best by watching the Village for months and
            moving quickly; sellers do best with a valuation built on the Village&rsquo;s own comparable sales.
          </p>
          <p>
            Real Estate Market Center has sold homes across Oakland County since 2003, with more than $100 million closed
            and a 5.0-star rating across 110+ Google reviews.{" "}
            <a href="/home-value" style={link}>Get a free valuation</a>{" "}or compare nearby{" "}
            <a href="/quarton-lake-estates-birmingham" style={link}>Quarton Lake Estates</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Bloomfield Village Association (history, boundaries, services); Bloomfield Historical Society;
            NeighborhoodScout; Movoto (November 29, 2026); Bloomfield Township Treasurer 2025 tax-rate tables; Niche.
            Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Bloomfield Village: common questions",
  faqs: [
    {
      question: "Where is Bloomfield Village, Michigan?",
      answer:
        "Bloomfield Village is in Bloomfield Township, Oakland County, between Birmingham and Bloomfield Hills. It runs from Quarton Road south to Maple Road and from Lahser Road east to the City of Birmingham, about one square mile with nearly 1,000 homes.",
    },
    {
      question: "Is Bloomfield Village a city?",
      answer:
        "No. Bloomfield Village is a non-political residential community established in 1924 within Bloomfield Township. The Bloomfield Village Association enforces its building and use restrictions, but the township provides government services.",
    },
    {
      question: "How much are homes in Bloomfield Village?",
      answer:
        "NeighborhoodScout puts the median home value in Bloomfield Village at about $1,048,341, higher than 98.2% of Michigan neighborhoods. Most homes are large single-family houses built between 1940 and 1969. Few homes are listed at any one time.",
    },
    {
      question: "What school district is Bloomfield Village in?",
      answer:
        "Bloomfield Village is in Birmingham Public Schools, which Niche rates A+. Confirm the elementary school assignment for a specific address.",
    },
    {
      question: "Does Bloomfield Village have its own police?",
      answer:
        "Yes. Bloomfield Village Police provide dedicated service to residents, and a volunteer fire department supplements Bloomfield Township Fire. Homeowners pay a 1.5090-mill Bloomfield Village Police & Fire special assessment on the winter tax bill.",
    },
    {
      question: "What are property taxes in Bloomfield Village?",
      answer:
        "For 2025, a Bloomfield Village home in the Birmingham school district paid a total of about 38.6964 mills as a primary residence and 52.0758 mills as a non-homestead property, including the Village police and fire assessment. On a newly purchased $1 million home, that is roughly $19,350 a year after uncapping.",
    },
  ],
  related: [
    { href: "/wing-lake-homes-bloomfield", label: "Wing Lake homes, Bloomfield" },
    { href: "/luxury-homes-in-bloomfield-hills", label: "Luxury homes in Bloomfield Hills" },
    { href: "/bloomfield-hills-vs-bloomfield-township", label: "Bloomfield Hills vs. Bloomfield Township" },
    { href: "/quarton-lake-estates-birmingham", label: "Quarton Lake Estates" },
    { href: "/homes-in-birmingham-public-schools", label: "Homes in Birmingham Public Schools" },
    { href: "/homes-near-cranbrook", label: "Homes near Cranbrook" },
  ],
  ctaHeading: "Looking in Bloomfield Village?",
  ctaBody: (
    <>
      Tell us your street, size, and budget. We&rsquo;ll watch the Village for you, pull the real comparable sales, and
      walk you through the Association rules before you offer. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to a Bloomfield expert" },
  metaTitle: "Bloomfield Village, MI (2026): Homes, Prices, Schools & Taxes",
  metaDescription:
    "Bloomfield Village, MI: ~1,000 homes between Birmingham and Bloomfield Hills, median value ~$1.05M, Birmingham schools, its own police (1.509-mill assessment), Association building rules, and 2025 tax rates.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
