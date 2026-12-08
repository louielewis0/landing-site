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

const lakeFacts = [
  { fact: "Surface area", a: "495.5 acres", b: "506 acres" },
  { fact: "Maximum depth", a: "80 feet", b: "80 feet" },
  { fact: "Average depth", a: "Not listed", b: "16 feet" },
  { fact: "Shoreline", a: "Not listed", b: "About 10 miles" },
  { fact: "Public access", a: "DNR boat launch, north side", b: "1 public ramp, no permit needed" },
];

const frontage = [
  {
    type: "Main-lake frontage",
    what: "Open water, long views, sunsets depending on the shore",
    watch: "More wake and weekend traffic; seawall condition matters",
  },
  {
    type: "Bridged island (Bellevue or Park)",
    what: "Island living with a road home, year-round",
    watch: "Bellevue Bridge clearance is about 9.6 feet; check your boat height",
  },
  {
    type: "Canal-front",
    what: "Calmer water, protected docking, often lower prices",
    watch: "Narrow water, depth, and no big-lake view; confirm boat access to the main lake",
  },
  {
    type: "Lake-access or deeded access",
    what: "Lake life without waterfront prices",
    watch: "Read the deed or association rules on docks and moorings",
  },
];

const data: GuidePageData = {
  slug: "lake-orion-lakefront-homes",
  crumbLabel: "Lake Orion Lakefront Homes",
  eyebrow: "Lakefront guide · Lake Orion, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Lake Orion</span>{" "}lakefront homes: islands, canals &amp; prices
    </>
  ),
  h1Text: "Lake Orion Lakefront Homes (2026): Islands, Canals, Prices & What Buyers Should Know",
  sub: (
    <>
      Lake Orion is a roughly 500-acre all-sports lake with ten named islands, dredged canals, and a historic village on
      its shore. Here is how the lake works, what waterfront costs, and why an island lot, a canal lot, and a main-lake
      lot are three different purchases.
    </>
  ),
  bullets: [
    "About 495 to 506 acres, up to 80 feet deep",
    "10 named islands; Bellevue & Park are bridged",
    "Lake listings $310K to $3.99M (Dec 2026)",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Lake Orion is one of the largest all-sports lakes in northern Oakland County: about{" "}
            <strong>495.5 acres</strong>{" "}by Wikipedia&rsquo;s figure (506 acres by LakeHomes.com), up to{" "}
            <strong>80 feet deep</strong>, and the eighth-largest lake by area in the county. It sits in Orion
            Township, with the historic Village of Lake Orion on its shore. In December 2026, about 22 lakefront homes
            were listed, from <strong>$310,000 to $3,990,000</strong>.
          </p>
          <p>
            What makes it different from most Oakland County lakes is its geography. The lake was built up from smaller
            lakes after Paint Creek was dammed in the 1830s, and canals were later dredged to add waterfront lots. So
            &ldquo;Lake Orion lakefront&rdquo; can mean a main-lake home with open views, a home on a bridged island, or
            a quieter canal lot. Those three sell at very different prices, and the differences are easy to miss in a
            listing photo.
          </p>
        </>
      ),
    },
    {
      heading: "The lake by the numbers",
      body: (
        <>
          <p>Sources disagree slightly on size, so here are both:</p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Fact</th>
                  <th style={th}>Wikipedia</th>
                  <th style={th}>LakeHomes.com</th>
                </tr>
              </thead>
              <tbody>
                {lakeFacts.map((r) => (
                  <tr key={r.fact}>
                    <td style={{ ...td, fontWeight: 600 }}>{r.fact}</td>
                    <td style={td}>{r.a}</td>
                    <td style={td}>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Lake Orion (Michigan)&rdquo;; LakeHomes.com Lake Orion page. Both reviewed
            December 3, 2026. The acreage gap likely comes from how canals and bays are counted.
          </p>
          <p>
            It&rsquo;s an all-sports lake. Motorboats, waterskiing, tubing, wakeboarding, and personal watercraft are
            allowed, and the Michigan DNR runs a public boat launch on the north side. That public access is why summer
            weekends are busier here than on private lakes like Upper Straits or Pine Lake, and it&rsquo;s worth
            factoring in if you want a quiet dock. See how it compares with other lakes in our{" "}
            <a href="/oakland-county-lakefront-homes" style={link}>Oakland County lakefront guide</a>.
          </p>
        </>
      ),
    },
    {
      heading: "The islands: Lake Orion's signature",
      body: (
        <>
          <p>Wikipedia lists ten named islands, and they fall into two groups:</p>
          <ul style={list}>
            <li>
              <strong>Bridged islands with year-round homes:</strong>{" "}Bellevue Island and Park Island connect to the
              mainland by bridges, so you can drive home in January. The Bellevue Bridge has a clearance of about 9.6
              feet, which matters if you own a tall pontoon or a boat with a tower.
            </li>
            <li>
              <strong>Water-access islands:</strong>{" "}Victoria (the third-largest), Sweet&rsquo;s Island (home of the
              Lake Orion Boat Club), Romance, Preston, Dot, Armada, and others are reached only by boat.
            </li>
          </ul>
          <p>
            Park Island has a long history. In the early 1900s Lake Orion was a summer resort served by the Michigan
            Central Railroad (from 1872) and an interurban line (1899 to 1931), and Park Island ran an amusement park
            with a wooden roller coaster called &ldquo;The Thriller,&rdquo; a carousel, and bathhouses until 1955. The
            old rail line south to Rochester is now the Paint Creek Trail.
          </p>
          <p style={note}>Source: Wikipedia, &ldquo;Lake Orion (Michigan)&rdquo; and &ldquo;Lake Orion, Michigan,&rdquo; reviewed December 2026.</p>
        </>
      ),
    },
    {
      heading: "Main lake, island, or canal: how to compare lots",
      body: (
        <>
          <p>
            This is the most useful thing to understand before you shop. Two homes a few hundred yards apart can differ
            by hundreds of thousands of dollars because of where they touch the water.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Frontage type</th>
                  <th style={th}>What you get</th>
                  <th style={th}>What to check</th>
                </tr>
              </thead>
              <tbody>
                {frontage.map((f) => (
                  <tr key={f.type}>
                    <td style={{ ...td, fontWeight: 600 }}>{f.type}</td>
                    <td style={td}>{f.what}</td>
                    <td style={td}>{f.watch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>General guidance from our brokerage experience. Every lot is different; ask for frontage, depth, and seawall details on each listing.</p>
          <p>
            <strong>Our take:</strong>{" "}price waterfront by the foot of frontage and the quality of the water at the
            dock, not by the house alone. A modest home on deep, open main-lake frontage can hold value better than a
            larger home on a shallow canal. When we compare Lake Orion homes for clients, we pull sales of the same
            frontage type, not just the same zip code.
          </p>
        </>
      ),
    },
    {
      heading: "What Lake Orion waterfront costs (December 2026)",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Lakefront listings:</strong>{" "}about 22 homes on the lake were listed, totaling about $26.1
              million, with prices from <strong>$310,000 to $3,990,000</strong>{" "}(LakeHomes.com, December 3, 2026).
            </li>
            <li>
              <strong>The wider Lake Orion market:</strong>{" "}Movoto reports a median home price of{" "}
              <strong>$475,000</strong>, up 9.2% year over year, at $221 per square foot, with homes taking about 88
              days to sell versus 44 a year earlier (updated December 3, 2026).
            </li>
            <li>
              <strong>Realcomp MLS, live:</strong>{" "}120 homes for sale in the Lake Orion postal area with an average
              list price of $551,148 and an average of 84 days on market (December 3, 2026). That covers the whole
              mailing area, not just the lake.
            </li>
          </ul>
          <p style={note}>
            Sources: LakeHomes.com and Movoto (December 3, 2026); market statistics compiled by Real Estate Market
            Center from Realcomp II Ltd. data, active listings and asking prices, not closed sales. Information deemed
            reliable but not guaranteed. Sources measure different areas, so their numbers won&rsquo;t match.
          </p>
          <p>
            What the numbers mean: homes are sitting about twice as long as last year, which gives buyers more room to
            negotiate and means sellers need to price on frontage-matched comparables from day one. Browse current{" "}
            <a href="/homes?location=Lake%20Orion" style={link}>Lake Orion homes for sale</a>, or get a{" "}
            <a href="/home-value" style={link}>free valuation</a>{" "}of your lake home.
          </p>
        </>
      ),
    },
    {
      heading: "Village of Lake Orion vs. Orion Township",
      body: (
        <>
          <p>
            The lake sits inside both. The <strong>Village of Lake Orion</strong>{" "}is a small home-rule village (2,876
            people in 2020, about 1.3 square miles, incorporated 1859) with a walkable downtown on the lake&rsquo;s
            south side. It is part of <strong>Orion Township</strong>, a much larger charter township of 38,206 people
            (2020) with more than 4,200 acres of parks and open space, 42 lakes larger than five acres, and Bald
            Mountain Recreation Area.
          </p>
          <ul style={list}>
            <li>
              <strong>Taxes and services differ.</strong>{" "}Village homes pay village taxes on top of township and
              school taxes and get village services. Check the parcel&rsquo;s millage before you budget, and remember
              Michigan uncaps taxable value the year after a sale. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}shows the
              jump.
            </li>
            <li>
              <strong>Schools:</strong>{" "}most of the township is in Lake Orion Community Schools, but parts fall in
              Pontiac, Clarkston, Rochester, and Oxford districts. Verify the district by address, not by mailing city.
            </li>
            <li>
              <strong>Other lakes:</strong>{" "}Orion Township also includes Square Lake and Elkhorn Lake, among others,
              if you want a smaller or quieter lake in the same area.
            </li>
          </ul>
          <p style={note}>Sources: Wikipedia, &ldquo;Lake Orion, Michigan&rdquo; and &ldquo;Orion Township, Michigan&rdquo; (2020 Census), reviewed December 2026.</p>
        </>
      ),
    },
    {
      heading: "Before you buy on the water",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Seawalls and docks:</strong>{" "}replacing or building a seawall, dock, or boat lift on an inland
              lake in Michigan usually needs a permit from the state (EGLE, under the Inland Lakes and Streams rules)
              and sometimes local approval. Ask for the seawall&rsquo;s age and any permits, and budget for repair if
              it&rsquo;s leaning or cracked.
            </li>
            <li>
              <strong>Water depth at the dock:</strong>{" "}with an average depth around 16 feet but shallow canals and
              bays, depth at your dock varies a lot. Visit in late summer when levels are lower.
            </li>
            <li>
              <strong>Bridge and boat height:</strong>{" "}if the home is on or behind Bellevue Island, measure your boat
              against the bridge clearance.
            </li>
            <li>
              <strong>Flood zone and insurance:</strong>{" "}check the FEMA flood map and get an insurance quote before
              you remove contingencies.
            </li>
            <li>
              <strong>Septic or sewer:</strong>{" "}confirm which serves the home; older cottages converted to year-round
              use deserve a closer inspection.
            </li>
            <li>
              <strong>Winter:</strong>{" "}docks usually come out in fall, and ice conditions change every year. Never
              assume ice is safe.
            </li>
          </ul>
          <p style={note}>General information. Confirm permit requirements with Michigan EGLE and Orion Township or the Village before any shoreline work.</p>
        </>
      ),
    },
    {
      heading: "Lake Orion vs. nearby lake towns",
      body: (
        <>
          <p>
            Lake Orion buyers often also look at Clarkston&rsquo;s lakes and golf communities and at the City of
            Rochester&rsquo;s walkable downtown. Lake Orion offers a big all-sports lake and island living at lower
            prices than the Bloomfield and West Bloomfield private lakes; the trade is more public boat traffic. Compare
            with our guides to{" "}
            <a href="/luxury-homes-in-clarkston" style={link}>luxury homes in Clarkston</a>,{" "}
            <a href="/luxury-homes-in-rochester" style={link}>luxury homes in Rochester</a>, and the full{" "}
            <a href="/metro-detroit-lake-living-guide" style={link}>Metro Detroit lake living guide</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling on Lake Orion with us",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run Oakland County brokerage that has helped lakefront
            buyers and sellers since 2003, with more than $100 million closed and a 5.0-star rating across 110+ Google
            reviews. Broker-owner Sundus Lewis prices waterfront the way buyers actually shop it: by frontage type,
            water depth, and view.
          </p>
          <ul style={list}>
            <li>Sellers: a valuation built on frontage-matched sales, not zip-code averages.</li>
            <li>Buyers: help comparing island, canal, and main-lake lots, plus a seawall and permit checklist.</li>
            <li>Live listings straight from the Realcomp MLS.</li>
          </ul>
          <p>
            Start with a <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Wikipedia (Lake Orion lake, village, and township articles, 2020 Census); LakeHomes.com; Movoto;
            Realcomp II Ltd. All reviewed December 3, 2026. Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Lake Orion lakefront homes: common questions",
  faqs: [
    {
      question: "How big is Lake Orion in Michigan?",
      answer:
        "About 495.5 acres according to Wikipedia, or 506 acres according to LakeHomes.com, with a maximum depth of 80 feet. LakeHomes.com lists about 10 miles of shoreline and an average depth of about 16 feet. It is the eighth-largest lake by area in Oakland County.",
    },
    {
      question: "How much do lakefront homes on Lake Orion cost?",
      answer:
        "In December 2026, about 22 lakefront homes were listed on Lake Orion, priced from $310,000 to $3,990,000 (LakeHomes.com). Canal-front homes generally list for less than main-lake and island homes, so compare sales of the same frontage type.",
    },
    {
      question: "Is Lake Orion an all-sports lake?",
      answer:
        "Yes. Motorboats, waterskiing, tubing, wakeboarding, and personal watercraft are allowed, and the Michigan DNR runs a public boat launch on the north side of the lake, so summer weekends can be busy.",
    },
    {
      question: "Can you live year-round on a Lake Orion island?",
      answer:
        "Yes, on Bellevue Island and Park Island, which are connected to the mainland by bridges and have year-round homes. Most other named islands, such as Victoria and Sweet's Island, are reached only by boat.",
    },
    {
      question: "What school district serves Lake Orion?",
      answer:
        "Most of Orion Township, including the Village of Lake Orion, is served by Lake Orion Community Schools. Parts of the township fall in the Pontiac, Clarkston, Rochester, and Oxford districts, so verify the district for each address.",
    },
    {
      question: "Do I need a permit to build a seawall or dock on Lake Orion?",
      answer:
        "Usually, yes. Most seawall, dock, and shoreline work on Michigan inland lakes needs a permit from the state environmental agency (EGLE), and local rules may also apply. Confirm with EGLE and the township or village before starting work.",
    },
  ],
  related: [
    { href: "/lakeville-lake-homes", label: "Lakeville Lake homes, Addison Twp" },
    { href: "/oakland-county-lakefront-homes", label: "Oakland County lakefront homes" },
    { href: "/metro-detroit-lake-living-guide", label: "Metro Detroit lake living guide" },
    { href: "/luxury-homes-in-clarkston", label: "Luxury homes in Clarkston" },
    { href: "/luxury-homes-in-rochester", label: "Luxury homes in Rochester" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/home-value", label: "What's my home worth? (free valuation)" },
  ],
  ctaHeading: "Thinking about Lake Orion waterfront?",
  ctaBody: (
    <>
      We&rsquo;ll compare island, canal, and main-lake homes side by side, or price your lake home on frontage-matched
      sales. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free lake home valuation" },
  metaTitle: "Lake Orion Lakefront Homes (2026): Islands, Canals & Prices",
  metaDescription:
    "Lake Orion, MI lakefront guide: 495 to 506 acres, 80 ft deep, 10 islands (Bellevue & Park bridged), canal vs main-lake lots, Dec 2026 listings $310K to $3.99M, schools, seawall permits.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
