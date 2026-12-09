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
  { fact: "Surface area", value: "About 460 acres", src: "Wikipedia; LakeHomes.com; Lakeville Lake Property Owners Association" },
  { fact: "Maximum depth", value: "About 68 feet (one deep hole)", src: "Wikipedia; Lakeville Lake Property Owners Association" },
  { fact: "Typical depth", value: "Generally 5 to 15 feet", src: "Lakeville Lake Property Owners Association" },
  { fact: "Surface elevation", value: "About 950 feet", src: "Wikipedia" },
  { fact: "Boating", value: "All-sports, 35 mph state speed limit", src: "Wikipedia; Mich. Admin. Code R 281.763.40" },
  { fact: "Public access", value: "Michigan DNR boat launch off Lakeville Road", src: "Wikipedia; Lakeville Lake Property Owners Association" },
  { fact: "Municipality", value: "Addison Township, Oakland County", src: "Wikipedia" },
];

const compare = [
  { lake: "Lakeville Lake", size: "460 acres", depth: "68 ft max", access: "Public DNR launch, all-sports", listings: "7, from $139,000 to $2,282,000" },
  { lake: "Lake Orion", size: "506 acres", depth: "80 ft max", access: "Public launch, all-sports", listings: "23, from $310,000 to $3,990,000" },
  { lake: "Cass Lake", size: "1,280 acres", depth: "124 ft max", access: "Public, all-sports", listings: "36, from $379,000 to $9,990,000" },
  { lake: "Upper Straits Lake", size: "323 acres", depth: "98 ft max", access: "Private", listings: "11, from $249,900 to $16,999,999" },
];

const data: GuidePageData = {
  slug: "lakeville-lake-homes",
  crumbLabel: "Lakeville Lake Homes",
  eyebrow: "Lake guide · Addison Township, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Lakeville Lake</span>{" "}homes: the quiet all-sports lake in Addison
      Township
    </>
  ),
  h1Text: "Lakeville Lake Homes (Addison Township, MI): 2026 Prices, Lake Facts & Buyer Guide",
  sub: (
    <>
      Lakeville Lake is a roughly 460-acre all-sports lake in rural Addison Township, in the far northeast corner of
      Oakland County. It is close to Lake Orion in size, but with no downtown on its shore, acreage zoning around it, and
      only a handful of listings at a time. Here is how the lake works, what it costs to own on it, and what to check
      before you buy.
    </>
  ),
  bullets: [
    "About 460 acres, 68 feet at its deepest",
    "All-sports, with a public DNR launch",
    "7 lake listings, $139K to $2.28M (Dec 2026)",
  ],
  publishedISO: "2026-12-08",
  publishedLabel: "December 8, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Lakeville Lake</strong>{" "}is a public, all-sports lake of about 460 acres in{" "}
            <strong>Addison Township</strong>, Oakland County, with a maximum depth of about 68 feet. Most of the lake
            is shallow, generally 5 to 15 feet, and boating follows a 35 mph state speed limit. A Michigan DNR boat
            launch sits off Lakeville Road.
          </p>
          <p>
            The quotable difference: <strong>Lakeville is within about 10% of Lake Orion&rsquo;s size, yet it had
            roughly a third as many listings</strong>{" "}in early December 2026 (7 versus 23 on LakeHomes.com), and
            most of what was for sale was multi-acre land and new construction, not village cottages. You get
            big-lake boating in a township zoned for acreage, with wells, septic systems, and a slower pace. The tradeoff
            is fewer homes to choose from and a longer drive to shops and freeways.
          </p>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Lakeville Lake (Michigan)&rdquo;; LakeHomes.com Lakeville Lake and Lake Orion
            pages; Lakeville Lake Property Owners Association (all reviewed December 8, 2026). Approximate.
          </p>
        </>
      ),
    },
    {
      heading: "The lake by the numbers",
      body: (
        <>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Fact</th>
                  <th style={th}>Lakeville Lake</th>
                  <th style={th}>Source</th>
                </tr>
              </thead>
              <tbody>
                {lakeFacts.map((f) => (
                  <tr key={f.fact}>
                    <td style={{ ...td, fontWeight: 600 }}>{f.fact}</td>
                    <td style={td}>{f.value}</td>
                    <td style={{ ...td, fontSize: 13, color: "var(--s-muted)" }}>{f.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Fish reported in the lake include largemouth bass, northern pike, walleye, bluegill and other panfish, rock
            bass, and longear sunfish. Residents also hold an annual boat parade, one of the summer traditions buyers ask
            about.
          </p>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Lakeville Lake (Michigan)&rdquo;; LakeHomes.com; lakevillelake.org (reviewed
            December 8, 2026). Figures are approximate, 2026.
          </p>
        </>
      ),
    },
    {
      heading: "A lake made by a mill dam, and why that matters",
      body: (
        <>
          <p>
            Lakeville Lake is partly natural and partly man-made. According to the lake association&rsquo;s history, in
            1830 Sherman Hopkins built a roughly 6-foot dam at the south end to create a mill pond, which flooded several
            smaller lakes to the north and formed today&rsquo;s larger lake. Addison Chamberlain, the township&rsquo;s
            namesake, arrived in 1832 and built the first house in the village of Lakeville, along with a tavern, store,
            post office, and gristmill.
          </p>
          <p>
            Water levels caused a long fight between the mill owners and lakefront owners. The association reports that
            it recorded an official water level in 1958, and that the dispute ended in 1963 when the State of Michigan
            bought the mill&rsquo;s water rights. Today Lakeville Lake appears on the Oakland County Water Resources
            Commissioner&rsquo;s weekly lake-level reports, which the county publishes for lakes with a legally
            established level.
          </p>
          <p>
            <strong>Why a buyer should care:</strong>{" "}a lake that is mostly 5 to 15 feet deep warms quickly and
            grows aquatic plants. That is why owners fund a weed-control program (see the costs section below). It is
            also why the specific frontage matters: some shorelines have firmer, clearer water near the dock than others.
            Walk the shoreline in summer, not just in December.
          </p>
          <p style={note}>
            Sources: Lakeville Lake Property Owners Association, &ldquo;Lake History&rdquo;; Oakland County Water
            Resources Commissioner, Lake Level Reports (both reviewed December 8, 2026).
          </p>
        </>
      ),
    },
    {
      heading: "Boating rules on Lakeville Lake",
      body: (
        <>
          <p>
            Lakeville has its own section in Michigan&rsquo;s administrative code, so the core rules are state law, not
            just association guidance:
          </p>
          <ul style={list}>
            <li>
              <strong>Speed limit:</strong>{" "}no vessel may exceed 35 mph at any time.
            </li>
            <li>
              <strong>Slow no-wake near shore:</strong>{" "}slow no-wake speed within 100 feet of any shore, dock, raft,
              buoyed or occupied swimming area, or boat moored or at anchor.
            </li>
            <li>
              <strong>Night rules:</strong>{" "}no high-speed operation and no towing skiers or tubes from one hour after
              sunset to one hour before sunrise.
            </li>
            <li>
              <strong>Association guidance:</strong>{" "}the lake association asks boaters to run counter-clockwise when
              possible, says personal watercraft may operate from 8:00 a.m. to sunset, and requires an observer on board
              when towing. Slow no-wake buoys go in around mid-May and come out around mid-October.
            </li>
            <li>
              <strong>Enforcement:</strong>{" "}the Oakland County Sheriff&rsquo;s Addison Township substation handles
              non-emergency violations.
            </li>
          </ul>
          <p>
            <strong>Public launch:</strong>{" "}the DNR boat launch on Lakeville Road brings in day boaters, mostly on
            summer weekends. Homes near the launch tend to see more of that traffic than homes farther away. If quiet
            water is your priority, ask us to map listings against the launch.
          </p>
          <p style={note}>
            Sources: Mich. Admin. Code R 281.763.40, &ldquo;Lakeville lake; prohibited conduct&rdquo;; Lakeville Lake
            Property Owners Association, &ldquo;Lake Navigation &amp; Rules&rdquo; (reviewed December 8, 2026). Rules
            change; confirm before you buy.
          </p>
        </>
      ),
    },
    {
      heading: "Lakeville vs. Lake Orion, Cass, and Upper Straits",
      body: (
        <>
          <p>
            Buyers shopping northern Oakland County lakes usually compare Lakeville with Lake Orion, a few miles to the
            southwest. The two are close in size and both are all-sports lakes. The difference is setting and supply.
            Lake Orion has a village downtown, islands, and canals. Lakeville has farmland, acreage lots, and far fewer
            listings. Cass Lake and Upper Straits, farther south in the West Bloomfield area, show where the county&rsquo;s
            high end sits.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Lake</th>
                  <th style={th}>Size</th>
                  <th style={th}>Depth</th>
                  <th style={th}>Access</th>
                  <th style={th}>Listings tied to the lake (Dec 8, 2026)</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((l) => (
                  <tr key={l.lake}>
                    <td style={{ ...td, fontWeight: 600 }}>{l.lake}</td>
                    <td style={td}>{l.size}</td>
                    <td style={td}>{l.depth}</td>
                    <td style={td}>{l.access}</td>
                    <td style={td}>{l.listings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Source: LakeHomes.com lake pages for each lake, reviewed December 8, 2026. Lake sizes and depths as LakeHomes
            reports them; Wikipedia lists Lake Orion at 495.5 acres. Listing counts include lots and lake-access
            property, not only frontage, and change daily. Approximate.
          </p>
          <p>
            <strong>How to read this:</strong>{" "}Lakeville&rsquo;s top listing was about $2.3 million, against about
            $4 million on Lake Orion and about $10 million on Cass. That reflects what was for sale on one day, not a
            ceiling, but it points to Lakeville as a lifestyle and acreage market rather than an estate market. Our
            guides to{" "}
            <a href="/lake-orion-lakefront-homes" style={link}>Lake Orion lakefront homes</a>,{" "}
            <a href="/luxury-homes-cass-lake" style={link}>Cass Lake</a>, and{" "}
            <a href="/upper-straits-lake-homes" style={link}>Upper Straits Lake</a>{" "}cover those lakes in depth.
          </p>
        </>
      ),
    },
    {
      heading: "What Lakeville Lake homes cost (December 2026)",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Listings tied to the lake:</strong>{" "}LakeHomes.com showed 7 listings worth about $5.2 million
              combined, from $139,000 to $2,282,000, on December 8, 2026. Five of the seven were on or near Knights Bridge
              Road: two new-construction homes (about $1.23 million and $2.28 million) and vacant parcels of about 2 to 11
              acres from $244,000 to $825,000.
            </li>
            <li>
              <strong>Leonard area overall:</strong>{" "}Movoto reported a median list price of $454,900, $231 per square
              foot, 145 days on market, and 12 active listings for Leonard on December 8, 2026. Small sample; treat it as
              a snapshot.
            </li>
            <li>
              <strong>Our live search:</strong>{" "}a search of ZIP 48367 on our site showed 6 active homes on December 8,
              2026, including the two Knights Bridge new builds.
            </li>
            <li>
              <strong>Nearby towns for context:</strong>{" "}Oxford had 79 homes for sale with an average list price of
              $655,532, and Lake Orion had 114 at $522,622 (Realcomp MLS, December 8, 2026, asking prices).
            </li>
          </ul>
          <p>
            With so few sales, an automated estimate for a Lakeville lake home is a weak guide. Frontage, lot size,
            bottom, and the house drive value, and acreage on a rural lake prices differently from a 60-foot lot in a
            village. Browse{" "}
            <a href="/homes?location=48367" style={link}>homes for sale in Leonard (ZIP 48367)</a>{" "}or{" "}
            <a href="/homes?location=Addison" style={link}>Addison listings</a>, or get a{" "}
            <a href="/home-value" style={link}>free valuation</a>{" "}of a lake home you already own.
          </p>
          <p style={note}>
            Sources: LakeHomes.com Lakeville Lake page; Movoto Leonard market trends (both December 8, 2026); market
            statistics compiled by Real Estate Market Center from Realcomp II Ltd. active listings (December 8, 2026,
            asking prices, not closed sales). Information deemed reliable but not guaranteed. Sources cover different
            areas, so their numbers won&rsquo;t match.
          </p>
        </>
      ),
    },
    {
      heading: "Addresses, school districts, and taxes",
      body: (
        <>
          <p>
            Lakeville Lake homes don&rsquo;t share one mailing address. Addison Township uses three ZIP codes:{" "}
            <strong>48366 (Lakeville)</strong>, <strong>48367 (Leonard)</strong>, and <strong>48370 (Oxford)</strong>.
            The DNR launch itself is listed at a Leonard 48367 address, and current lake listings in the MLS carry
            &ldquo;Leonard&rdquo; or &ldquo;Addison&rdquo; as the city. When you search, search by ZIP, not by the
            lake&rsquo;s name.
          </p>
          <ul style={list}>
            <li>
              <strong>Schools:</strong>{" "}four districts serve Addison Township. Oxford Community Schools covers most of
              the township; parts are served by Lake Orion Community Schools, Romeo Community Schools, and Almont
              Community Schools. The mailing city does not decide the district, so verify by parcel.
            </li>
            <li>
              <strong>Township size:</strong>{" "}Addison Township had 6,256 residents in the 2020 Census across about
              36.6 square miles, about 1.06 square miles of it water.
            </li>
            <li>
              <strong>Taxes:</strong>{" "}millage depends on the school district and other local levies on the parcel.
              A long-held lake home&rsquo;s taxable value also resets the year after it sells. Run the numbers with our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>{" "}
              before you set a budget.
            </li>
          </ul>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Addison Township, Oakland County, Michigan&rdquo; (2020 Census); HowsYourRiver
            access-site listing for the Lakeville Lake launch (reviewed December 8, 2026). School boundaries can split
            roads; verify by address.
          </p>
        </>
      ),
    },
    {
      heading: "Wells, septic, docks, and zoning",
      body: (
        <>
          <p>
            Addison Township&rsquo;s zoning describes its rural districts as areas without public sewer and water, and
            that shapes lake ownership here. Plan on a private well and septic system unless a parcel&rsquo;s records
            say otherwise.
          </p>
          <ul style={list}>
            <li>
              <strong>Lot sizes:</strong>{" "}minimums run from 10 acres (Agricultural) and 5 acres (Rural Estate) down
              to 1 acre (R-1) and 25,000 square feet (R-2). Older lake lots may be smaller and nonconforming, which can
              limit additions or a rebuild.
            </li>
            <li>
              <strong>Lake Lot overlay:</strong>{" "}lake lots carry extra rules. Structures must sit at least 25 feet
              from the ordinary high-water mark, and the first 25 feet from the normal high-water line must stay in native
              trees, shrubs, or grass.
            </li>
            <li>
              <strong>Septic setback:</strong>{" "}septic systems must be at least 100 feet from the lake, or 50 feet with
              an approved on-site wastewater permit from the Oakland County Health Division.
            </li>
            <li>
              <strong>Docks:</strong>{" "}a single-family lake lot gets one private dock, no more than 35 feet long or 6
              feet wide, with no more than two boats moored.
            </li>
            <li>
              <strong>Keyhole rule:</strong>{" "}each dwelling unit that uses the water needs frontage equal to the
              minimum lot width of its zoning district, which limits back-lot &ldquo;funnel&rdquo; access.
            </li>
            <li>
              <strong>State permits:</strong>{" "}seawalls, dredging, and most work below the ordinary high-water mark
              also need a permit from Michigan EGLE under Part 301 of the Natural Resources and Environmental Protection
              Act.
            </li>
          </ul>
          <p>
            <strong>Our advice:</strong>{" "}order a septic inspection and a well water test on any Lakeville purchase,
            and ask the township whether the existing dock, deck, and shoreline work were permitted. Seller disclosures
            help, but they are not a substitute; see our{" "}
            <a href="/michigan-seller-disclosure-requirements" style={link}>Michigan seller disclosure guide</a>.
          </p>
          <p style={note}>
            Source: Addison Township Zoning Ordinance via Zoneomics, Article 13 (Lake Lot District) and Schedule of
            Regulations (reviewed December 8, 2026). Ordinances are amended; confirm with Addison Township before you
            buy or build.
          </p>
        </>
      ),
    },
    {
      heading: "What it costs to own on the lake",
      body: (
        <>
          <p>
            Beyond taxes and insurance, Lakeville owners pay for lake management through special assessments. For
            2025 through 2029, the lake association lists:
          </p>
          <ul style={list}>
            <li>
              <strong>Lake improvement (weed control):</strong>{" "}$336 per residential shoreline parcel per year, plus
              $0.50 per foot of frontage beyond 75 feet. Commercial and multi-family parcels pay double. Non-riparian
              parcels with access through another lot share a $672 assessment.
            </li>
            <li>
              <strong>Education and environment program:</strong>{" "}a flat $19, charged once per owner, which funds
              newsletters, fish stocking, fish habitat, and lake monitoring.
            </li>
          </ul>
          <p>
            Ask the seller for the current tax bill to see exactly what the parcel pays, and ask whether any other
            lake-related assessments apply.
          </p>
          <p style={note}>
            Source: Lakeville Lake Property Owners Association, &ldquo;Lakeville Lake Special Assessment Districts&rdquo;
            (reviewed December 8, 2026). Assessments can change; verify on the tax bill.
          </p>
        </>
      ),
    },
    {
      heading: "Buying on Lakeville Lake: a short checklist",
      body: (
        <>
          <ul style={list}>
            <li>Confirm the school district and millage for the exact parcel, not the ZIP.</li>
            <li>Get the frontage measurement and a survey; see where the lot meets the water.</li>
            <li>Test the well, inspect the septic, and confirm its distance from the lake.</li>
            <li>Ask for permits on the dock, seawall, and any shoreline work.</li>
            <li>Check the lake assessments on the current tax bill.</li>
            <li>Visit in summer to judge weeds, water depth at the dock, and launch traffic.</li>
            <li>If buying land to build, confirm zoning, buildable area, and septic approval before you close.</li>
          </ul>
          <p>
            Want first word on the next Lakeville listing? Ask us to watch the lake, including quiet, pre-market
            opportunities. See how{" "}
            <a href="/off-market-luxury-homes-metro-detroit" style={link}>off-market sales</a>{" "}work, or compare
            other lakes in our{" "}
            <a href="/oakland-county-lakefront-homes" style={link}>Oakland County lakefront guide</a>{" "}and{" "}
            <a href="/metro-detroit-lake-living-guide" style={link}>Metro Detroit lake living guide</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling on Lakeville Lake with us",
      body: (
        <>
          <p>
            With only a few listings a year, pricing a Lakeville lake home is a judgment call. We price from the lake
            itself: frontage, lot size, bottom and depth at the dock, distance from the launch, and recent sales on
            comparable northern Oakland lakes. For sellers, we gather the documents lake buyers ask for up front (well and
            septic records, permits, assessments, survey) so the deal holds.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run brokerage in Troy, led by broker-owner{" "}
            <strong>Sundus Lewis</strong>, who has more than 20 years in the business. We&rsquo;ve helped Oakland County
            buyers and sellers since 2003, with more than $100 million closed and a 5.0-star rating across 115+ Google
            reviews. Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Wikipedia (Lakeville Lake; Addison Township, 2020 Census); Lakeville Lake Property Owners
            Association; Mich. Admin. Code R 281.763.40; Oakland County Water Resources Commissioner; Addison Township
            Zoning Ordinance (Zoneomics); LakeHomes.com and Movoto (December 8, 2026); Realcomp II Ltd. (December 8,
            2026); Michigan EGLE Part 301. Figures are approximate, 2026.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Lakeville Lake: common questions",
  faqs: [
    {
      question: "How big is Lakeville Lake in Michigan?",
      answer:
        "About 460 acres, with a maximum depth of about 68 feet in one deep hole. Most of the lake is shallow, generally 5 to 15 feet. It is in Addison Township in northeast Oakland County and is one of the larger lakes in the county, a little smaller than Lake Orion (about 495 to 506 acres).",
    },
    {
      question: "Is Lakeville Lake an all-sports lake?",
      answer:
        "Yes. Skiing, tubing, and personal watercraft are allowed, with a 35 mph state speed limit, slow no-wake within 100 feet of shore, docks, rafts, and moored boats, and no high-speed boating or towing from one hour after sunset to one hour before sunrise. The lake association asks boaters to run counter-clockwise when possible.",
    },
    {
      question: "Is there public access to Lakeville Lake?",
      answer:
        "Yes. The Michigan DNR operates a public boat launch off Lakeville Road. That brings day boaters on summer weekends, so homes near the launch tend to see more traffic than homes farther away.",
    },
    {
      question: "How much do homes on Lakeville Lake cost?",
      answer:
        "On December 8, 2026, LakeHomes.com showed 7 listings tied to the lake, from $139,000 to $2,282,000, including two new-construction homes and several multi-acre vacant parcels. Very few lake homes sell each year, so value depends heavily on frontage, lot size, and the house itself.",
    },
    {
      question: "What school district serves Lakeville Lake homes?",
      answer:
        "It depends on the parcel. Oxford Community Schools serves most of Addison Township, and parts of the township are in Lake Orion, Romeo, or Almont Community Schools. The mailing city (Leonard, Lakeville, or Oxford) does not decide the district, so verify by address.",
    },
    {
      question: "Are Lakeville Lake homes on sewer or septic?",
      answer:
        "Plan on a private well and septic system. Addison Township's zoning describes its rural districts as areas without public sewer and water, and its Lake Lot rules require septic systems to sit at least 100 feet from the lake, or 50 feet with an approved county permit. Confirm the setup for the specific parcel and inspect both before you buy.",
    },
    {
      question: "What are the lake assessments on Lakeville Lake?",
      answer:
        "For 2025 through 2029, the lake association lists a weed-control assessment of $336 per residential shoreline parcel per year, plus $0.50 per foot of frontage beyond 75 feet, and a $19 education and environment fee. Check the current tax bill for the exact amount on a given parcel.",
    },
  ],
  related: [
    { href: "/union-lake-homes", label: "Union Lake homes, Commerce Twp" },
    { href: "/lake-orion-lakefront-homes", label: "Lake Orion lakefront homes" },
    { href: "/oakland-county-lakefront-homes", label: "Oakland County lakefront homes" },
    { href: "/metro-detroit-lake-living-guide", label: "Metro Detroit lake living guide" },
    { href: "/luxury-homes-cass-lake", label: "Cass Lake luxury homes" },
    { href: "/upper-straits-lake-homes", label: "Upper Straits Lake homes" },
    { href: "/luxury-homes-in-clarkston", label: "Luxury homes in Clarkston" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
  ],
  ctaHeading: "Buying or selling on Lakeville Lake?",
  ctaBody: (
    <>
      We&rsquo;ll pull the parcel&rsquo;s school district, taxes, lake assessments, and well and septic records, and
      price frontage from real lake sales, not an algorithm. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free lake home valuation" },
  metaTitle: "Lakeville Lake Homes (Addison Twp, MI): 2026 Prices & Lake Guide",
  metaDescription:
    "Lakeville Lake, MI: a 460-acre, 68-ft-deep all-sports lake in Addison Township with a public DNR launch. Listings ($139K to $2.28M, Dec 2026), boating rules, schools, well and septic, lake assessments, and how it compares to Lake Orion.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
