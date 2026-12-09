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

const lakes = [
  { lake: "Upper Straits Lake", size: "323 acres", depth: "98 ft max", access: "Private", where: "West Bloomfield Twp & Orchard Lake Village" },
  { lake: "Orchard Lake", size: "about 790 acres", depth: "n/a", access: "All-sports", where: "Orchard Lake Village" },
  { lake: "Cass Lake", size: "about 1,280 acres", depth: "about 123 ft max", access: "Public, all-sports", where: "Waterford, West Bloomfield, Orchard Lake & Keego Harbor" },
];

const data: GuidePageData = {
  slug: "upper-straits-lake-homes",
  crumbLabel: "Upper Straits Lake Homes",
  eyebrow: "Lake guide · West Bloomfield & Orchard Lake, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Upper Straits Lake</span> homes: prices, rules &amp; which side to buy
    </>
  ),
  h1Text: "Upper Straits Lake Homes for Sale (2026): Prices, Lake Facts & Which Side to Buy",
  sub: (
    <>
      Upper Straits is a private, 323-acre lake shared by West Bloomfield Township and Orchard Lake Village. It is
      smaller and quieter than Cass or Orchard Lake, and frontage rarely comes up. Here is what the lake is like, what
      homes cost, and why the side of the lake you buy on matters more than most buyers expect.
    </>
  ),
  bullets: [
    "323 acres, up to 98 feet deep, private",
    "Shoreline split between two municipalities",
    "Court-set lake level, paid for by lake owners",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Upper Straits Lake</strong>{" "}is a private, roughly 323-acre lake with a maximum depth of about 98
            feet, in western Oakland County. Its shoreline is split between <strong>West Bloomfield Township</strong>{" "}
            and the <strong>City of Orchard Lake Village</strong>. Listings tied to the lake in December 2026 ran from
            about $250,000 (lake-access and smaller parcels) to about $17 million for estate frontage.
          </p>
          <p>
            The detail most buyers miss: two homes on the same lake can sit in <strong>different cities</strong>, with
            different property-tax rates, police, and zoning, and, depending on the parcel, different school districts.
            West Bloomfield Township alone is served by seven school districts, more than any other community in Oakland
            County. Check the parcel before you fall in love with the view.
          </p>
        </>
      ),
    },
    {
      heading: "The lake at a glance",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Size and depth:</strong>{" "}about 323 acres, with a maximum depth of about 98 feet, one of the
              deeper lakes in the area. Deep water generally means clearer, cooler water and fewer weed problems than
              shallow lakes, though conditions vary by bay.
            </li>
            <li>
              <strong>Private lake:</strong>{" "}Upper Straits is a private lake with an active lake association. Lake
              listing sites report four boat ramps and one ski course on the lake; boating rules are published by the
              association, so confirm current rules for wake sports, personal watercraft, and hours before you buy.
            </li>
            <li>
              <strong>Fishing:</strong>{" "}largemouth bass, black crappie, and northern pike are among the species
              reported.
            </li>
            <li>
              <strong>Community events:</strong>{" "}the lake association has hosted summer traditions such as Music on the
              Lake, Fireworks on the Lake, and sandbar volleyball.
            </li>
            <li>
              <strong>Part of the Straits chain:</strong>{" "}Upper Straits sits beside Middle and Lower Straits Lakes in
              West Bloomfield. The lake-level control structure sits on the west end, between Middle and Upper Straits.
            </li>
          </ul>
          <p style={note}>
            Sources: LakeHomes.com, Upper Straits Lake profile (reviewed December 3, 2026); LakeHouse.com lake profile
            (December 2026). Rules change; confirm with the lake association.
          </p>
        </>
      ),
    },
    {
      heading: "How Upper Straits compares with its neighbors",
      body: (
        <>
          <p>
            Buyers shopping Upper Straits usually also look at Orchard Lake and Cass Lake, a few minutes away. The
            tradeoff is simple: Upper Straits is smaller, private, and quieter; Cass is the county&rsquo;s biggest
            all-sports lake with a public launch and more boat traffic; Orchard Lake has the historic estates and Apple
            Island.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Lake</th>
                  <th style={th}>Size</th>
                  <th style={th}>Depth</th>
                  <th style={th}>Access</th>
                  <th style={th}>Municipality</th>
                </tr>
              </thead>
              <tbody>
                {lakes.map((l) => (
                  <tr key={l.lake}>
                    <td style={{ ...td, fontWeight: 600 }}>{l.lake}</td>
                    <td style={td}>{l.size}</td>
                    <td style={td}>{l.depth}</td>
                    <td style={td}>{l.access}</td>
                    <td style={td}>{l.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: LakeHomes.com (Upper Straits, December 2026); our{" "}
            <a href="/luxury-homes-in-orchard-lake" style={link}>Orchard Lake guide</a>{" "}and{" "}
            <a href="/luxury-homes-cass-lake" style={link}>Cass Lake guide</a>{" "}for those lakes. Approximate.
          </p>
        </>
      ),
    },
    {
      heading: "Which side of the lake: West Bloomfield or Orchard Lake Village?",
      body: (
        <>
          <p>
            This is the question that separates a good Upper Straits purchase from a surprise. The lake crosses a city
            line, and each side comes with its own local government.
          </p>
          <ul style={list}>
            <li>
              <strong>Orchard Lake Village side.</strong>{" "}Orchard Lake Village is a small city of 2,238 people (2020
              Census) covering about 4.12 square miles, roughly 41% of it water. It was incorporated as a village in 1928
              and became a city in 1964. Orchard Lake, Cass Lake, and Upper Straits Lake are all within or partly within
              its limits. Almost all of the city is in the <strong>West Bloomfield School District</strong>; one portion
              is in Walled Lake Consolidated Schools.
            </li>
            <li>
              <strong>West Bloomfield Township side.</strong>{" "}West Bloomfield Township has 65,888 residents (2020
              Census) and about 3.9 square miles of water. It is served by <strong>seven school districts</strong>: West
              Bloomfield, Walled Lake, Bloomfield Hills, Birmingham, Farmington, Waterford, and Pontiac. Which one serves a
              given lake home depends on the parcel, not the lake.
            </li>
            <li>
              <strong>What changes with the line:</strong>{" "}property-tax millage, police and fire service, zoning and
              setback rules for additions or a new build, and permit offices for docks and shoreline work. Two homes with
              the same frontage can carry noticeably different tax bills.
            </li>
          </ul>
          <p>
            <strong>Our advice:</strong>{" "}before you write an offer, pull the parcel&rsquo;s school district and
            current millage from the assessor, not the listing. We do this on every lake purchase. Then run the
            post-sale tax with our{" "}
            <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>,
            because a long-held lake home&rsquo;s tax bill resets the year after it sells.
          </p>
          <p style={note}>
            Sources: U.S. Census 2020 via Wikipedia (Orchard Lake Village; West Bloomfield Township), reviewed December
            2026. School boundaries can split streets; verify by address.
          </p>
        </>
      ),
    },
    {
      heading: "What Upper Straits homes cost",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Listings tied to the lake:</strong>{" "}LakeHomes.com showed 11 listings worth about $41.1 million
              combined, priced from $249,900 to $16,999,999, in early December 2026. LakeHouse.com showed 12, with the
              same range. Those counts include lake-access homes and lots, not only frontage.
            </li>
            <li>
              <strong>Orchard Lake Village overall:</strong>{" "}Movoto reported a median list price of $1,372,500 and
              $517 per square foot on December 3, 2026. That is based on only two active listings, so treat it as a
              snapshot, not a trend.
            </li>
            <li>
              <strong>West Bloomfield overall:</strong>{" "}191 homes were for sale township-wide on December 3, 2026,
              with an average list price of $639,545 and 73 average days on market (Realcomp MLS). Lakefront on Upper
              Straits sits far above that average.
            </li>
          </ul>
          <p>
            Because so few Upper Straits homes sell each year, an automated estimate is a weak guide. Value comes from
            the specific frontage, the lot, and the house, so it takes a broker who knows the lake to price it.
          </p>
          <p style={note}>
            Sources: LakeHomes.com and LakeHouse.com (December 2026); Movoto Orchard Lake market data (December 3, 2026);
            market statistics compiled by Real Estate Market Center from Realcomp II Ltd. active listings (December 3,
            2026, asking prices, not closed sales). Information deemed reliable but not guaranteed.
          </p>
        </>
      ),
    },
    {
      heading: "How lakefront value works on a lake like this",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Frontage and lot shape.</strong>{" "}Feet of shoreline is the first number buyers ask for. A wide,
              shallow lot usually beats a deep, narrow one with the same square footage.
            </li>
            <li>
              <strong>Bottom and slope.</strong>{" "}A sandy, gradual bottom (good for swimming and kids) and a gentle walk
              to the water add value. Steep lots and mucky shorelines cost more to enjoy.
            </li>
            <li>
              <strong>Exposure.</strong>{" "}On most Michigan lakes, west-facing frontage with sunset views commands more.
              Wind exposure and wake matter for docks and boat lifts.
            </li>
            <li>
              <strong>Main lake versus bays.</strong>{" "}Open-water frontage with long views typically sells above
              frontage in a cove or channel. Some buyers prefer quieter bays for swimming and paddling.
            </li>
            <li>
              <strong>Shoreline structures need permits.</strong>{" "}Seawalls, dredging, and most work below the ordinary
              high water mark require a permit from Michigan&rsquo;s Department of Environment, Great Lakes, and Energy
              (EGLE) under Part 301 of the Natural Resources and Environmental Protection Act, plus local approval. Ask
              the seller for permits on existing seawalls and docks.
            </li>
            <li>
              <strong>Lake-access versus lakefront.</strong>{" "}Some homes near Upper Straits have deeded or
              association access instead of their own frontage. The price gap is large, so read the deed and any
              association documents.
            </li>
          </ul>
          <p>
            For more on how lakefront is priced across the county, see our{" "}
            <a href="/oakland-county-lakefront-homes" style={link}>Oakland County lakefront guide</a>{" "}and{" "}
            <a href="/west-bloomfield-lakefront-homes" style={link}>West Bloomfield lakefront homes</a>.
          </p>
        </>
      ),
    },
    {
      heading: "The lake level, and who pays for it",
      body: (
        <>
          <p>
            Upper Straits is one of 54 Oakland County lakes with a legally established normal level. The level is set
            through the Circuit Court, and the Oakland County Water Resources Commissioner maintains it with a control
            structure.
          </p>
          <p>
            The county is clear about who pays: <strong>a special assessment district is established for each lake
            level control structure</strong>, and the property owners who benefit, which can include lakefront and
            back-lot owners with lake access, are assessed for building, operating, and maintaining it. Buyers should ask
            for the current lake-level assessment, any lake-improvement or weed-control assessments, and voluntary lake
            association dues. They show up on the tax bill or in association documents, not always in the listing.
          </p>
          <p style={note}>
            Source: Oakland County Water Resources Commissioner, Lake Level Information (reviewed December 2026). For the
            current Upper Straits figures, the office lists 248-858-0958.
          </p>
        </>
      ),
    },
    {
      heading: "Buying on Upper Straits: a short checklist",
      body: (
        <>
          <ul style={list}>
            <li>Confirm the municipality, school district, and current millage from the assessor.</li>
            <li>Get the frontage measurement and a survey; check where the lot line meets the water.</li>
            <li>Ask for permits on the seawall, dock, and any boat lift, plus their age and condition.</li>
            <li>Request the lake-level and lake-improvement assessment history and association rules.</li>
            <li>Inspect for water intrusion in lower levels and test the well if the home isn&rsquo;t on municipal water.</li>
            <li>Estimate the new tax bill after uncapping before you set your budget.</li>
          </ul>
          <p>
            Want to watch the lake for the next listing? Browse current{" "}
            <a href="/homes?location=West%20Bloomfield" style={link}>West Bloomfield homes for sale</a>, or ask us to
            alert you when Upper Straits frontage comes up, including quiet, pre-market opportunities. See how{" "}
            <a href="/off-market-luxury-homes-metro-detroit" style={link}>off-market sales</a>{" "}work.
          </p>
        </>
      ),
    },
    {
      heading: "Selling an Upper Straits home",
      body: (
        <>
          <p>
            With so few sales, pricing frontage on Upper Straits is a judgment call, and a weak automated estimate can
            cost a seller six figures. We price from the lake itself: frontage, exposure, bottom, and the most recent
            sales on comparable private lakes. We also prepare the documents lake buyers ask for up front (permits,
            assessments, survey) so the deal holds.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run brokerage in Troy, led by broker-owner{" "}
            <strong>Sundus Lewis</strong>. We&rsquo;ve helped Oakland County families buy and sell since 2003, with more
            than $100 million closed and a 5.0-star rating across 110+ Google reviews. Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: LakeHomes.com and LakeHouse.com (December 2026); U.S. Census 2020; Oakland County Water Resources
            Commissioner; Movoto (December 3, 2026); Realcomp II Ltd. (December 3, 2026); Michigan EGLE Part 301. Figures
            are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Upper Straits Lake: common questions",
  faqs: [
    {
      question: "How big is Upper Straits Lake?",
      answer:
        "About 323 acres, with a maximum depth of roughly 98 feet. It is a private lake in western Oakland County, smaller than nearby Orchard Lake (about 790 acres) and Cass Lake (about 1,280 acres).",
    },
    {
      question: "Is Upper Straits Lake in West Bloomfield or Orchard Lake?",
      answer:
        "Both. The shoreline is split between West Bloomfield Township and the City of Orchard Lake Village. The side you buy on sets your property-tax rate, police and fire service, zoning, and in some cases your school district, so check the parcel before you make an offer.",
    },
    {
      question: "Is Upper Straits Lake public or private?",
      answer:
        "It is a private lake with an active lake association. Lake listing sites report four boat ramps and a ski course. Boating rules are set and published by the association, so confirm the current rules before you buy.",
    },
    {
      question: "How much do homes on Upper Straits Lake cost?",
      answer:
        "Listings tied to the lake in December 2026 ranged from about $250,000 for lake-access homes and lots to about $17 million for estate frontage. Very few homes sell each year, so pricing depends heavily on frontage, exposure, and the home itself.",
    },
    {
      question: "What school district serves Upper Straits Lake homes?",
      answer:
        "It depends on the parcel. Almost all of Orchard Lake Village is in the West Bloomfield School District, with one portion in Walled Lake Consolidated Schools, and West Bloomfield Township is served by seven districts. Verify the district for the exact address.",
    },
    {
      question: "Who pays to maintain the lake level on Upper Straits?",
      answer:
        "Upper Straits has a court-established normal level maintained by the Oakland County Water Resources Commissioner. A special assessment district pays for the control structure, and benefiting owners, which can include lakefront and back-lot owners with lake access, are assessed for it.",
    },
  ],
  related: [
    { href: "/union-lake-homes", label: "Union Lake homes, Commerce Twp" },
    { href: "/luxury-homes-in-orchard-lake", label: "Luxury homes in Orchard Lake" },
    { href: "/luxury-homes-in-west-bloomfield", label: "Luxury homes in West Bloomfield" },
    { href: "/west-bloomfield-lakefront-homes", label: "West Bloomfield lakefront homes" },
    { href: "/luxury-homes-cass-lake", label: "Cass Lake luxury homes" },
    { href: "/oakland-county-lakefront-homes", label: "Oakland County lakefront homes" },
    { href: "/luxury-homes-pine-lake", label: "Pine Lake luxury homes" },
  ],
  ctaHeading: "Buying or selling on Upper Straits?",
  ctaBody: (
    <>
      We&rsquo;ll pull the parcel&rsquo;s taxes, school district, and lake assessments, and price frontage from real lake
      sales, not an algorithm. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free lakefront valuation" },
  metaTitle: "Upper Straits Lake Homes for Sale (2026): Prices & Lake Guide",
  metaDescription:
    "Upper Straits Lake, MI: a private 323-acre, 98-ft-deep lake split between West Bloomfield and Orchard Lake Village. Prices ($250K to $17M listings, Dec 2026), school districts, lake-level assessments, and what drives lakefront value.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
