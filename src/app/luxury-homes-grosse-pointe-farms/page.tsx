import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const tableWrap = { overflowX: "auto", border: "1px solid var(--line)", borderRadius: 8, background: "#fff" } as const;
const table = { width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 14, textAlign: "left" } as const;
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

/* Movoto market-trends pages, all read December 8, 2026. Census 2020 + land area via Wikipedia. */
const pointes = [
  {
    name: "Grosse Pointe Farms",
    pop: "10,148",
    land: "2.75 sq mi",
    median: "$444,950",
    listings: "54",
    feature: "Lake Shore Road estates, The Hill, Pier Park, Country Club of Detroit",
  },
  {
    name: "Grosse Pointe Shores",
    pop: "2,647",
    land: "1.11 sq mi",
    median: "$877,500",
    listings: "17",
    feature: "Smallest population; almost all residential; split between Wayne and Macomb counties",
  },
  {
    name: "Grosse Pointe Park",
    pop: "11,595",
    land: "2.17 sq mi",
    median: "$492,250",
    listings: "34",
    feature: "About 3.5 miles of border with Detroit; Windmill Pointe Park on the lake",
  },
  {
    name: "Grosse Pointe (City)",
    pop: "5,678",
    land: "1.06 sq mi",
    median: "$414,500",
    listings: "50",
    feature: "Smallest land area of the five; built around the Village shopping district",
  },
  {
    name: "Grosse Pointe Woods",
    pop: "16,487",
    land: "3.24 sq mi",
    median: "$325,000",
    listings: "89",
    feature: "Largest by population and land; the only Pointe with no Lake St. Clair shoreline",
  },
];

const market = [
  { measure: "Homes for sale", value: "54 (8 new in the last 7 days)", source: "Movoto, Dec 8, 2026" },
  { measure: "Median list price", value: "$444,950 (down 12.8% year over year)", source: "Movoto, Dec 8, 2026" },
  { measure: "Median list price per sq ft", value: "$224 (down 10.4% year over year)", source: "Movoto, Dec 8, 2026" },
  { measure: "Average days on market", value: "66 (vs. 44 a year earlier)", source: "Movoto, Dec 8, 2026" },
  { measure: "Median home size listed", value: "2,062 sq ft", source: "Movoto, Dec 8, 2026" },
  { measure: "Median house or condo value", value: "$482,362", source: "City-Data (Census-based), 2024" },
];

const data: GuidePageData = {
  slug: "luxury-homes-grosse-pointe-farms",
  crumbLabel: "Luxury Homes in Grosse Pointe Farms",
  eyebrow: "Luxury neighborhood guide · Grosse Pointe Farms, MI · 2026",
  h1: (
    <>
      Luxury Homes in <span style={{ color: "var(--s-gold)" }}>Grosse Pointe Farms</span>
    </>
  ),
  h1Text: "Luxury Homes in Grosse Pointe Farms, MI (2026): Lake Shore Road, Pier Park & Prices",
  sub: (
    <>
      Grosse Pointe Farms has a citywide median list price in the mid-$400Ks and some of the most valuable lakefront
      estates in Michigan. In the Farms, the street sets the price, not the city name. Here is how the Farms compares
      with the other four Pointes, what Lake Shore Road and Pier Park mean for value, and what the market looks like in
      December 2026.
    </>
  ),
  bullets: [
    "2.75 sq mi of land, 10,148 residents (2020 Census)",
    "Residents-only Pier Park with marina and beach",
    "Median list price $444,950 and 54 homes for sale, Dec 8, 2026",
  ],
  publishedISO: "2026-12-08",
  publishedLabel: "December 8, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Grosse Pointe Farms is a lakefront city of about <strong>10,148 residents</strong>{" "}(2020 Census) on Lake St.
            Clair, roughly 10 miles east of downtown Detroit, in Wayne County. It covers 12.32 square miles in total, but
            only <strong>2.75 square miles is land</strong>; the other 9.57 square miles is water. It was incorporated as a
            village in 1893 and became a city in 1949. WorldPopulationReview projects a 2026 population of about 9,647.
          </p>
          <p>
            For a luxury buyer, the Farms is three markets in one city. There are the <strong>Lake Shore Road</strong>{" "}
            waterfront estates, which sit in the top tier of the Metro Detroit market. There are the historic homes on the
            blocks between Lake Shore Road and Kercheval Avenue, many within walking distance of <strong>The Hill</strong>{" "}
            business district. And there are the smaller homes farther from the lake that pull the citywide median down.
            Every Farms resident, wherever they live, gets access to the city&rsquo;s residents-only lakefront park,
            <strong> Pier Park</strong>.
          </p>
          <p style={note}>
            Sources: U.S. Census 2020, land and water area, and incorporation dates via Wikipedia, &ldquo;Grosse Pointe
            Farms, Michigan&rdquo; (reviewed December 2026); WorldPopulationReview (2026 projection, approximate).
          </p>
        </>
      ),
    },
    {
      heading: "Grosse Pointe Farms vs. the other four Pointes",
      body: (
        <>
          <p>
            &ldquo;Grosse Pointe&rdquo; is five separate cities, each with its own government, services, and housing
            stock. Our{" "}
            <a href="/luxury-homes-in-grosse-pointe" style={link}>guide to all five Grosse Pointes</a>{" "}covers the big
            picture. Here is how they compare on size and current asking prices:
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Pointe</th>
                  <th style={th}>2020 pop.</th>
                  <th style={th}>Land area</th>
                  <th style={th}>Median list price</th>
                  <th style={th}>For sale</th>
                  <th style={th}>What sets it apart</th>
                </tr>
              </thead>
              <tbody>
                {pointes.map((p) => (
                  <tr key={p.name}>
                    <td style={{ ...td, fontWeight: 600 }}>{p.name}</td>
                    <td style={td}>{p.pop}</td>
                    <td style={td}>{p.land}</td>
                    <td style={td}>{p.median}</td>
                    <td style={td}>{p.listings}</td>
                    <td style={td}>{p.feature}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The quotable takeaway: <strong>Grosse Pointe Farms has a lower median asking price than Grosse Pointe Park
            and roughly half the Shores&rsquo; median, yet it shares the same Lake Shore Road waterfront the Shores is
            known for.</strong>{" "}That isn&rsquo;t a contradiction. The Farms has about two and a half times the land of
            the Shores, so it holds a much wider range of homes. A citywide median blends a modest side-street house with a
            lakefront estate. If you shop the Farms by its median, you will misread it in both directions.
          </p>
          <p>Other differences that matter when you buy:</p>
          <ul style={list}>
            <li>
              <strong>It borders Detroit.</strong>{" "}The Farms borders Detroit to the west. The Shores does
              not.
            </li>
            <li>
              <strong>It has a real downtown.</strong>{" "}The Hill, on Kercheval Avenue, gives the Farms a walkable
              business district. The Shores is almost entirely residential.
            </li>
            <li>
              <strong>It is entirely in Wayne County.</strong>{" "}Unlike the Shores, there is no county line to check
              inside the Farms, which keeps tax and school questions simpler.
            </li>
            <li>
              <strong>It is one of the &ldquo;southern Pointes.&rdquo;</strong>{" "}Wikipedia groups the City, the Park,
              and the Farms as the southern Pointes, which it describes as older and more densely built than the northern
              Pointes (the Woods and the Shores).
            </li>
          </ul>
          <p style={note}>
            Sources: Movoto market-trends pages for each city (median list price and active listings, all read December 8,
            2026); U.S. Census 2020 population and land area via Wikipedia articles for each city (reviewed December 2026).
            Listing portals sort homes by the city named on the listing, so counts are approximate. Asking prices are not
            sale prices.
          </p>
        </>
      ),
    },
    {
      heading: "Lake Shore Road in the Farms",
      body: (
        <>
          <p>
            Lake Shore Road follows the Lake St. Clair shoreline through the Farms and on into the Shores. The homes on
            its lake side are the trophy tier of the Farms market: estate lots with direct frontage and open views across
            the lake. The road&rsquo;s history shows in its landmarks. The <strong>Grosse Pointe War Memorial</strong>{" "}
            began as the Russell A. Alger Jr. House, known as &ldquo;the Moorings.&rdquo; It was
            designed by architect Charles A. Platt, built in 1910, and listed on the National Register of Historic Places
            on July 8, 1982.
          </p>
          <p>What drives value on the lake side of Lake Shore Road:</p>
          <ul style={list}>
            <li>
              <strong>Frontage and lot depth.</strong>{" "}Wider frontage and more distance between the road, the house,
              and the water command a premium. Two estates of similar size can price very differently on frontage alone.
            </li>
            <li>
              <strong>The seawall.</strong>{" "}Lake St. Clair water levels rise and fall over the years. A sound breakwall
              is a must; a failing one is a major line item. Ask for its age, any engineering reports, and permits.
            </li>
            <li>
              <strong>Boat access.</strong>{" "}A private dock adds value for boaters. A home without one still has the
              option of the city&rsquo;s Pier Park marina (see below), subject to availability.
            </li>
            <li>
              <strong>Flood zone and insurance.</strong>{" "}Check the FEMA flood map for the parcel and get an insurance
              quote before you write an offer. It affects carrying cost and lender requirements.
            </li>
            <li>
              <strong>Condition and pedigree.</strong>{" "}Many lakefront homes are older estates. A restored home with
              updated systems sells differently from one that needs a full renovation, even with the same frontage.
            </li>
          </ul>
          <p>
            The land side of Lake Shore Road and the streets just inland cost less than true waterfront but keep the
            lakeside address, and some lots have lake views. For open-lake versus canal frontage across the whole
            shoreline, see our{" "}
            <a href="/lake-st-clair-waterfront-homes" style={link}>Lake St. Clair waterfront homes guide</a>.
          </p>
          <p style={note}>
            Source: Wikipedia, &ldquo;Grosse Pointe War Memorial&rdquo; (original name, architect, year built, National
            Register listing date), reviewed December 2026. We don&rsquo;t publish asking prices for individual estates;
            ask us for current waterfront comparables.
          </p>
        </>
      ),
    },
    {
      heading: "Pier Park: the Farms' residents-only lakefront",
      body: (
        <>
          <p>
            The city calls <strong>Pier Park</strong>{" "}&ldquo;the jewel of the City.&rdquo; It is how most Farms
            residents use the lake: the city lists a large picnic area, a lakefront pool, beach access, a marina, and a
            recreation building for events. The beach has a lap swim lane and a kayak launch area.
          </p>
          <ul style={list}>
            <li>
              <strong>Residents only.</strong>{" "}Entry uses a Resident Park Pass, available to people who live
              permanently in Grosse Pointe Farms, age 8 and up. Tenants qualify with a valid Residence Verification Form
              and Certificate of Occupancy. Passes run January 1 to December 31.
            </li>
            <li>
              <strong>Guests.</strong>{" "}Each pass carries ten guest privileges, and guests must be with their resident
              host.
            </li>
            <li>
              <strong>The pool is being rebuilt.</strong>{" "}The city&rsquo;s Pier Park Aquatic Facility project began in
              spring 2026, and the city says the new facility will be constructed in 2026. Check the city&rsquo;s
              construction updates for the current status.
            </li>
            <li>
              <strong>The marina.</strong>{" "}If you are buying an inland home with a boat in mind, ask the Parks and
              Recreation office about boat well sizes, availability, and any waiting list before you rely on it.
            </li>
          </ul>
          <p>
            Pier Park is part of why an inland Farms home can make sense for a lake-minded buyer: you get swimming,
            boating, and lakefront picnics without paying the Lake Shore Road premium. It is also why the Farms address
            itself carries value. A home just over the line in a neighboring city doesn&rsquo;t come with a Pier Park
            pass.
          </p>
          <p style={note}>
            Sources: City of Grosse Pointe Farms, &ldquo;Lake St. Clair&rdquo; page, Park Pass Application, Pier Park
            Pool and Beach, and Pier Park Aquatic Complex Project pages (grossepointefarms.org), reviewed December 2026.
            Rules and fees are set by the city.
          </p>
        </>
      ),
    },
    {
      heading: "The Hill and the Country Club of Detroit",
      body: (
        <>
          <p>
            <strong>The Hill</strong>{" "}is the Farms&rsquo; downtown, a business district on Kercheval Avenue with free
            on-street parking. For buyers who want to walk to coffee, shops, and dinner, the blocks near The Hill are some
            of the most sought-after in the city, and that convenience is part of the price.
          </p>
          <p>
            The Farms is also home to the <strong>Country Club of Detroit</strong>, founded in 1897. Its Tudor Revival
            clubhouse was designed by Smith, Hinchman &amp; Grylls in 1927. The course was redesigned by H. S. Colt in
            1912 and fully redesigned by Robert Trent Jones Sr. in 1952, with a Tom Doak renovation in 2010. It hosted the
            U.S. Amateur in 1915 and again in 1954, when Arnold Palmer won his first USGA title, and the U.S. Senior
            Amateur in 2021. Membership is private and separate from buying a home; living nearby doesn&rsquo;t include
            access.
          </p>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Grosse Pointe Farms, Michigan&rdquo; (The Hill, Kercheval Avenue) and &ldquo;Country
            Club of Detroit&rdquo; (founding, architecture, course history, events); City of Grosse Pointe Farms (parking),
            all reviewed December 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Schools: Grosse Pointe Public School System",
      body: (
        <>
          <p>
            Grosse Pointe Farms is served by the <strong>Grosse Pointe Public School System (GPPSS)</strong>, the same
            district that serves most of the five Pointes. Most of the Farms feeds <strong>Grosse Pointe South High
            School</strong>; a northwest section of the city is served by Grosse Pointe North High School.
          </p>
          <p>
            Because elementary and middle school assignments depend on the address, confirm the schools for the exact
            parcel with the district before you make an offer. Don&rsquo;t rely on a listing description. For how the
            district compares regionally, see our{" "}
            <a href="/best-school-districts-metro-detroit" style={link}>Metro Detroit school districts guide</a>.
          </p>
          <p style={note}>
            Source: Wikipedia, &ldquo;Grosse Pointe Farms, Michigan&rdquo; (school district and high schools), reviewed
            December 2026. School boundaries can change; verify with GPPSS.
          </p>
        </>
      ),
    },
    {
      heading: "Prices and the market right now",
      body: (
        <>
          <div style={tableWrap}>
            <table style={{ ...table, minWidth: 560 }}>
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
            Two things stand out. First, the market has cooled from a year ago: the median asking price is down 12.8%,
            price per square foot is down 10.4%, and homes are sitting about 66 days on average versus 44 a year earlier.
            That gives buyers more room to negotiate and means sellers need to price carefully from day one. Second, the
            median listed home is about 2,062 square feet, which tells you most of what&rsquo;s for sale is not estate
            product. The luxury tier is a small slice of the 54 listings.
          </p>
          <p>
            The two value figures measure different things. Movoto&rsquo;s numbers are <strong>asking prices</strong>{" "}
            for homes listed right now, so they shift with the mix of what&rsquo;s on the market. City-Data&rsquo;s figure
            is a Census-based estimate of what all homes are worth. Neither isolates the lakefront, which is why we price
            Farms luxury homes from street-level comparable sales, not citywide medians.
          </p>
          <p>Think of the Farms in three tiers rather than one number:</p>
          <ul style={list}>
            <li>
              <strong>Inland homes:</strong>{" "}the bulk of the listings and the reason the median sits where it does.
              These still come with the Farms address, GPPSS, and a Pier Park pass.
            </li>
            <li>
              <strong>Historic homes near the lake and The Hill:</strong>{" "}larger lots, older architecture, and
              walkability. Pricing here depends on condition and the specific block.
            </li>
            <li>
              <strong>Lake Shore Road waterfront:</strong>{" "}a thin, top-of-market tier where frontage, seawall, and
              condition decide price, and where some homes trade privately.
            </li>
          </ul>
          <p>
            Browse{" "}
            <a href="/homes?location=Grosse%20Pointe%20Farms" style={link}>current Grosse Pointe Farms listings</a>, or
            compare the Farms with other top addresses in{" "}
            <a href="/most-expensive-neighborhoods-metro-detroit" style={link}>
              the richest and most expensive neighborhoods in Metro Detroit
            </a>
            .
          </p>
          <p style={note}>
            Sources: Movoto market trends for Grosse Pointe Farms (December 8, 2026); City-Data (2024 estimate). Figures
            are approximate.
          </p>
        </>
      ),
    },
    {
      heading: "Property taxes and carrying costs",
      body: (
        <>
          <p>
            City-Data&rsquo;s Census-based estimate puts the median property tax paid in Grosse Pointe Farms at
            <strong> $8,741 a year</strong>{" "}for homes with a mortgage (about 1.8% of value) and <strong>$7,476</strong>{" "}
            for homes without one (about 1.6%), in 2024. Those are medians across all homes. A Lake Shore Road estate will
            pay far more, and your bill as a new owner may not match the seller&rsquo;s.
          </p>
          <ul style={list}>
            <li>
              <strong>Uncapping.</strong>{" "}Michigan caps a home&rsquo;s taxable value while the owner keeps it, then
              resets it to half of market value the year after it sells. On a long-held Farms home, the seller&rsquo;s bill
              can be well below what yours will be. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}estimates the
              new bill.
            </li>
            <li>
              <strong>Two bills a year.</strong>{" "}The city collects summer taxes from July 1 through September 15
              without penalty and winter taxes from December 1 through February 14 without penalty. Postmarks are not
              accepted as proof of payment.
            </li>
            <li>
              <strong>Second home?</strong>{" "}If the home won&rsquo;t be your primary residence, you won&rsquo;t get the
              Principal Residence Exemption, and the school operating millage applies in full.
            </li>
            <li>
              <strong>Waterfront upkeep.</strong>{" "}Seawall maintenance, dock work, and flood insurance are real costs on
              lakefront homes. Budget for them alongside taxes.
            </li>
          </ul>
          <p style={note}>
            Sources: City-Data (2024 property tax estimates); City of Grosse Pointe Farms Treasury, Tax Bill Due Dates
            (reviewed December 2026); Michigan General Property Tax Act (uncapping). The city publishes current millage
            rates; ask us for a specific parcel&rsquo;s actual bills.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Grosse Pointe Farms",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run brokerage based in Troy, in Oakland County, and we
            represent luxury buyers and sellers across Metro Detroit, including the Grosse Pointes. Broker-owner Sundus
            Lewis has more than 20 years in the business, and the brokerage has been selling homes since 2003, with more
            than $100 million closed and a 5.0-star rating across 115+ Google reviews.
          </p>
          <ul style={list}>
            <li>
              <strong>Buyers:</strong>{" "}we confirm the schools, flood zone, and real tax bill for any address before you
              offer, and we pull comparables from the same tier and the same kind of street, not the citywide median.
            </li>
            <li>
              <strong>Sellers:</strong>{" "}with days on market up and asking prices down from a year ago, pricing right at
              launch matters more than it did a year ago. We price against same-tier sales and can market discreetly. See
              how{" "}
              <a href="/off-market-luxury-homes-metro-detroit" style={link}>private and off-market sales</a>{" "}work.
            </li>
          </ul>
          <p>
            Looking at the Shores too? Read our{" "}
            <a href="/luxury-homes-grosse-pointe-shores" style={link}>Grosse Pointe Shores luxury guide</a>. Ready to talk
            numbers? Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: U.S. Census 2020 and area data via Wikipedia; City of Grosse Pointe Farms; Movoto (December 8, 2026);
            City-Data (2024); WorldPopulationReview (2026 projection). Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Grosse Pointe Farms luxury homes: common questions",
  faqs: [
    {
      question: "How much does a home cost in Grosse Pointe Farms, MI?",
      answer:
        "On December 8, 2026, Movoto showed 54 homes for sale in Grosse Pointe Farms with a median list price of $444,950, down 12.8% from a year earlier, and a median of $224 per square foot. City-Data's Census-based estimate put the median home value at $482,362 in 2024. Lake Shore Road waterfront estates sell far above the citywide median.",
    },
    {
      question: "Is Grosse Pointe Farms the same as Grosse Pointe?",
      answer:
        "No. Grosse Pointe Farms is one of five separate cities: Grosse Pointe, Grosse Pointe Park, Grosse Pointe Farms, Grosse Pointe Woods, and Grosse Pointe Shores. The Farms has about 2.75 square miles of land and 10,148 residents (2020 Census), its own downtown called The Hill, and its own residents-only lakefront park, Pier Park.",
    },
    {
      question: "How is Grosse Pointe Farms different from Grosse Pointe Shores?",
      answer:
        "The Farms is about two and a half times the Shores' land area, has a walkable downtown (The Hill), borders Detroit, and sits entirely in Wayne County. The Shores is smaller, almost all residential, and split between Wayne and Macomb counties. Both have Lake Shore Road waterfront estates. On December 8, 2026, Movoto showed a median list price of $444,950 in the Farms versus $877,500 in the Shores, because the Farms has a much wider range of homes.",
    },
    {
      question: "Can non-residents use Pier Park in Grosse Pointe Farms?",
      answer:
        "Only as guests. Pier Park entry uses a Resident Park Pass for people who live permanently in Grosse Pointe Farms (tenants qualify with the city's residence verification). Each pass includes ten guest privileges, and guests must be accompanied by their resident host.",
    },
    {
      question: "What school district serves Grosse Pointe Farms?",
      answer:
        "Grosse Pointe Public School System. Most of the Farms is served by Grosse Pointe South High School, and a northwest section is served by Grosse Pointe North High School. Confirm the assigned schools for the exact address with the district before you buy.",
    },
    {
      question: "How much are property taxes in Grosse Pointe Farms?",
      answer:
        "City-Data's 2024 Census-based estimate puts the median property tax at $8,741 a year for homes with a mortgage and $7,476 for homes without one. A buyer's bill can be much higher than the seller's because Michigan uncaps taxable value after a sale, so ask for the parcel's actual bills and estimate the post-sale amount.",
    },
    {
      question: "What should I check before buying a Lake Shore Road home in the Farms?",
      answer:
        "Confirm the FEMA flood zone and get an insurance quote, check the age and condition of the seawall and any dock permits, verify the school assignment, and estimate the property tax bill after uncapping. Waterfront comparables should match frontage, lot depth, and condition, not just square footage.",
    },
  ],
  related: [
    { href: "/luxury-homes-grosse-pointe-park", label: "Luxury homes in Grosse Pointe Park" },
    { href: "/luxury-homes-in-grosse-pointe", label: "Luxury homes in the five Grosse Pointes" },
    { href: "/luxury-homes-grosse-pointe-shores", label: "Luxury homes in Grosse Pointe Shores" },
    { href: "/lake-st-clair-waterfront-homes", label: "Lake St. Clair waterfront homes" },
    { href: "/most-expensive-neighborhoods-metro-detroit", label: "Richest & most expensive neighborhoods" },
    { href: "/best-school-districts-metro-detroit", label: "Best school districts in Metro Detroit" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/off-market-luxury-homes-metro-detroit", label: "Off-market luxury homes" },
  ],
  ctaHeading: "Buying or selling in Grosse Pointe Farms?",
  ctaBody: (
    <>
      We&rsquo;ll confirm the schools and real tax bill for any address and pull comparables from the right tier and the
      right street. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free home valuation" },
  metaTitle: "Luxury Homes in Grosse Pointe Farms, MI (2026): Lake Shore Road & Prices",
  metaDescription:
    "Grosse Pointe Farms luxury guide: Lake Shore Road estates, residents-only Pier Park, GPPSS schools, how the Farms compares with the other four Pointes, Dec 2026 prices ($444,950 median list), and taxes.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
