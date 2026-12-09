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

/* Movoto market-trends pages read December 8, 2026 (Park re-checked December 9, 2026, unchanged).
   Census 2020 + land area via Wikipedia. Same figures as /luxury-homes-grosse-pointe-farms. */
const pointes = [
  {
    name: "Grosse Pointe Park",
    pop: "11,595",
    land: "2.17 sq mi",
    median: "$492,250",
    listings: "34",
    feature: "About 3.5 miles of border with Detroit; residents-only Windmill Pointe Park",
  },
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
  { measure: "Homes for sale", value: "34 (1 new in the last 7 days)", source: "Movoto, Dec 9, 2026" },
  { measure: "Median list price", value: "$492,250 (up 9.6% year over year)", source: "Movoto, Dec 9, 2026" },
  { measure: "Median list price per sq ft", value: "$193 (down 14.2% year over year)", source: "Movoto, Dec 9, 2026" },
  { measure: "Average days on market", value: "83 (vs. 73 a year earlier)", source: "Movoto, Dec 9, 2026" },
  { measure: "Median home size listed", value: "2,239 sq ft (up 22.8% year over year)", source: "Movoto, Dec 9, 2026" },
  { measure: "Median house or condo value", value: "$516,302", source: "City-Data (Census-based), 2024" },
];

const data: GuidePageData = {
  slug: "luxury-homes-grosse-pointe-park",
  crumbLabel: "Luxury Homes in Grosse Pointe Park",
  eyebrow: "Luxury neighborhood guide · Grosse Pointe Park, MI · 2026",
  h1: (
    <>
      Luxury Homes in <span style={{ color: "var(--s-gold)" }}>Grosse Pointe Park</span>
    </>
  ),
  h1Text: "Luxury Homes in Grosse Pointe Park, MI (2026): Windmill Pointe, Parks & Prices",
  sub: (
    <>
      Grosse Pointe Park is the Pointe at the Detroit end of the lakeshore, where Lake St. Clair meets the Detroit River.
      Its median asking price is up from a year ago, but its price per square foot is down. Here is what that means, how
      the Park compares with the other four Pointes, what Windmill Pointe Drive and the city&rsquo;s parks mean for value,
      and what the market looks like in December 2026.
    </>
  ),
  bullets: [
    "2.17 sq mi of land, 11,595 residents (2020 Census)",
    "Windmill Pointe Park: pool, marina, fishing pier",
    "Median list price $492,250 and 34 homes for sale, Dec 2026",
  ],
  publishedISO: "2026-12-09",
  publishedLabel: "December 9, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Grosse Pointe Park is a lakefront city of about <strong>11,595 residents</strong>{" "}(2020 Census) in Wayne
            County. It covers 3.71 square miles in total, of which <strong>2.17 square miles is land</strong>{" "}and 1.54
            square miles is water. It was incorporated as a village in 1907 and as a city in 1950. Wikipedia places it about
            7 miles east of downtown Detroit; Wayne County&rsquo;s community profile says about 6 miles. Either way, it is
            the Pointe closest to downtown.
          </p>
          <p>
            For a luxury buyer, the Park has two defining features. The first is <strong>Windmill Pointe Drive</strong>, the
            lakeshore street at the point where Lake St. Clair meets the Detroit River, lined with large, architecturally
            significant homes. The second is the city&rsquo;s park system, led by <strong>Windmill Pointe Park</strong>, the
            city&rsquo;s lakefront park with an Olympic-size pool and a marina. Between them sit blocks of pre-war homes on
            streets like Bishop, Kensington, and Three Mile Drive.
          </p>
          <p>
            The quotable number for December 2026: the Park&rsquo;s <strong>median list price is up 9.6% from a year ago,
            but its median price per square foot is down 14.2%</strong>. The median listed home is 22.8% larger than a year
            ago. In plain terms, bigger homes are on the market, not higher prices for the same home.
          </p>
          <p style={note}>
            Sources: U.S. Census 2020, land and water area, incorporation dates, and distance via Wikipedia, &ldquo;Grosse
            Pointe Park, Michigan&rdquo; (reviewed December 2026); Wayne County, &ldquo;Our Communities: Grosse Pointe
            Park&rdquo; (distance and street names); Movoto market trends (December 9, 2026). Figures are approximate, 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Grosse Pointe Park vs. the other four Pointes",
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
            The quotable takeaway: <strong>Grosse Pointe Park has the second-highest median asking price of the five
            Pointes, behind only the Shores, and it fits more residents than the Farms onto about a fifth less
            land.</strong>{" "}Its housing stock runs from
            dense brick blocks to lakeshore estates. As with every Pointe, the citywide median blends those very different
            homes, so read it as a starting point, not a price for any one street.
          </p>
          <p>Other differences that matter when you buy:</p>
          <ul style={list}>
            <li>
              <strong>It has the longest Detroit edge.</strong>{" "}Wikipedia says the Park has about 3.5 miles of border
              with Detroit: one stretch between Alter Road and Wayburn to the southwest, and another along Mack Avenue to
              the northwest. Its third land border is with the City of Grosse Pointe along Cadieux Road.
            </li>
            <li>
              <strong>It is entirely in Wayne County.</strong>{" "}Unlike the Shores, there is no county line to check
              inside the Park.
            </li>
            <li>
              <strong>It has its own business districts.</strong>{" "}Wikipedia lists Kercheval, Mack, and Charlevoix
              avenues as the Park&rsquo;s main commercial areas (more below).
            </li>
            <li>
              <strong>It is one of the &ldquo;southern Pointes.&rdquo;</strong>{" "}Wikipedia groups the City, the Park,
              and the Farms as the southern Pointes, which it describes as older and more densely built than the northern
              Pointes (the Woods and the Shores).
            </li>
          </ul>
          <p style={note}>
            Sources: Movoto market-trends pages for each city (median list price and active listings, read December 8,
            2026; Grosse Pointe Park re-checked December 9, 2026, unchanged); U.S. Census 2020 population and land area via
            Wikipedia articles for each city (reviewed December 2026). Listing portals sort homes by the city named on the
            listing, so counts are approximate. Asking prices are not sale prices.
          </p>
        </>
      ),
    },
    {
      heading: "Why the Detroit border matters for buyers",
      body: (
        <>
          <p>
            The Park&rsquo;s history is tied to that border. The area was once the Village of Fairview in Grosse Pointe
            Township. When Detroit annexed the western part of Fairview in 1907, residents east of Alter Road incorporated
            as the Village of Grosse Pointe Park that same year to avoid further annexation. Alter Road has marked the line
            ever since.
          </p>
          <p>For a buyer, the border has practical consequences, not just a place on the map:</p>
          <ul style={list}>
            <li>
              <strong>Check the city on the deed, not the mailing address.</strong>{" "}Homes on either side of Alter Road
              and Mack Avenue can look similar, but they sit in different cities with different property taxes, city
              services, schools, and park access. Confirm the municipality on the tax record.
            </li>
            <li>
              <strong>Schools follow the city line.</strong>{" "}A Grosse Pointe Park address is in the Grosse Pointe Public
              School System. A home across the border is not.
            </li>
            <li>
              <strong>Park access follows the city line.</strong>{" "}The Park&rsquo;s resident amenities, including
              Windmill Pointe Park, go with a Grosse Pointe Park address.
            </li>
            <li>
              <strong>Downtown is close.</strong>{" "}At about 6 to 7 miles from downtown Detroit, the Park is the closest of the
              Pointes to the city, reached via Jefferson Avenue, which also runs past the Park&rsquo;s City Hall.
            </li>
          </ul>
          <p>
            We don&rsquo;t publish a block-by-block price gradient from Alter Road to Windmill Pointe because no public
            source we trust measures one. What the sources do describe is the range of housing: Wikipedia notes
            densely packed brick homes on the west side of the city and mansions on the lakeshore, plus a northwest section
            known as the &ldquo;Cabbage Patch&rdquo; with multi-family housing. For a specific street, we pull comparable
            sales rather than guess. If you are weighing historic architecture on the Detroit side as well, compare our
            guide to{" "}
            <a href="/indian-village-detroit-homes" style={link}>historic homes in Detroit&rsquo;s Indian Village</a>.
          </p>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Grosse Pointe Park, Michigan&rdquo; (history, borders, housing description),
            reviewed December 2026; City of Grosse Pointe Park, Facilities directory (City Hall at 15115 E. Jefferson).
          </p>
        </>
      ),
    },
    {
      heading: "Windmill Pointe Drive: the Park's waterfront",
      body: (
        <>
          <p>
            <strong>Windmill Pointe</strong>{" "}is the neighborhood at the point where Lake St. Clair meets the Detroit
            River. Wayne County&rsquo;s profile of the Park names Windmill Pointe Drive first among streets that each have
            &ldquo;dozens of large, architecturally significant homes,&rdquo; along with Bishop, Kensington, Yorkshire,
            Edgemont Park, Three Mile Drive, Devonshire, Buckingham, Berkshire, Balfour, Middlesex, and Nottingham. Both
            the county and Wikipedia note that many pre-war homes in the Park were designed by noted architects and built
            with quality materials, and that some lakeshore homes are multimillion-dollar mansions.
          </p>
          <p>What drives value on the water side of Windmill Pointe Drive:</p>
          <ul style={list}>
            <li>
              <strong>Frontage and the view.</strong>{" "}At the river mouth, the view and the angle to the open lake vary
              by lot. Wider frontage and a more open view command a premium.
            </li>
            <li>
              <strong>The seawall.</strong>{" "}Lake St. Clair water levels rise and fall over the years. A sound breakwall
              is a must; a failing one is a major line item. Ask for its age, any engineering reports, and permits.
            </li>
            <li>
              <strong>Boat access.</strong>{" "}A private dock adds value for boaters. Without one, residents can look at
              the city&rsquo;s marina at Windmill Pointe Park (see below), subject to availability.
            </li>
            <li>
              <strong>Flood zone and insurance.</strong>{" "}Check the FEMA flood map for the parcel and get an insurance
              quote before you write an offer. It affects carrying cost and lender requirements.
            </li>
            <li>
              <strong>Age and condition.</strong>{" "}NeighborhoodScout reports that much of the Park&rsquo;s housing was
              built before World War II. A restored older home with updated systems sells differently from one that needs a
              full renovation, even on the same stretch of water.
            </li>
          </ul>
          <p>
            For open-lake versus canal frontage across the whole shoreline, see our{" "}
            <a href="/lake-st-clair-waterfront-homes" style={link}>Lake St. Clair waterfront homes guide</a>.
          </p>
          <p style={note}>
            Sources: Wikipedia, &ldquo;Grosse Pointe Park, Michigan&rdquo;; Wayne County, &ldquo;Our Communities: Grosse
            Pointe Park&rdquo;; NeighborhoodScout, Grosse Pointe Park (housing age), all reviewed December 2026. We
            don&rsquo;t publish asking prices for individual estates; ask us for current waterfront comparables.
          </p>
        </>
      ),
    },
    {
      heading: "Windmill Pointe Park and Patterson Park",
      body: (
        <>
          <p>
            The city lists two parks in its facilities directory, and together they are how most Park residents use the
            lake.
          </p>
          <ul style={list}>
            <li>
              <strong>Windmill Pointe Park</strong>{" "}(Barrington and Windmill Pointe Drive) is what the city calls
              &ldquo;Grosse Pointe Park&rsquo;s active park,&rdquo; where most recreation programs are based. The city
              lists an Olympic-size swimming pool with an accessible chair lift, a wading pool, a bath house, a marina, a
              fishing pier, four lighted tennis courts, two sand volleyball courts, a playground, and picnic areas. The
              Tompkins Community Center and the Lavins Activity Center, with theaters, a fitness center, and a gymnasium,
              are also on site. Swimming in the lake itself is not allowed.
            </li>
            <li>
              <strong>Patterson Park</strong>{" "}(16006 Essex Boulevard), formally Matthew C. Patterson Park, has a splash
              pad, three pickleball courts, a bocce court, a putting green, a nature trail, the George H. Helm Boardwalk
              along the Lake St. Clair shoreline, and lake access for non-motorized craft like windsurfers. The Hutton Ice
              Rink usually opens around Thanksgiving, weather permitting.
            </li>
            <li>
              <strong>Who can use them.</strong>{" "}Wikipedia and Wayne County both describe the lakefront park as being
              for residents. The city&rsquo;s own facility pages don&rsquo;t spell out pass or guest rules, so confirm
              current access, ID, and marina well availability with the Parks and Recreation office before you count on
              them.
            </li>
            <li>
              <strong>A new parks millage.</strong>{" "}The city reports that voters approved a 0.65-mill Parks and
              Recreation millage ($0.65 per $1,000 of taxable value) for 2027 through 2033, estimated to raise about
              $562,000 in its first year, to maintain and upgrade the parks, including the pool and marina.
            </li>
          </ul>
          <p>
            For a lake-minded buyer, the parks are part of why an inland Park home can make sense: pool, marina, and
            lakefront time without paying the Windmill Pointe Drive premium.
          </p>
          <p style={note}>
            Sources: City of Grosse Pointe Park, Facilities pages for Windmill Pointe Park and Patterson Park, and
            &ldquo;Parks &amp; Recreation Millage&rdquo; page (grossepointepark.org); Wikipedia; Wayne County, all reviewed
            December 2026. Rules and fees are set by the city. We did not find an official count of marina wells, so we
            don&rsquo;t publish one.
          </p>
        </>
      ),
    },
    {
      heading: "Kercheval in the Park, Mack, and Charlevoix",
      body: (
        <>
          <p>
            Kercheval Avenue is the spine that connects three Grosse Pointe business districts: The Hill in the Farms, the
            Village in the City of Grosse Pointe, and the Park&rsquo;s own stretch, marketed as{" "}
            <strong>&ldquo;Kercheval in the Park.&rdquo;</strong>{" "}Metromode describes it as a few blocks of
            older storefronts that feel like a throwback to 1930s and 1940s Detroit and the most alternative of the Pointes&rsquo;
            business districts. The Park also has commercial strips on <strong>Mack Avenue</strong>{" "}and{" "}
            <strong>Charlevoix</strong>, and the city&rsquo;s east side is close to the Village shopping district in
            neighboring Grosse Pointe.
          </p>
          <p>
            For buyers who want to walk to coffee and dinner, the blocks within a few minutes of Kercheval are worth a
            look. Walkability is part of what you pay for, and it varies block by block, so test the walk from the specific
            house.
          </p>
          <p style={note}>
            Sources: Metromode, &ldquo;Grosse Pointe 2.0&rdquo; (Kercheval in the Park); Wikipedia, &ldquo;Grosse Pointe
            Park, Michigan&rdquo; (Kercheval, Mack, and Charlevoix; proximity to the Village), reviewed December 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Schools: Grosse Pointe Public School System",
      body: (
        <>
          <p>
            Grosse Pointe Park is served by the <strong>Grosse Pointe Public School System (GPPSS)</strong>. Wikipedia lists
            Defer Elementary and Pierce Middle School in the Park and says all Park residents are assigned to{" "}
            <strong>Grosse Pointe South High School</strong>.
          </p>
          <p>
            Elementary assignments depend on the address, and the district has closed and consolidated buildings in past
            years, so confirm the schools for the exact parcel with GPPSS before you make an offer. Don&rsquo;t rely on a
            listing description. For how the district compares regionally, see our{" "}
            <a href="/best-school-districts-metro-detroit" style={link}>Metro Detroit school districts guide</a>.
          </p>
          <p style={note}>
            Source: Wikipedia, &ldquo;Grosse Pointe Park, Michigan&rdquo; (school district and schools), reviewed December
            2026. School boundaries can change; verify with GPPSS.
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
            Read these numbers together. The median asking price rose 9.6%, but the median price per square foot fell
            14.2%, and the median listed home grew 22.8% to about 2,239 square feet. That points to a change in the mix of
            homes for sale, not a rise in what a given home is worth. Homes are also taking longer to sell: about 83 days on
            average versus 73 a year earlier. With only 34 listings, a handful of large homes can move every one of these
            figures.
          </p>
          <p>
            The two value figures measure different things and don&rsquo;t agree. Movoto&rsquo;s $492,250 is the median{" "}
            <strong>asking price</strong>{" "}of homes listed right now. City-Data&rsquo;s $516,302 is a Census-based
            estimate of what all homes are worth, as of 2024. We show both rather than average them. Neither isolates
            Windmill Pointe Drive, which is why we price Park luxury homes from street-level comparable sales.
          </p>
          <p>
            Our own Realcomp-based market feed covers 36 Metro Detroit cities but does not yet break out Grosse Pointe Park,
            so we use Movoto for live asking prices here.
          </p>
          <p>Think of the Park in three tiers rather than one number:</p>
          <ul style={list}>
            <li>
              <strong>West-side and multi-family blocks:</strong>{" "}denser brick homes and multi-family buildings near the
              Detroit border, at the lower end of the Park&rsquo;s price range. They still come with the Park address, GPPSS, and the city&rsquo;s parks.
            </li>
            <li>
              <strong>Historic streets in the middle of the city:</strong>{" "}Bishop, Kensington, Three Mile Drive, and the
              English-named streets the county lists, where larger pre-war homes trade on architecture and condition.
            </li>
            <li>
              <strong>Windmill Pointe Drive waterfront:</strong>{" "}a thin, top-of-market tier where frontage, seawall, and
              condition decide price, and where some homes trade privately.
            </li>
          </ul>
          <p>
            Browse{" "}
            <a href="/homes?location=Grosse%20Pointe%20Park" style={link}>current Grosse Pointe Park listings</a>, or
            compare the Park with other top addresses in{" "}
            <a href="/most-expensive-neighborhoods-metro-detroit" style={link}>
              the richest and most expensive neighborhoods in Metro Detroit
            </a>
            .
          </p>
          <p style={note}>
            Sources: Movoto market trends for Grosse Pointe Park (December 9, 2026); City-Data (2024 estimate); Wayne
            County and Wikipedia (housing descriptions). Figures are approximate, 2026.
          </p>
        </>
      ),
    },
    {
      heading: "Property taxes and carrying costs",
      body: (
        <>
          <p>
            City-Data&rsquo;s Census-based estimate puts the median property tax paid in Grosse Pointe Park at
            <strong> $9,234 a year</strong>{" "}for homes with a mortgage (about 1.8% of value) and <strong>$8,997</strong>{" "}
            for homes without one (about 1.7%), in 2024. Those are medians across all homes. A Windmill Pointe Drive estate
            will pay far more, and your bill as a new owner may not match the seller&rsquo;s.
          </p>
          <ul style={list}>
            <li>
              <strong>Uncapping.</strong>{" "}Michigan caps a home&rsquo;s taxable value while the owner keeps it, then
              resets it to half of market value the year after it sells. On a long-held Park home, the seller&rsquo;s bill
              can be well below what yours will be. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}estimates the
              new bill.
            </li>
            <li>
              <strong>The new parks millage.</strong>{" "}The voter-approved 0.65-mill parks levy starts in 2027. On a home
              with $300,000 of taxable value, 0.65 mills works out to about $195 a year.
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
            Sources: City-Data (2024 property tax estimates); City of Grosse Pointe Park, Parks &amp; Recreation Millage
            page (reviewed December 2026); Michigan General Property Tax Act (uncapping). We could not confirm the
            city&rsquo;s full current millage schedule from a public source, so we don&rsquo;t publish a total rate; ask us
            for a specific parcel&rsquo;s actual bills.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Grosse Pointe Park",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run brokerage based in Troy, in Oakland County, and we
            represent luxury buyers and sellers across Metro Detroit, including the Grosse Pointes. Broker-owner Sundus
            Lewis has more than 20 years in the business, and the brokerage has been selling homes since 2003, with more
            than $100 million closed and a 5.0-star rating across 110+ Google reviews.
          </p>
          <ul style={list}>
            <li>
              <strong>Buyers:</strong>{" "}we confirm the municipality, schools, flood zone, and real tax bill for any
              address before you offer, and we pull comparables from the same tier and the same kind of street, not the
              citywide median.
            </li>
            <li>
              <strong>Sellers:</strong>{" "}with days on market up and price per square foot down from a year ago, pricing
              right at launch matters. We price against same-tier sales and can market discreetly. See how{" "}
              <a href="/off-market-luxury-homes-metro-detroit" style={link}>private and off-market sales</a>{" "}work.
            </li>
          </ul>
          <p>
            Comparing Pointes? Read our{" "}
            <a href="/luxury-homes-grosse-pointe-farms" style={link}>Grosse Pointe Farms luxury guide</a>{" "}and our{" "}
            <a href="/luxury-homes-grosse-pointe-shores" style={link}>Grosse Pointe Shores luxury guide</a>. Ready to talk
            numbers? Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: U.S. Census 2020 and area data via Wikipedia; City of Grosse Pointe Park; Wayne County; Movoto
            (December 8 and 9, 2026); City-Data (2024); NeighborhoodScout; Metromode. Figures are approximate, 2026.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Grosse Pointe Park luxury homes: common questions",
  faqs: [
    {
      question: "How much does a home cost in Grosse Pointe Park, MI?",
      answer:
        "On December 9, 2026, Movoto showed 34 homes for sale in Grosse Pointe Park with a median list price of $492,250, up 9.6% from a year earlier, and a median of $193 per square foot, down 14.2%. City-Data's Census-based estimate put the median home value at $516,302 in 2024. Windmill Pointe Drive waterfront homes sell far above the citywide median. Figures are approximate.",
    },
    {
      question: "Why is Grosse Pointe Park's median price up while price per square foot is down?",
      answer:
        "Because larger homes are on the market. Movoto's December 2026 data shows the median listed home is 22.8% bigger than a year ago (about 2,239 sq ft), so the median asking price rose 9.6% even as the median price per square foot fell 14.2%. With only about 34 listings, a few large homes can move the numbers. For a specific home, comparable sales on the same kind of street matter more than the citywide median.",
    },
    {
      question: "Is Grosse Pointe Park the same as Grosse Pointe?",
      answer:
        "No. Grosse Pointe Park is one of five separate cities: Grosse Pointe, Grosse Pointe Park, Grosse Pointe Farms, Grosse Pointe Woods, and Grosse Pointe Shores. The Park has about 2.17 square miles of land and 11,595 residents (2020 Census), its own business districts on Kercheval, Mack, and Charlevoix, and its own lakefront park, Windmill Pointe Park.",
    },
    {
      question: "Which Grosse Pointe is closest to downtown Detroit?",
      answer:
        "Grosse Pointe Park. It sits at the Detroit end of the Pointes, bordering Detroit along Alter Road and Mack Avenue, with about 3.5 miles of shared border. Wikipedia places it about 7 miles east of downtown Detroit and Wayne County says about 6 miles.",
    },
    {
      question: "What amenities does Windmill Pointe Park have?",
      answer:
        "The city lists an Olympic-size swimming pool, a wading pool, a marina, a fishing pier, four lighted tennis courts, two sand volleyball courts, a playground, picnic areas, the Tompkins Community Center, and the Lavins Activity Center with theaters, a fitness center, and a gymnasium. Wikipedia and Wayne County describe the lakefront park as being for residents; confirm current access and marina availability with Grosse Pointe Park Parks and Recreation.",
    },
    {
      question: "What school district serves Grosse Pointe Park?",
      answer:
        "Grosse Pointe Public School System. Wikipedia lists Defer Elementary and Pierce Middle School in the Park and says all Park residents attend Grosse Pointe South High School. Confirm the assigned schools for the exact address with the district before you buy.",
    },
    {
      question: "How much are property taxes in Grosse Pointe Park?",
      answer:
        "City-Data's 2024 Census-based estimate puts the median property tax at $9,234 a year for homes with a mortgage and $8,997 for homes without one. Voters also approved a 0.65-mill parks millage for 2027 through 2033. A buyer's bill can be much higher than the seller's because Michigan uncaps taxable value after a sale, so ask for the parcel's actual bills and estimate the post-sale amount.",
    },
  ],
  related: [
    { href: "/luxury-homes-in-grosse-pointe", label: "Luxury homes in the five Grosse Pointes" },
    { href: "/luxury-homes-grosse-pointe-farms", label: "Luxury homes in Grosse Pointe Farms" },
    { href: "/luxury-homes-grosse-pointe-shores", label: "Luxury homes in Grosse Pointe Shores" },
    { href: "/lake-st-clair-waterfront-homes", label: "Lake St. Clair waterfront homes" },
    { href: "/indian-village-detroit-homes", label: "Indian Village historic homes in Detroit" },
    { href: "/most-expensive-neighborhoods-metro-detroit", label: "Richest & most expensive neighborhoods" },
    { href: "/best-school-districts-metro-detroit", label: "Best school districts in Metro Detroit" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
  ],
  ctaHeading: "Buying or selling in Grosse Pointe Park?",
  ctaBody: (
    <>
      We&rsquo;ll confirm the municipality, schools, and real tax bill for any address and pull comparables from the right
      tier and the right street. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get a free home valuation" },
  metaTitle: "Luxury Homes in Grosse Pointe Park, MI (2026): Windmill Pointe & Prices",
  metaDescription:
    "Grosse Pointe Park luxury guide: Windmill Pointe Drive, Windmill Pointe and Patterson parks, Kercheval in the Park, GPPSS schools, the five Pointes compared, Dec 2026 prices ($492,250 median list), and taxes.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
