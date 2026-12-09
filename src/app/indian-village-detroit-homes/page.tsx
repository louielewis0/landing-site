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
  { measure: "Median list price", figure: "$577,450 (up 15.5% year over year)", source: "Movoto, December 8, 2026" },
  { measure: "Average price per square foot (listings)", figure: "about $166", source: "Movoto, December 8, 2026" },
  { measure: "Average days on market", figure: "73 days (45 days a year earlier)", source: "Movoto, December 8, 2026" },
  { measure: "Active listings", figure: "16", source: "Movoto, December 8, 2026" },
  { measure: "Median home value (modeled estimate)", figure: "$668,785", source: "NeighborhoodScout, viewed Dec 2026" },
  { measure: "Census median home value (owner estimates)", figure: "$389,300", source: "U.S. Census ACS 2020 to 2024, via HomeSnacks" },
  { measure: "Detroit citywide median home value", figure: "$107,415", source: "NeighborhoodScout, Q2 2026" },
];

const compareRows = [
  {
    hood: "Indian Village",
    homes: "350+ homes",
    built: "Development began 1894 to 1895; mostly early 1900s",
    nrhp: "Listed March 24, 1972",
    local: "Yes, since 1971 (Detroit's second local district)",
    income: "$103,506",
  },
  {
    hood: "Palmer Woods",
    homes: "About 295 to 300 homes",
    built: "Mostly 1917 to 1929",
    nrhp: "Listed August 11, 1983",
    local: "No, as of the association's 2025 report",
    income: "$148,533",
  },
  {
    hood: "Boston-Edison",
    homes: "900+ homes",
    built: "Mostly 1905 to 1925",
    nrhp: "Listed September 5, 1975",
    local: "Yes (on the city's list of local districts)",
    income: "Not in the ranked source",
  },
  {
    hood: "Sherwood Forest",
    homes: "About 435 houses",
    built: "First house 1922; mostly late 1920s and 1930s",
    nrhp: "Not confirmed in our sources",
    local: "Yes, since 2002",
    income: "$113,750",
  },
];

const data: GuidePageData = {
  slug: "indian-village-detroit-homes",
  crumbLabel: "Indian Village Homes for Sale",
  eyebrow: "Historic neighborhood guide · Detroit, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Indian Village</span>{" "}Homes for Sale (Detroit): Prices, Rules &amp; History
    </>
  ),
  h1Text: "Indian Village Homes for Sale (Detroit, 2026): Prices, Historic District Rules & History",
  sub: (
    <>
      Indian Village is a three-street historic district of 350-plus early-1900s homes on Detroit&rsquo;s east side,
      between Mack Avenue and East Jefferson. Here is what homes are listing for, who designed them, and the rule that
      separates it from Palmer Woods: almost every exterior change needs city historic approval.
    </>
  ),
  bullets: [
    "350+ homes on Burns, Iroquois, and Seminole",
    "Median list price about $577,450 (Movoto, Dec 2026)",
    "A local Detroit historic district since 1971, not just National Register",
  ],
  publishedISO: "2026-12-08",
  publishedLabel: "December 8, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Indian Village</strong>{" "}is a historic neighborhood of <strong>more than 350 homes</strong>{" "}on
            three streets, <strong>Burns, Iroquois, and Seminole</strong>, running between Mack Avenue to the north and
            East Jefferson Avenue to the south on Detroit&rsquo;s east side. Development began in the mid-1890s, and most
            houses date from the early 20th century, designed by architects including Albert Kahn, Louis Kamper, William
            B. Stratton, and C. Howard Crane.
          </p>
          <p>
            In December 2026, Movoto showed a <strong>median list price of about $577,450</strong>, up 15.5% from a year
            earlier, with 16 active listings and an average of 73 days on market. NeighborhoodScout models the median home
            value at about $668,785, higher than 95.1% of Michigan neighborhoods. Both are approximate and move with a small
            number of sales.
          </p>
          <p>
            The fact that matters most to a buyer: Indian Village is a <strong>City of Detroit local historic
            district</strong>, designated in 1971, and it is also on the National Register (1972). In the
            association&rsquo;s own words, &ldquo;nearly all exterior changes to our homes must be approved by
            Detroit&rsquo;s Historic District Commission.&rdquo; Palmer Woods, by contrast, is on the National Register but
            was not a local district as of 2025. That one difference changes how you budget for windows, roofs, fences,
            and additions.
          </p>
        </>
      ),
    },
    {
      heading: "Where Indian Village is, and what it looks like",
      body: (
        <>
          <p>
            The district is a tight grid: three parallel north-south streets crossed by east-west streets such as
            Charlevoix and Goethe, with Mack Avenue on the north and East Jefferson Avenue on the south. East Jefferson is
            the corridor that runs along the Detroit River, so the river, the riverfront parks, and the bridge to Belle Isle
            are a short drive away, and downtown is reached directly by Jefferson.
          </p>
          <p>
            The houses are large and mostly brick. The city&rsquo;s own design code for the district describes it this
            way: virtually all houses have two full stories plus an attic or finished third floor (2&frac12; stories); the
            majority are faced with brick, many are partly or fully stucco, some are stone, and clapboard is rare. Window
            openings are almost always taller than wide and subdivided, and front facades are roughly 15% to 35% glass.
            Styles include Colonial Revival, Georgian Revival, Tudor Revival, Renaissance Revival, Federal, and Spanish
            Mission Revival.
          </p>
          <p>
            Size ranges widely. Wikipedia notes that some homes exceed 12,000 square feet, with the Bingley Fales House at
            about 15,000 square feet listed as the largest. The association adds that some carriage houses are
            &ldquo;larger than an average suburban home.&rdquo; Inside the district, Mollicone Park (renovated in 2018) and
            the Centennial Garden at Seminole and Charlevoix (built in 1995 for the neighborhood&rsquo;s 100th anniversary)
            are the shared green spaces.
          </p>
          <p style={note}>
            Sources: Historic Indian Village Association (home page, timeline, about page); Detroit City Code Sec. 21-2-103,
            Indian Village Elements of Design, as quoted in a February 2025 Historic District Commission staff report;
            Wikipedia, Indian Village, Detroit. Reviewed December 2026.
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
              <strong>1894:</strong>{" "}heirs of the Cook family formed the Cook Farm Company to turn their farmland into
              a residential district. The association dates the neighborhood&rsquo;s founding to 1895. The name most
              likely came from the street names; the association notes there is no evidence of Native American settlement
              on the site.
            </li>
            <li>
              <strong>Early 1900s:</strong>{" "}Detroit&rsquo;s steel, banking, and automotive families built here.{" "}
              <strong>Henry Leland</strong>, founder of Cadillac and Lincoln, lived at 1052 Seminole.{" "}
              <strong>Edsel Ford</strong>{" "}bought the Enoch Smith House at 2171 Iroquois in 1917 and lived there until
              1921.
            </li>
            <li>
              <strong>1937:</strong>{" "}the Historic Indian Village Association formed to promote the neighborhood and
              enforce its single-family rules.
            </li>
            <li>
              <strong>1953:</strong>{" "}the Woman&rsquo;s Garden Club was founded. The Men&rsquo;s Garden Club (about 70
              members, serving Indian Village and West Village) followed in 1982.
            </li>
            <li>
              <strong>June 20, 1971:</strong>{" "}Indian Village became Detroit&rsquo;s{" "}
              <strong>second local historic district</strong>, established by City Council resolution and later codified
              on November 5, 1976.
            </li>
            <li>
              <strong>March 24, 1972:</strong>{" "}listed on the National Register of Historic Places (reference no.
              72000667).
            </li>
            <li>
              <strong>1976:</strong>{" "}the first Home and Garden Tour, which the association describes as Michigan&rsquo;s
              second-oldest historic home tour.
            </li>
            <li>
              <strong>2023 to 2025:</strong>{" "}new houses returned. The Historic District Commission approved a new
              Colonial Revival house at 2998 Iroquois in June 2023, which staff described as the first new house in the
              district since 1999, and reviewed another new home on a vacant lot at 3020 Iroquois in February 2025.
            </li>
          </ul>
          <p style={note}>
            Sources: Historic Indian Village Association timeline; Detroit Historic District Commission staff report
            HDC2025-00028 (February 12, 2025); Wikipedia, Indian Village, Detroit; City of Detroit, National Register
            nomination file dated March 24, 1972.
          </p>
        </>
      ),
    },
    {
      heading: "Homes and prices",
      body: (
        <>
          <p>
            Indian Village has more inventory than Palmer Woods at any given time, but it is still a small market, so
            every figure below rests on a limited sample. Here is what public sources show:
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <caption style={{ position: "absolute", left: -9999 }}>Indian Village home price figures by source</caption>
              <thead>
                <tr>
                  <th scope="col" style={th}>Measure</th>
                  <th scope="col" style={th}>Figure</th>
                  <th scope="col" style={th}>Source</th>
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
            The three value figures measure different things and should not be averaged. Movoto&rsquo;s figure is asking
            prices of current listings. NeighborhoodScout&rsquo;s is a modeled estimate, and its Indian Village area also
            describes some apartment buildings, not only the single-family homes on the three historic streets. The Census
            figure is what owners reported, averaged over five years, so it lags a rising market. All figures approximate,
            2026.
          </p>
          <p>
            Two patterns stand out. First, price per square foot is low for homes of this size and quality (about $166 per
            Movoto), because buyers price in the cost of maintaining century-old brick, slate, plaster, and wood windows
            under historic rules. Second, Indian Village sits far above the city as a whole: NeighborhoodScout&rsquo;s
            modeled value for the neighborhood is more than six times its Detroit citywide median of $107,415.
            NeighborhoodScout also reports that 84.1% of the area&rsquo;s homes were built in 1939 or earlier.
          </p>
          <p>
            By income, Indian Village ranks third among Detroit neighborhoods at a median household income of{" "}
            <strong>$103,506</strong>{" "}(U.S. Census ACS 2020 to 2024, compiled by HomeSnacks), behind Palmer Woods and
            Sherwood Forest. See the full ranking in our guide to the{" "}
            <a href="/richest-neighborhoods-in-detroit" style={link}>richest neighborhoods in Detroit</a>, or browse{" "}
            <a href="/homes?location=Detroit" style={link}>Detroit homes for sale</a>{" "}now.
          </p>
        </>
      ),
    },
    {
      heading: "Local historic district: what you can and can't change",
      body: (
        <>
          <p>
            This is the most important thing to understand before you buy in Indian Village, and it is the clearest
            difference between it and Palmer Woods.
          </p>
          <ul style={list}>
            <li>
              <strong>Two layers of designation.</strong>{" "}Indian Village is on the National Register of Historic Places
              (a federal honor that generally does not restrict a private owner using private money) and is also a{" "}
              <strong>City of Detroit local historic district</strong>. The local designation is the one with rules.
            </li>
            <li>
              <strong>Who reviews the work.</strong>{" "}The Detroit Historic District Commission reviews building permit
              applications for all exterior changes to buildings or sites in local districts. Owners file an Application for
              Work Approval; it is only placed on an agenda once staff deem it complete, and the commission typically meets
              on the second Wednesday of each month.
            </li>
            <li>
              <strong>What the standard is.</strong>{" "}City Council has codified &ldquo;Elements of Design&rdquo; for
              Indian Village (City Code Sec. 21-2-103) covering height, facade proportions, window proportions, materials,
              spacing, porches, and more. The commission applies them together with the U.S. Secretary of the
              Interior&rsquo;s Standards for Rehabilitation.
            </li>
            <li>
              <strong>What it means in practice.</strong>{" "}Plan for review before replacing windows, doors, roofing,
              porches, fences, or masonry, or before adding on. New construction is reviewed in detail too: in the 2025
              review of a new house at 3020 Iroquois, staff measured the proposed roof and eave heights against the
              neighboring houses, checked facade width against the widest house on the block, and recommended conditions on
              materials and the garage door.
            </li>
          </ul>
          <p>
            <strong>Why this cuts both ways.</strong>{" "}The rules add time and can add cost to exterior projects. They
            also protect your investment, because no neighbor can strip the brick, swap in mismatched windows, or build out
            of scale next door. Many buyers choose Indian Village because of that protection.
          </p>
          <p>
            <strong>Before you make an offer:</strong>{" "}ask the seller which exterior work was done, whether it had
            commission approval, and whether any violations are open. Unapproved replacement windows or siding can become
            the new owner&rsquo;s problem. If you plan a major exterior project, check the scope with commission staff
            before closing, not after.
          </p>
          <p style={note}>
            Sources: City of Detroit, Historic District Commission page; HDC staff report HDC2025-00028 (February 2025);
            Historic Indian Village Association; National Park Service, National Register of Historic Places. Rules can
            change; confirm with the city for any specific address. Not legal advice.
          </p>
        </>
      ),
    },
    {
      heading: "Indian Village vs. Palmer Woods vs. Boston-Edison vs. Sherwood Forest",
      body: (
        <>
          <p>
            Detroit&rsquo;s four best-known historic home districts are often shopped against each other. Here is how
            they compare on the facts we could source:
          </p>
          <div style={tableWrap}>
            <table style={{ ...table, minWidth: 720 }}>
              <caption style={{ position: "absolute", left: -9999 }}>
                Comparison of Indian Village, Palmer Woods, Boston-Edison, and Sherwood Forest
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={th}>Neighborhood</th>
                  <th scope="col" style={th}>Homes</th>
                  <th scope="col" style={th}>Built</th>
                  <th scope="col" style={th}>National Register</th>
                  <th scope="col" style={th}>Local Detroit district</th>
                  <th scope="col" style={th}>Median household income</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.hood}>
                    <th scope="row" style={{ ...td, fontWeight: 700 }}>{r.hood}</th>
                    <td style={td}>{r.homes}</td>
                    <td style={td}>{r.built}</td>
                    <td style={td}>{r.nrhp}</td>
                    <td style={td}>{r.local}</td>
                    <td style={td}>{r.income}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: Historic Indian Village Association; Palmer Woods Association; Wikipedia (Indian Village, Palmer Woods
            Historic District, Boston-Edison Historic District, Sherwood Forest); City of Detroit historic district list;
            U.S. Census ACS 2020 to 2024 via HomeSnacks (income). Approximate, 2026.
          </p>
          <ul style={list}>
            <li>
              <strong>Indian Village</strong>{" "}is the east-side choice, on a city grid between Mack and the Jefferson
              corridor along the river, under local protection since 1971.
            </li>
            <li>
              <strong>Palmer Woods</strong>{" "}has curving wooded streets and the highest median income, with National
              Register status but no local review as of 2025. Read our{" "}
              <a href="/palmer-woods-homes-for-sale" style={link}>Palmer Woods guide</a>.
            </li>
            <li>
              <strong>Boston-Edison</strong>{" "}is the largest, with more than 900 homes on 256 acres between Woodward and
              Linwood, and is also a local district.
            </li>
            <li>
              <strong>Sherwood Forest</strong>{" "}sits next to Palmer Woods along Seven Mile and became a local district in
              2002.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Living in Indian Village",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>The Home and Garden Tour.</strong>{" "}Every June since 1976. The 2026 tour ran Saturday, June 6 and
              Sunday, June 7, featured five homes and three gardens, and cost $35 in advance or $40 at the door. It is the
              easiest way for a prospective buyer to see inside these houses.
            </li>
            <li>
              <strong>An active association.</strong>{" "}The Historic Indian Village Association offers yearly membership
              and runs events through the year, including a September neighborhood yard sale and a December holiday home
              tour, plus an archive of blueprints and photographs kept since 1973.
            </li>
            <li>
              <strong>Garden clubs.</strong>{" "}The Woman&rsquo;s Garden Club (1953) and the Men&rsquo;s Garden Club (1982)
              maintain shared plantings and host social events.
            </li>
            <li>
              <strong>Schools nearby.</strong>{" "}Wikipedia lists public schools serving the area including Nichols
              Elementary, Marcus Garvey Academy (K to 8), and Southeastern High School, and private options including the
              Detroit Waldorf School and Detroit Friends School. Confirm assignments for any address with Detroit Public
              Schools Community District.
            </li>
          </ul>
          <p style={note}>
            Sources: Historic Indian Village Association (home page, timeline, garden club pages); Wikipedia. Reviewed
            December 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Costs to plan for",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Homestead (PRE) vs. non-homestead taxes.</strong>{" "}In Michigan, the Principal Residence Exemption
              removes up to <strong>18 mills</strong>{" "}of local school operating tax from an owner-occupied primary home.
              If you live in the house, file Form 2368 with the Detroit assessor (by June 1 for the summer bill, or November
              1 for the winter bill). If you buy as a rental or second home, expect the higher non-homestead bill. Our{" "}
              <a href="/michigan-property-taxes-explained" style={link}>Michigan property tax guide</a>{" "}explains both.
            </li>
            <li>
              <strong>Your tax bill resets after you buy.</strong>{" "}A home&rsquo;s taxable value uncaps the year after a
              sale and resets to half its market value, so the seller&rsquo;s bill is not your bill. Run the parcel
              through our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}with the
              current rate from the city&rsquo;s tax records.
            </li>
            <li>
              <strong>Detroit city income tax.</strong>{" "}Residents pay 2.4% on income whether or not they work in the
              city; nonresidents who work in Detroit pay 1.2% (City of Detroit). Factor this in if you&rsquo;re moving from
              a suburb.
            </li>
            <li>
              <strong>Historic-grade upkeep.</strong>{" "}Repairs that must match original materials (wood windows, slate,
              brick, stucco, leaded glass) usually cost more than modern replacements. Hire inspectors who know century-old
              houses, and get a sewer scope, chimney inspection, and a boiler or furnace evaluation.
            </li>
          </ul>
          <p style={note}>
            Sources: Michigan Department of Treasury (PRE, uncapping); City of Detroit Income Tax Information. Not tax
            advice.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Indian Village",
      body: (
        <>
          <p>
            Automated estimates struggle here: the homes are large, the condition range is wide, and a fully restored house
            and one awaiting a new roof can sit side by side. Buyers do best by touring on the June Home and Garden Tour,
            watching listings for several months, and pricing in historic-district review for any planned exterior work.
            Sellers do best with a valuation built from hand-picked comparable sales, clear records of past commission
            approvals, and marketing that reaches buyers across Metro Detroit and beyond.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run brokerage that has helped Metro Detroit buyers and
            sellers since 2003, with more than $100 million closed and a 5.0-star rating across 110+ Google reviews.
            Broker-owner <strong>Sundus Lewis</strong>{" "}has 20+ years of experience pricing distinctive and high-end
            homes. We share public data so you can decide for yourself; we don&rsquo;t steer buyers toward or away from any
            neighborhood.{" "}
            <a href="/home-value" style={link}>Get a free valuation</a>, browse{" "}
            <a href="/homes?location=Detroit" style={link}>Detroit listings</a>, or compare other historic estate areas
            such as <a href="/luxury-homes-in-grosse-pointe" style={link}>Grosse Pointe</a>{" "}and the{" "}
            <a href="/most-expensive-neighborhoods-metro-detroit" style={link}>most expensive neighborhoods in Metro
            Detroit</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Historic Indian Village Association; City of Detroit Historic District Commission and staff report
            HDC2025-00028; National Park Service; Wikipedia; Movoto; NeighborhoodScout; U.S. Census ACS via HomeSnacks;
            Michigan Department of Treasury; City of Detroit. Figures are approximate and reviewed December 2026.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Indian Village: common questions",
  faqs: [
    {
      question: "How much do homes in Indian Village, Detroit cost?",
      answer:
        "In December 2026, Movoto showed a median list price of about $577,450 in Indian Village, up 15.5% year over year, with about $166 per square foot and 16 active listings. NeighborhoodScout models the median home value at about $668,785. Prices vary widely with size and condition, so recent comparable sales are the best guide for any specific home.",
    },
    {
      question: "Is Indian Village a historic district?",
      answer:
        "Yes, at two levels. Indian Village became a City of Detroit local historic district on June 20, 1971, the city's second, and was listed on the National Register of Historic Places on March 24, 1972. The local designation means nearly all exterior changes need approval from the Detroit Historic District Commission.",
    },
    {
      question: "Do I need approval to replace windows in Indian Village?",
      answer:
        "Generally yes. The Detroit Historic District Commission reviews building permit applications for all exterior changes in local historic districts, including window, door, roof, porch, and fence work, using the Indian Village Elements of Design in City Code Sec. 21-2-103. File an Application for Work Approval and confirm the scope with commission staff before starting work.",
    },
    {
      question: "What streets are in Indian Village?",
      answer:
        "Burns, Iroquois, and Seminole, between Mack Avenue to the north and East Jefferson Avenue to the south, on Detroit's east side. The district includes more than 350 homes.",
    },
    {
      question: "Who designed the homes in Indian Village?",
      answer:
        "Architects who worked in Indian Village include Albert Kahn, Louis Kamper, William Stratton, C. Howard Crane, Chittenden & Kotting, and Smith, Hinchman & Grylls, according to the Historic Indian Village Association. Styles include Colonial Revival, Georgian Revival, Tudor Revival, and Renaissance Revival.",
    },
    {
      question: "How is Indian Village different from Palmer Woods?",
      answer:
        "Both are historic Detroit neighborhoods of large early-1900s homes, but Indian Village is a local historic district where nearly all exterior changes need Historic District Commission approval, while Palmer Woods is on the National Register but was not a local district as of its association's 2025 report. Indian Village is on the east side between Mack and Jefferson; Palmer Woods is north of Seven Mile at Woodward.",
    },
    {
      question: "When is the Indian Village Home and Garden Tour?",
      answer:
        "Each June. The tour began in 1976 and is described by the association as Michigan's second-oldest historic home tour. The 2026 tour was held June 6 and 7 and featured five homes and three gardens, with tickets at $35 in advance or $40 at the door.",
    },
  ],
  related: [
    { href: "/luxury-homes-grosse-pointe-park", label: "Luxury homes in Grosse Pointe Park" },
    { href: "/palmer-woods-homes-for-sale", label: "Palmer Woods homes for sale" },
    { href: "/richest-neighborhoods-in-detroit", label: "Richest neighborhoods in Detroit" },
    { href: "/most-expensive-neighborhoods-metro-detroit", label: "Most expensive neighborhoods in Metro Detroit" },
    { href: "/luxury-homes-in-grosse-pointe", label: "Luxury homes in Grosse Pointe" },
    { href: "/michigan-property-taxes-explained", label: "Michigan property taxes explained" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/home-value", label: "What's my home worth? (free valuation)" },
  ],
  ctaHeading: "Buying or selling in Indian Village?",
  ctaBody: (
    <>
      We&rsquo;ll price an Indian Village home from the neighborhood&rsquo;s own sales, account for historic-district
      rules, and market it to buyers across Metro Detroit. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free valuation" },
  metaTitle: "Indian Village Homes for Sale, Detroit (2026): Prices & Rules",
  metaDescription:
    "Indian Village, Detroit: 350+ historic homes on Burns, Iroquois and Seminole, median list ~$577K (Movoto), and why its 1971 local historic district status means exterior work needs city approval.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
