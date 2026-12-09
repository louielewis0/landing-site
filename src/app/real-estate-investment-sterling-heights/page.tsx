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

/* Rent sources disagree. Shown side by side, never averaged. */
const rents = [
  { source: "Zumper (Dec 2026)", what: "Median asking rent, 3-bedroom", value: "$2,300/mo" },
  { source: "Zumper (Dec 2026)", what: "Median asking rent, houses", value: "$2,500/mo" },
  { source: "RentCafe (Nov 30, 2026)", what: "Average rent, 3-bedroom apartment", value: "$2,033/mo" },
  { source: "NeighborhoodScout (Q2 2026)", what: "Average market rent, all rental types", value: "$2,064/mo" },
  { source: "U.S. Census ACS 2024, via City-Data", what: "Median gross rent, all existing leases", value: "$1,443/mo" },
];

/* Realcomp active listings, pulled December 7, 2026 from /api/market-stats. */
const live = [
  { city: "Sterling Heights", forSale: "247", avg: "$369,676", dom: "76", fresh: "72" },
  { city: "Warren", forSale: "444", avg: "$198,345", dom: "57", fresh: "147" },
  { city: "Clinton Township", forSale: "239", avg: "$261,467", dom: "68", fresh: "80" },
  { city: "Shelby Township", forSale: "155", avg: "$505,066", dom: "54", fresh: "50" },
  { city: "Troy", forSale: "171", avg: "$576,452", dom: "69", fresh: "43" },
];

/* NeighborhoodScout Q2 2026 values/rents; crime = 2024 FBI data via NeighborhoodScout. */
const compare = [
  { city: "Sterling Heights", value: "$348,890", rent: "$2,064", yield: "7.1%", tenYr: "+89.8%", violent: "2.34", mills: "57.47 to 58.76 (2026)" },
  { city: "Warren", value: "$241,360", rent: "$1,873", yield: "9.3%", tenYr: "+119.7%", violent: "5.41", mills: "67.22 to 73.00 (2025)" },
  { city: "Clinton Township", value: "$278,713", rent: "$1,726", yield: "7.4%", tenYr: "+93.9%", violent: "3.20", mills: "Varies by school district" },
  { city: "Troy", value: "$513,251", rent: "$3,267", yield: "7.6%", tenYr: "+79.4%", violent: "1.22", mills: "51.94 (2026, Troy SD)" },
];

/* Worked example. Assumptions are labeled on the page. */
const example = [
  { line: "Rent (Zumper 3-bedroom median)", amt: "$2,300" },
  { line: "Mortgage P&I ($240,000 at an assumed 7.5%, 30 years)", amt: "−$1,678" },
  { line: "Property tax (non-homestead, see below)", amt: "−$718" },
  { line: "Insurance (assumed $1,800/yr)", amt: "−$150" },
  { line: "Vacancy reserve (8% of rent)", amt: "−$184" },
  { line: "Repairs reserve (10% of rent)", amt: "−$230" },
  { line: "Monthly cash flow", amt: "−$660" },
];

const data: GuidePageData = {
  slug: "real-estate-investment-sterling-heights",
  crumbLabel: "Real Estate Investment in Sterling Heights",
  eyebrow: "Investor guide · Sterling Heights, MI · 2026",
  h1: (
    <>
      Real estate <span style={{ color: "var(--s-gold)" }}>investment in Sterling Heights</span>, Michigan
    </>
  ),
  h1Text: "Real Estate Investment in Sterling Heights, MI (2026)",
  sub: (
    <>
      Sterling Heights is one of Macomb County&rsquo;s steadiest rental markets: about 134,000 people, a 3.5% vacancy
      rate, and prices well below Oakland County. But at today&rsquo;s rates the honest math is an equity play, not a
      cash-flow play. Here are the real rents, the real tax bill, a worked example, and what actually makes a deal work.
    </>
  ),
  publishedISO: "2026-12-07",
  publishedLabel: "December 7, 2026 (updated)",
  bullets: ["Real rent data, 5 sources", "2026 non-homestead tax rates", "Worked cash-flow example"],
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Sterling Heights is a good place to <em>own</em>{" "}rental property and a hard place to <em>cash-flow</em>{" "}
            it with a normal loan. A typical 3-bedroom rents for roughly <strong>$2,000 to $2,500 a month</strong>{" "}
            depending on the source, and homes list around <strong>$312,000</strong>{" "}(Movoto median, December 2026).
            With 20% down at an assumed 7.5% investor rate, a $300,000 house comes out about{" "}
            <strong>$660 a month negative</strong>{" "}after vacancy and repair reserves.
          </p>
          <p>
            The number most investors miss: a rental pays the <strong>non-homestead</strong>{" "}tax rate. On a $300,000
            house in the Utica Community Schools part of the city, that&rsquo;s about <strong>$2,700 a year more</strong>{" "}
            than the same house would pay if an owner lived in it (2026 city rates, details below). The investors who win
            here buy below market, put more money down, or hold for appreciation, which NeighborhoodScout puts at{" "}
            <strong>about 90% over the last ten years</strong>.
          </p>
        </>
      ),
    },
    {
      heading: "Why Sterling Heights works for investors",
      body: (
        <>
          <p>
            Sterling Heights is a large, established Macomb County city with the kind of fundamentals buy-and-hold
            investors want: a <strong>deep, diverse population</strong>{" "}(about 133,851 projected for 2026, per World
            Population Review using Census data), steady demand from employees across the auto and
            advanced-manufacturing base, and <strong>prices meaningfully below comparable Oakland County suburbs</strong>.
            That combination, real demand at a lower basis, is why it keeps showing up on investor short lists.
          </p>
          <p>
            It&rsquo;s also a city people <em>stay</em>{" "}in. NeighborhoodScout reports a <strong>75% owner-occupancy</strong>{" "}
            rate and a <strong>3.5% vacancy rate</strong>, and the housing stock is mostly single-family (about 67% of
            units are detached homes, with 55% built between 1970 and 1999). Two school districts serve the city, Utica
            Community Schools and Warren Consolidated Schools, and parks, shopping and the M-59 and Van Dyke corridors
            keep tenant demand and resale both durable. That&rsquo;s exactly what you want behind a long-term hold.
          </p>
          <ul style={list}>
            <li>
              <strong>Low vacancy.</strong>{" "}3.5% overall vacancy means a well-priced, clean rental rarely sits long.
            </li>
            <li>
              <strong>Newer stock than the inner-ring suburbs.</strong>{" "}Most homes were built from 1970 on, so fewer
              lead-paint, knob-and-tube and cast-iron-sewer surprises than in 1950s neighborhoods to the south.
            </li>
            <li>
              <strong>Moderate crime for a city its size.</strong>{" "}2.34 violent crimes per 1,000 residents in 2024
              (NeighborhoodScout, FBI data), versus 5.41 in Warren and 1.22 in Troy.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "What Sterling Heights rents for (five sources, not averaged)",
      body: (
        <>
          <p>
            Rent data disagrees because each source measures something different: new asking rents on houses, apartment
            averages, or every existing lease in the city. We show them side by side instead of blending them into one
            made-up number.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Source</th>
                  <th style={th}>What it measures</th>
                  <th style={th}>Rent</th>
                </tr>
              </thead>
              <tbody>
                {rents.map((r) => (
                  <tr key={r.source + r.what}>
                    <td style={{ ...td, fontWeight: 600 }}>{r.source}</td>
                    <td style={td}>{r.what}</td>
                    <td style={td}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: Zumper Sterling Heights rent research (December 2026); RentCafe Sterling Heights rent trends (data
            through November 30, 2026); NeighborhoodScout Sterling Heights real estate report (Q2 2026); U.S. Census
            Bureau American Community Survey 2024 via City-Data.com. Approximate, 2026.
          </p>
          <p>
            <strong>How to use this:</strong>{" "}underwrite a single-family house off the asking-rent sources ($2,300 to
            $2,500 for a 3-bedroom house in decent shape), then haircut it if the house is dated, on a busy road, or has no
            garage. The $1,443 Census figure is lower because it includes long-term leases that were signed years ago and
            smaller apartments. Before you offer, we pull actual leased comps from the MLS for the exact street and
            condition, which beats any of these.
          </p>
        </>
      ),
    },
    {
      heading: "What it costs to buy (and why the numbers differ)",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Movoto, December 7, 2026:</strong>{" "}median list price <strong>$312,450</strong>{" "}(+1.1% year over
              year), <strong>$168 per square foot</strong>{" "}(down 4.5%), 63 days on market versus 43 a year earlier.
            </li>
            <li>
              <strong>NeighborhoodScout, Q2 2026:</strong>{" "}median home value <strong>$348,890</strong>, up 3.68% over
              12 months and 37.75% over five years.
            </li>
            <li>
              <strong>Census ACS 2024 (City-Data):</strong>{" "}median value of owner-occupied homes{" "}
              <strong>$287,600</strong>; average detached house $332,087, townhouse or attached unit $221,483.
            </li>
          </ul>
          <p>
            Homes are taking longer to sell than last year, which matters for investors: more days on market means more
            room to negotiate, especially on dated houses that owner-occupants skip. Condos and attached units give a lower
            entry price, but confirm the association allows rentals (and whether it caps them) before you write an offer.
          </p>
          <p>
            Browse what&rsquo;s for sale now on our{" "}
            <a href="/homes?location=Sterling%20Heights" style={link}>Sterling Heights listings search</a>, or check a
            specific address with our{" "}
            <a href="/home-value" style={link}>free home value tool</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Live market data: Sterling Heights vs. nearby investor cities",
      body: (
        <>
          <p>
            Here is active inventory pulled from the Realcomp MLS on December 7, 2026. These are{" "}
            <strong>asking prices</strong>{" "}of homes for sale today, not closed sales, and averages, not medians, so
            they run higher than the Movoto median above.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>City</th>
                  <th style={th}>Homes for sale</th>
                  <th style={th}>Avg. list price</th>
                  <th style={th}>Avg. days on market</th>
                  <th style={th}>New in last 30 days</th>
                </tr>
              </thead>
              <tbody>
                {live.map((c) => (
                  <tr key={c.city}>
                    <td style={{ ...td, fontWeight: 600 }}>{c.city}</td>
                    <td style={td}>{c.forSale}</td>
                    <td style={td}>{c.avg}</td>
                    <td style={td}>{c.dom}</td>
                    <td style={td}>{c.fresh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Market statistics compiled by Real Estate Market Center from Realcomp II Ltd. data, active residential
            listings, December 7, 2026. Averages; information deemed reliable but not guaranteed. Metro-wide, 11,000
            homes were for sale with an average of 76 days on market.
          </p>
          <p>
            Sterling Heights sits in the middle: about $170,000 more than Warren on average, roughly $200,000 less than
            Troy, with a similar time on market to both. That middle position is the whole investment case: better
            schools and lower crime than the cheapest Macomb cities, at a price that still leaves room for rent to matter.
          </p>
        </>
      ),
    },
    {
      heading: "The tax bill that decides your deal",
      body: (
        <>
          <p>
            Michigan taxes rentals harder than owner-occupied homes, and it resets the bill when you buy. Two things
            happen at once:
          </p>
          <ul style={list}>
            <li>
              <strong>Uncapping.</strong>{" "}The year after a sale, taxable value resets to the state equalized value,
              which is about half of market value. The seller&rsquo;s bill on the listing is irrelevant to you. (Run any
              address through our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.)
            </li>
            <li>
              <strong>No homestead exemption.</strong>{" "}A rental isn&rsquo;t your principal residence, so it pays the
              school operating millage that homesteads are exempt from.
            </li>
          </ul>
          <p>Here are the City of Sterling Heights&rsquo; own 2026 totals, including the 1% administration fee:</p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>School district (part of the city)</th>
                  <th style={th}>Homestead (PRE)</th>
                  <th style={th}>Non-homestead (rental)</th>
                  <th style={th}>Rental tax on $150K taxable value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Utica Community Schools</td>
                  <td style={td}>39.29 mills</td>
                  <td style={td}>57.47 mills</td>
                  <td style={td}>≈ $8,620/yr</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Warren Consolidated Schools</td>
                  <td style={td}>43.59 mills</td>
                  <td style={td}>58.76 mills</td>
                  <td style={td}>≈ $8,810/yr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={note}>
            Source: City of Sterling Heights Treasurer, &ldquo;Millage Rates for 2026 Tax Program&rdquo; (summer plus
            winter grand totals). One mill = $1 per $1,000 of taxable value. The $150K taxable value assumes a $300,000
            purchase uncaps to about half of price; your assessor&rsquo;s number may differ.
          </p>
          <p>
            On that $300,000 house in the Utica portion, the gap between homestead and rental rates is about{" "}
            <strong>18 mills, or roughly $2,700 a year</strong>. That&rsquo;s why a deal that &ldquo;works&rdquo; using
            the seller&rsquo;s tax bill often doesn&rsquo;t work at all. For the full mechanics, read{" "}
            <a href="/michigan-property-taxes-explained" style={link}>Michigan property taxes explained</a>.
          </p>
        </>
      ),
    },
    {
      heading: "A worked example: a $300,000 Sterling Heights rental",
      body: (
        <>
          <p>
            Assumptions: $300,000 single-family house, 20% down ($60,000), $240,000 loan at an assumed 7.5% 30-year
            investor rate, rent $2,300 (Zumper 3-bedroom median), Utica-side non-homestead taxes, and reserves of 8% for
            vacancy and 10% for repairs. Property management is not included; add about 8% to 10% of rent if you
            won&rsquo;t self-manage.
          </p>
          <div style={tableWrap}>
            <table style={{ ...table, minWidth: 480 }}>
              <thead>
                <tr>
                  <th style={th}>Monthly line item</th>
                  <th style={th}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {example.map((e) => (
                  <tr key={e.line}>
                    <td style={{ ...td, fontWeight: e.line === "Monthly cash flow" ? 700 : 400 }}>{e.line}</td>
                    <td style={{ ...td, fontWeight: e.line === "Monthly cash flow" ? 700 : 400 }}>{e.amt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Illustrative example, not a quote or a guarantee. Rates, insurance and rents vary by property and borrower.
          </p>
          <p>What the example tells you:</p>
          <ul style={list}>
            <li>
              <strong>Break-even rent is about $3,100.</strong>{" "}No 3-bedroom source supports that today, so a
              standard 20%-down purchase at list price is a negative-cash-flow hold.
            </li>
            <li>
              <strong>Break-even down payment is about 52%.</strong>{" "}At roughly half down, the same house covers itself
              with the reserves still funded.
            </li>
            <li>
              <strong>All cash, it nets about $1,000 a month</strong>{" "}(about a 4.1% return on the price before
              management), which is a bond-like yield plus whatever the house appreciates.
            </li>
            <li>
              <strong>The loan still pays you.</strong>{" "}In year one the tenant pays down about $2,200 of principal, and
              if the city&rsquo;s past decade repeated (it may not), appreciation would dwarf the monthly shortfall.
            </li>
          </ul>
          <p>
            Plug in your own numbers with the{" "}
            <a href="/rental-property-roi-calculator" style={link}>rental property ROI calculator</a>. If you already own
            a rental and are deciding whether to hold it, try the{" "}
            <a href="/keep-or-sell-rental-property-calculator" style={link}>keep or sell rental property calculator</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Scenario two: the dated house, bought right",
      body: (
        <>
          <p>
            Here is the version that gets closer. A hypothetical dated 3-bedroom bought for <strong>$260,000</strong>{" "}
            (about 17% under the Movoto median list price), with <strong>$15,000</strong>{" "}of paint, flooring and
            fixtures, rented at <strong>$2,400</strong>{" "}(between Zumper&rsquo;s 3-bedroom and house medians) with 25%
            down:
          </p>
          <ul style={list}>
            <li>Cash in: $65,000 down plus $15,000 of work = <strong>$80,000</strong></li>
            <li>Mortgage P&amp;I on $195,000 at an assumed 7.5%: $1,363</li>
            <li>Taxes (half of price, Utica-side non-homestead): $623; insurance $150</li>
            <li>Reserves: vacancy $192, repairs $240</li>
            <li>
              Monthly cash flow: <strong>about −$170</strong>, or about −$80 with 30% down
            </li>
          </ul>
          <p>
            Even bought right, it&rsquo;s close to break-even rather than a cash machine, and the work is in the{" "}
            <em>purchase</em>, not the rent. What changes is the risk: you start with equity (the after-repair value
            should be near the area median), the tenant covers almost every dollar, and appreciation and about $2,000 a
            year of principal paydown do the heavy lifting. If you need positive monthly cash flow from day one, that
            usually means more cash in, a lower price than this, or a cheaper city.
          </p>
          <p style={note}>Hypothetical scenario for illustration. Your price, rent and rate will differ.</p>
        </>
      ),
    },
    {
      heading: "Costs first-time investors forget",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>The Property Transfer Affidavit.</strong>{" "}File it with the city assessor within 45 days of
              closing. It&rsquo;s what triggers the uncapped taxable value, and late filing carries a penalty.
            </li>
            <li>
              <strong>A landlord insurance policy.</strong>{" "}A rental needs a dwelling (landlord) policy, not a
              homeowner&rsquo;s policy. Get a quote before you offer; our $1,800 a year is only a placeholder.
            </li>
            <li>
              <strong>Turnover costs.</strong>{" "}Paint, cleaning, carpet and a month without rent between tenants. The 8%
              vacancy reserve exists for exactly this.
            </li>
            <li>
              <strong>Big-ticket replacements.</strong>{" "}Roofs, furnaces and water heaters on a 1970s to 1990s house come
              due on their own schedule. The 10% repair reserve is a floor, not a ceiling, on an older home.
            </li>
            <li>
              <strong>Property management.</strong>{" "}Typically a percentage of rent plus a leasing fee. Not in our
              examples; add it if you won&rsquo;t self-manage.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "How investors make Sterling Heights work",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Buy the house owner-occupants skip.</strong>{" "}Dated kitchens, original baths, carpet over oak and
              estate sales sit longest. Paint, flooring and fixtures are cheap; a 10% to 15% discount on the price is
              worth more than any rent bump.
            </li>
            <li>
              <strong>Put more down or pay cash.</strong>{" "}The worked example shows the math turns positive around half
              down. Some investors buy with cash or other equity, then refinance once the rent is proven.
            </li>
            <li>
              <strong>Underwrite the real tax bill.</strong>{" "}Always the non-homestead, post-uncapping number above, never
              the seller&rsquo;s.
            </li>
            <li>
              <strong>Choose the 3-bedroom, 1.5-bath ranch or colonial with a garage.</strong>{" "}That profile rents fastest
              and resells to owner-occupants, which protects your exit.
            </li>
            <li>
              <strong>Check the association.</strong>{" "}For condos and townhomes, confirm the HOA permits leasing and
              whether it has a rental cap or minimum lease term.
            </li>
            <li>
              <strong>Compare one city south.</strong>{" "}Warren has higher gross yields but higher taxes and a mandatory
              rental license. Our{" "}
              <a href="/real-estate-investment-warren" style={link}>Warren investment guide</a>{" "}runs the same math, and{" "}
              <a href="/sterling-heights-vs-warren" style={link}>Sterling Heights vs. Warren</a>{" "}compares the two for
              buyers.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Sterling Heights vs. Warren, Clinton Township and Troy",
      body: (
        <>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>City</th>
                  <th style={th}>Median value</th>
                  <th style={th}>Avg. market rent</th>
                  <th style={th}>Gross yield</th>
                  <th style={th}>10-yr appreciation</th>
                  <th style={th}>Violent crime /1,000</th>
                  <th style={th}>Rental tax rate</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.city}>
                    <td style={{ ...td, fontWeight: 600 }}>{c.city}</td>
                    <td style={td}>{c.value}</td>
                    <td style={td}>{c.rent}</td>
                    <td style={td}>{c.yield}</td>
                    <td style={td}>{c.tenYr}</td>
                    <td style={td}>{c.violent}</td>
                    <td style={td}>{c.mills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Values, rents and appreciation: NeighborhoodScout (Q2 2026). Gross yield = annual average market rent ÷ median
            value, our calculation. Crime: 2024 FBI data via NeighborhoodScout. Tax rates (non-homestead mills): City of
            Sterling Heights 2026; Macomb County 2025 Apportionment Report for Warren (range across its six school
            districts, before any administration fee); City of Troy 2026 for the Troy School District. Approximate, 2026.
          </p>
          <p>
            <strong>Read it this way:</strong>{" "}Warren has the highest gross yield and the strongest ten-year run, but
            its rental tax rate is roughly 9 to 16 mills higher (2025 county-certified rates) and its crime rate is more than double Sterling
            Heights&rsquo;. Troy has the lowest crime and lowest rental tax rate, but it costs about $160,000 more per
            house, so the cash you tie up is much larger. Clinton Township lands close to Sterling Heights on price with a
            larger rental share (about 35% of homes vs. 25%). Sterling Heights is the balanced choice: moderate entry price, low vacancy, and a
            tenant pool that tends to stay. Ranked across the region in{" "}
            <a href="/best-metro-detroit-suburbs-to-invest" style={link}>best Metro Detroit suburbs to invest in</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Rules for Sterling Heights landlords",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Annual smoke and CO certification.</strong>{" "}The city requires every single- and multi-family
              rental unit to have 10-year sealed lithium-ion battery smoke alarms and carbon monoxide detection, and the
              landlord or property manager must certify compliance every year on a notarized form filed with the Sterling
              Heights Fire Department (City Code Chapter 20, Section 20-23, local amendments to the 2024 International
              Fire Code).
            </li>
            <li>
              <strong>Rental licensing.</strong>{" "}We did not find a citywide single-family rental license or inspection
              program on the City of Sterling Heights website as of December 2026 (unlike Warren, which requires one).
              Rules change, so confirm with the city&rsquo;s Building Department at 586-446-2360 before you close.
            </li>
            <li>
              <strong>State landlord-tenant law still applies.</strong>{" "}Security deposits are capped at 1.5
              months&rsquo; rent and must be held and returned under Michigan&rsquo;s Landlord-Tenant Act. Fair housing law
              applies to every advertisement and screening decision.
            </li>
            <li>
              <strong>Pre-1978 homes need a lead disclosure.</strong>{" "}About 28% of the city&rsquo;s homes were built
              between 1940 and 1969, so check the year built on every listing.
            </li>
          </ul>
          <p style={note}>
            Source: City of Sterling Heights, Certificate of Compliance, Smoke Alarms and Carbon Monoxide Detection
            (sterlingheights.gov/1694). Not legal advice.
          </p>
          <p>
            Planning an exit someday? Our guide to{" "}
            <a href="/sell-rental-property-michigan" style={link}>selling a rental property in Michigan</a>{" "}covers
            tenants, depreciation recapture and the 1031 option, and{" "}
            <a href="/1031-exchange-michigan" style={link}>1031 exchanges in Michigan</a>{" "}explains how to trade up
            without a tax bill.
          </p>
        </>
      ),
    },
    {
      heading: "We'll help you buy right in Sterling Heights",
      body: (
        <>
          <p>
            A good investment is bought right: the correct property, at the correct price, underwritten with the correct
            taxes. <strong>Real Estate Market Center</strong>{" "}helps Sterling Heights and Macomb investors find on- and
            off-market rentals, run honest numbers (uncapped, non-homestead taxes included), and avoid the deals that only{" "}
            <em>look</em>{" "}good. <strong>Sundus Lewis</strong>{" "}and her team have closed <strong>$100M+</strong>{" "}
            across Metro Detroit since 2003 and hold a <strong>5.0 rating across 115+ Google reviews</strong>. See our{" "}
            <a href="/sterling-heights-real-estate-agent" style={link}>Sterling Heights agent page</a>{" "}or what your
            current place is worth with the{" "}
            <a href="/what-is-my-home-worth-sterling-heights" style={link}>Sterling Heights home value guide</a>.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Investing in Sterling Heights — common questions",
  faqs: [
    {
      question: "Is Sterling Heights a good place to invest in real estate?",
      answer:
        "Yes for a long-term hold, with realistic expectations. It has a 3.5% vacancy rate, about 75% owner-occupancy, moderate crime for its size, and roughly 90% appreciation over the last ten years per NeighborhoodScout. At 20% down and a 7.5% investor rate, though, a typical $300,000 house runs about $660 a month negative after reserves, so most investors buy below market, put more down, or treat it as an equity play.",
    },
    {
      question: "How much does a house rent for in Sterling Heights?",
      answer:
        "Sources differ. Zumper's December 2026 median asking rent was $2,300 for a 3-bedroom and $2,500 for houses; RentCafe's November 2026 average for a 3-bedroom apartment was $2,033; NeighborhoodScout's Q2 2026 average market rent was $2,064; and the Census ACS 2024 median gross rent across all leases was $1,443. Underwrite a specific house off leased MLS comps for its street and condition.",
    },
    {
      question: "What are property taxes on a rental in Sterling Heights?",
      answer:
        "For the 2026 tax program the City of Sterling Heights lists non-homestead totals of 57.47 mills in the Utica Community Schools area and 58.76 mills in the Warren Consolidated area, versus 39.29 and 43.59 mills for homesteads. On a $300,000 purchase that uncaps to about $150,000 of taxable value, a rental pays roughly $8,600 to $8,800 a year, about $2,700 more than an owner-occupant.",
    },
    {
      question: "Does Sterling Heights require a rental license or inspection?",
      answer:
        "The city requires landlords to certify every year, on a notarized form filed with the Fire Department, that each rental has 10-year sealed lithium-ion battery smoke alarms and carbon monoxide detection (City Code Chapter 20, Section 20-23). We did not find a citywide single-family rental license program on the city's website as of December 2026, unlike Warren. Confirm with the Building Department at 586-446-2360 before you close.",
    },
    {
      question: "Is Sterling Heights or Warren better for rental property?",
      answer:
        "Warren has the higher gross yield (about 9.3% vs 7.1% using NeighborhoodScout's Q2 2026 rent and value) and lower prices, but rentals there pay roughly 9 to 16 more mills of property tax (2025 county-certified rates), need a city rental license with an inspection every two years, and the violent crime rate is more than double. Sterling Heights costs more to enter but has lower vacancy and lower turnover risk.",
    },
    {
      question: "What kind of rental property should I buy in Sterling Heights?",
      answer:
        "The 3-bedroom ranch or colonial with a garage is the core play: it rents fastest and resells to owner-occupants, which protects your exit. Condos and townhomes cost less to enter but confirm the association allows leasing and has no rental cap. Dated homes that owner-occupants skip are where investors find the discount that makes the numbers work.",
    },
    {
      question: "Who can help me invest in Sterling Heights?",
      answer:
        "Real Estate Market Center helps Sterling Heights and Macomb County investors find on- and off-market rentals, underwrite them with the real uncapped, non-homestead taxes and leased rent comps, and steer clear of deals that only look good on paper. Sundus Lewis and the team have closed $100M+ across Metro Detroit and hold a 5.0 rating across 115+ Google reviews.",
    },
  ],
  related: [
    { href: "/real-estate-investment-warren", label: "Real estate investment in Warren" },
    { href: "/best-metro-detroit-suburbs-to-invest", label: "Best Metro Detroit suburbs to invest in" },
    { href: "/rental-property-roi-calculator", label: "Rental property ROI calculator" },
    { href: "/keep-or-sell-rental-property-calculator", label: "Keep or sell rental property calculator" },
    { href: "/michigan-property-taxes-explained", label: "Michigan property taxes (uncapping)" },
    { href: "/sterling-heights-vs-warren", label: "Sterling Heights vs. Warren" },
    { href: "/sell-rental-property-michigan", label: "Selling a rental property in Michigan" },
    { href: "/contact", label: "Talk to an investment specialist" },
  ],
  ctaHeading: "Ready to invest in Sterling Heights? Let's run the numbers.",
  ctaBody: (
    <>
      Send us the kind of property you want and Real Estate Market Center will find Sterling Heights rentals that fit,
      underwrite them with the real non-homestead taxes and leased rent comps, and show you on- and off-market options.
      Free investor strategy call.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Book a free investor strategy call" },
  metaTitle: "Real Estate Investment in Sterling Heights, MI (2026): Rents, Taxes & Real Math",
  metaDescription:
    "Investing in Sterling Heights, MI: 3-bedroom rents ($2,033 to $2,500 by source), 2026 non-homestead tax rates (57.47 to 58.76 mills), a worked $300K cash-flow example, landlord rules, and live Realcomp data vs Warren, Clinton Twp and Troy.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
