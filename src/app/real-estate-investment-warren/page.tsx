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
  { source: "Zumper (Dec 2026)", what: "Median asking rent, 3-bedroom", value: "$1,425/mo" },
  { source: "Zumper (Dec 2026)", what: "Average asking rent, houses", value: "$1,395/mo" },
  { source: "RentCafe (Nov 30, 2026)", what: "Average rent, 2-bedroom apartment", value: "$1,292/mo" },
  { source: "NeighborhoodScout (Q2 2026)", what: "Average market rent, all rental types", value: "$1,873/mo" },
  { source: "U.S. Census ACS 2024, via City-Data", what: "Median gross rent, all existing leases", value: "$1,258/mo" },
];

/* Macomb County 2025 Apportionment Report, certified totals for the City of Warren (before any admin fee). */
const districts = [
  { name: "Center Line", pre: "62.25", non: "70.17", per100: "$7,017" },
  { name: "Eastpointe", pre: "51.20", non: "67.22", per100: "$6,722" },
  { name: "Fitzgerald", pre: "55.97", non: "73.00", per100: "$7,300" },
  { name: "Van Dyke", pre: "52.99", non: "70.99", per100: "$7,099" },
  { name: "Warren Consolidated", pre: "52.97", non: "67.83", per100: "$6,783" },
  { name: "Warren Woods", pre: "53.15", non: "71.15", per100: "$7,115" },
];

/* Realcomp active listings, pulled December 7, 2026 from /api/market-stats. */
const live = [
  { city: "Warren", forSale: "444", avg: "$198,345", dom: "57", fresh: "147" },
  { city: "Hazel Park", forSale: "66", avg: "$181,767", dom: "48", fresh: "29" },
  { city: "Madison Heights", forSale: "66", avg: "$227,643", dom: "47", fresh: "25" },
  { city: "Clinton Township", forSale: "239", avg: "$261,467", dom: "68", fresh: "80" },
  { city: "St. Clair Shores", forSale: "222", avg: "$263,319", dom: "49", fresh: "85" },
  { city: "Sterling Heights", forSale: "247", avg: "$369,676", dom: "76", fresh: "72" },
];

const example = [
  { line: "Rent (Zumper 3-bedroom median)", amt: "$1,425" },
  { line: "Mortgage P&I ($144,000 at an assumed 7.5%, 30 years)", amt: "−$1,007" },
  { line: "Property tax (non-homestead, Warren Consolidated area)", amt: "−$509" },
  { line: "Insurance (assumed $1,500/yr)", amt: "−$125" },
  { line: "Vacancy reserve (8% of rent)", amt: "−$114" },
  { line: "Repairs reserve (10% of rent)", amt: "−$142" },
  { line: "Rental license ($200 every 2 years)", amt: "−$8" },
  { line: "Monthly cash flow", amt: "−$480" },
];

const data: GuidePageData = {
  slug: "real-estate-investment-warren",
  crumbLabel: "Real Estate Investment in Warren",
  eyebrow: "Investor guide · Warren, MI · 2026",
  h1: (
    <>
      Real estate <span style={{ color: "var(--s-gold)" }}>investment in Warren</span>, Michigan
    </>
  ),
  h1Text: "Real Estate Investment in Warren, MI (2026)",
  sub: (
    <>
      Warren has the lowest entry prices and the highest gross rent yields of the big Macomb County cities. It also has
      two costs most investor pitches leave out: a mandatory city rental license with an inspection every two years, and
      some of the highest rental property tax rates in the county. Here is the full math.
    </>
  ),
  publishedISO: "2026-12-07",
  publishedLabel: "December 7, 2026",
  bullets: ["City rental license, explained", "Tax rates for all 6 school districts", "Worked cash-flow example"],
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Warren is the cheapest way into a Macomb County rental and the strongest appreciation story of its neighbors:
            homes list around <strong>$180,000</strong>{" "}(Movoto median, December 2026), and NeighborhoodScout puts
            ten-year appreciation at <strong>about 120%</strong>, in the top 20% nationally. Its gross rent yield runs
            about <strong>9.3%</strong>, versus about 7.1% in Sterling Heights.
          </p>
          <p>
            The catch is in two lines of the budget. A Warren rental is <strong>not legal to rent</strong>{" "}until it has
            a city rental license, which requires a passed inspection every two years. And rentals here pay{" "}
            <strong>67 to 73 mills</strong>{" "}of property tax, about <strong>$900 to $1,600 more per year per $100,000</strong>{" "}
            of taxable value than the same rental in Sterling Heights (2025 county-certified rates). Warren still wins on
            yield after taxes, but by less than the headline suggests.
          </p>
        </>
      ),
    },
    {
      heading: "Why investors look at Warren",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Low basis.</strong>{" "}Movoto&rsquo;s December 2026 median list price was <strong>$180,499</strong>{" "}
              at <strong>$128 per square foot</strong>. NeighborhoodScout&rsquo;s Q2 2026 median home value was
              $241,360, and the Census ACS 2024 median value was $207,300. Any of the three is well under the Sterling
              Heights figures.
            </li>
            <li>
              <strong>Scale.</strong>{" "}About 136,620 residents (World Population Review 2026 projection from Census
              data) and the most active listings in our Macomb data: 444 homes for sale on December 7, 2026.
            </li>
            <li>
              <strong>A real rental market.</strong>{" "}About 29.5% of homes are renter-occupied and 75% of the housing
              stock is single-family (NeighborhoodScout), so there is a deep pool of single-family tenants and leased comps.
            </li>
            <li>
              <strong>Appreciation.</strong>{" "}+2.58% over the last 12 months, +41.2% over five years and +119.7% over ten
              (NeighborhoodScout, Q2 2026). Past performance is not a forecast.
            </li>
          </ul>
          <p>
            The trade-offs are also real and they belong in your underwriting: older homes (64% were built between 1940
            and 1969), a violent crime rate of <strong>5.41 per 1,000</strong>{" "}residents in 2024 (versus 2.34 in
            Sterling Heights, per NeighborhoodScout using FBI data), and the license and tax costs below.
          </p>
        </>
      ),
    },
    {
      heading: "What Warren rents for (five sources, not averaged)",
      body: (
        <>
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
            Sources: Zumper Warren rent research (December 2026); RentCafe Warren rent trends (data through November 30,
            2026); NeighborhoodScout Warren real estate report (Q2 2026); U.S. Census Bureau American Community Survey 2024
            via City-Data.com. Approximate, 2026.
          </p>
          <p>
            These sources disagree more in Warren than almost anywhere we track: $1,258 to $1,873. The asking-rent sources
            (Zumper) cluster around <strong>$1,400 for a 3-bedroom house</strong>, and that&rsquo;s what we use in the
            example below. NeighborhoodScout&rsquo;s higher figure is a modeled average across rental types. Before you
            offer, we pull actual leased comps from the MLS for the exact street, size and condition, and that number
            beats all five.
          </p>
        </>
      ),
    },
    {
      heading: "Warren's rental license: what the city requires",
      body: (
        <>
          <p>
            In the city&rsquo;s words: &ldquo;No person shall rent, lease, offer for rent or lease, or occupy any rental
            dwelling or rental dwelling unit without a rental license from the rental division.&rdquo; Here is what that
            means for an investor buying a single-family house:
          </p>
          <ul style={list}>
            <li>
              <strong>A license per address, per owner.</strong>{" "}Licenses are not transferable. When you buy a rental,
              you apply for your own, even if the seller had one.
            </li>
            <li>
              <strong>An inspection every two years.</strong>{" "}Licenses are valid for two years and the home must pass
              an inspection under the International Property Maintenance Code. Renewal applications are due 60 days before
              expiration.
            </li>
            <li>
              <strong>Fees.</strong>{" "}The city&rsquo;s application lists <strong>$200</strong>{" "}for a single-family
              dwelling, <strong>$300</strong>{" "}for a two-family, and a <strong>$75</strong>{" "}late fee.
            </li>
            <li>
              <strong>No city debts.</strong>{" "}Property taxes, water and sewer bills, special assessments, mowing and
              cleanup charges and blight fines must be paid before a license issues.
            </li>
            <li>
              <strong>A local agent within 50 miles.</strong>{" "}You must name an individual (you, your property
              manager&rsquo;s owner, or another responsible person) who lives in Warren or within 50 miles. The tenant
              can&rsquo;t be the agent.
            </li>
            <li>
              <strong>Tenant and entity paperwork.</strong>{" "}Form B lists every adult tenant and must be updated when a
              new tenant moves in. LLCs and corporations must be registered and current with the State of Michigan (LARA).
            </li>
            <li>
              <strong>Vacant over 30 days?</strong>{" "}Homes empty or under renovation for more than 30 days must be
              registered as vacant (Warren Code of Ordinances, Section 28-64). Budget for that if you plan a rehab.
            </li>
          </ul>
          <p style={note}>
            Sources: City of Warren Rental Inspections Division (cityofwarren.org); Rental License Application and
            Instructions (revised 2024 to July 2026). Rental Inspections Division: One City Square, Third Floor,
            586-574-4633. Fees are set by City Council and can change. Not legal advice.
          </p>
          <p>
            <strong>Practical tip:</strong>{" "}walk every Warren purchase with the inspection in mind before you close.
            Handrails, smoke detectors, GFCI outlets, egress windows in basement bedrooms, and peeling paint are the kind
            of items a property maintenance inspection looks at, and a repair you price before closing is a negotiation
            point instead of a surprise.
          </p>
        </>
      ),
    },
    {
      heading: "Warren's rental tax bill, by school district",
      body: (
        <>
          <p>
            Warren is split among six school districts, and each sets a different total. As in every Michigan city, a
            rental pays the <strong>non-homestead</strong>{" "}rate and its taxable value resets (uncaps) the year after you
            buy, to about half of market value.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>School district (part of Warren)</th>
                  <th style={th}>Homestead (PRE)</th>
                  <th style={th}>Non-homestead (rental)</th>
                  <th style={th}>Rental tax per $100K taxable value</th>
                </tr>
              </thead>
              <tbody>
                {districts.map((d) => (
                  <tr key={d.name}>
                    <td style={{ ...td, fontWeight: 600 }}>{d.name}</td>
                    <td style={td}>{d.pre} mills</td>
                    <td style={td}>{d.non} mills</td>
                    <td style={td}>{d.per100}/yr</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Source: Macomb County 2025 Apportionment Report, certified tax (millage) rate totals for the City of Warren.
            One mill = $1 per $1,000 of taxable value. Shown before any 1% property tax administration fee. 2026 rates may
            differ slightly; check the parcel&rsquo;s actual bill.
          </p>
          <p>
            <strong>Why Warren&rsquo;s rates run higher:</strong>{" "}the City of Warren&rsquo;s own levy was 27.15 mills in
            2025, versus 17.53 for the City of Sterling Heights, per the same county report. On a house that uncaps to
            $90,000 of taxable value, that&rsquo;s about $6,100 to $6,600 a year as a rental in Warren, versus about
            $5,200 for the same taxable value in the Utica part of Sterling Heights.
          </p>
          <p>
            School district lines in Warren don&rsquo;t follow ZIP codes, so look up the parcel, not the mailing address.
            Our{" "}
            <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>{" "}
            estimates the post-sale bill for any address, and{" "}
            <a href="/michigan-property-taxes-explained" style={link}>Michigan property taxes explained</a>{" "}covers
            the homestead rules.
          </p>
        </>
      ),
    },
    {
      heading: "A worked example: a $180,000 Warren rental",
      body: (
        <>
          <p>
            Assumptions: $180,000 single-family house (about the Movoto median list price), 20% down ($36,000), a
            $144,000 loan at an assumed 7.5% 30-year investor rate, rent of $1,425 (Zumper 3-bedroom median), taxable
            value of $90,000 in the Warren Consolidated area (67.83 mills), and reserves of 8% for vacancy and 10% for
            repairs. Property management is not included.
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
          <ul style={list}>
            <li>
              <strong>Break-even rent is about $2,010.</strong>{" "}At NeighborhoodScout&rsquo;s $1,873 average, the same
              house runs only about $110 a month short; at Zumper&rsquo;s $1,425, about $480 short. The rent you can
              actually prove is the whole deal.
            </li>
            <li>
              <strong>Break-even down payment:</strong>{" "}about 59% at $1,425 rent, or about 29% at $1,873.
            </li>
            <li>
              <strong>All cash</strong>, it nets about $530 a month at $1,425 rent (about 3.5% on the price) or about $890
              at $1,873 (about 6%).
            </li>
            <li>
              <strong>Principal paydown</strong>{" "}in year one is about $1,300 on the financed version.
            </li>
          </ul>
          <p>
            Run your own numbers with the{" "}
            <a href="/rental-property-roi-calculator" style={link}>rental property ROI calculator</a>. Already own one
            and wondering whether to hold? Try the{" "}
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
            A hypothetical dated 3-bedroom bought for <strong>$140,000</strong>, with <strong>$12,000</strong>{" "}of
            paint, flooring and inspection fixes, rented at <strong>$1,550</strong>{" "}(between the Zumper and
            NeighborhoodScout figures) with 25% down:
          </p>
          <ul style={list}>
            <li>Cash in: $35,000 down plus $12,000 of work = <strong>$47,000</strong></li>
            <li>Mortgage P&amp;I on $105,000 at an assumed 7.5%: $734</li>
            <li>Taxes (half of price, Warren Consolidated area): $396; insurance $125; license $8</li>
            <li>Reserves: vacancy $124, repairs $155</li>
            <li>
              Monthly cash flow: <strong>about break-even</strong>{" "}(about −$40 with 20% down)
            </li>
          </ul>
          <p>
            Bought right, a Warren rental covers itself with a smaller check than Sterling Heights needs ($47,000 cash in
            here versus $80,000 in our Sterling Heights scenario). That is the real Warren advantage: less capital at
            risk per door. The work you do before the first tenant also doubles as your license-inspection prep.
          </p>
          <p style={note}>Hypothetical scenario for illustration. Your price, rent and rate will differ.</p>
        </>
      ),
    },
    {
      heading: "Costs first-time Warren investors forget",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>The Property Transfer Affidavit.</strong>{" "}File it with the assessor within 45 days of closing.
              Warren&rsquo;s rental application also requires the owner name to match assessing records, so a missing
              affidavit can hold up your license.
            </li>
            <li>
              <strong>Water and sewer.</strong>{" "}Unpaid water and sewer bills are one of the city debts that block a
              rental license. Decide in the lease who pays, and watch the account.
            </li>
            <li>
              <strong>Vacancy registration during a rehab.</strong>{" "}More than 30 days empty means registering the home
              as vacant (Section 28-64).
            </li>
            <li>
              <strong>Landlord insurance.</strong>{" "}A dwelling (landlord) policy, not a homeowner&rsquo;s policy. Quote
              it before you offer; our $1,500 a year is a placeholder.
            </li>
            <li>
              <strong>Turnover and big-ticket items.</strong>{" "}On a 1950s or 1960s house, budget beyond the 10% repair
              reserve for the roof, furnace, electrical panel and sewer line. A sewer scope before closing is cheap
              insurance.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Live market data: Warren vs. nearby cities",
      body: (
        <>
          <p>
            Active inventory pulled from the Realcomp MLS on December 7, 2026. These are <strong>asking prices</strong>{" "}
            of homes for sale today, not closed sales, and averages, not medians.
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
            Warren has more supply than any city in our Macomb data, with 147 new listings in the last 30 days, and homes
            are taking longer than a year ago (Movoto: 59 days versus 41). For an investor, that is negotiating room. See
            what&rsquo;s available on our{" "}
            <a href="/homes?location=Warren" style={link}>Warren listings search</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Warren vs. Sterling Heights for rental property",
      body: (
        <>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Measure</th>
                  <th style={th}>Warren</th>
                  <th style={th}>Sterling Heights</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Median home value (NeighborhoodScout, Q2 2026)</td>
                  <td style={td}>$241,360</td>
                  <td style={td}>$348,890</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Average market rent (NeighborhoodScout, Q2 2026)</td>
                  <td style={td}>$1,873</td>
                  <td style={td}>$2,064</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Gross yield (rent × 12 ÷ value)</td>
                  <td style={td}>9.3%</td>
                  <td style={td}>7.1%</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Yield after rental property tax (our estimate)</td>
                  <td style={td}>≈ 5.9%</td>
                  <td style={td}>≈ 4.2%</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>10-year appreciation</td>
                  <td style={td}>+119.7%</td>
                  <td style={td}>+89.8%</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>Violent crime per 1,000 (2024)</td>
                  <td style={td}>5.41</td>
                  <td style={td}>2.34</td>
                </tr>
                <tr>
                  <td style={{ ...td, fontWeight: 600 }}>City rental license</td>
                  <td style={td}>Required, inspection every 2 years</td>
                  <td style={td}>Annual smoke/CO certification; no citywide license found</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={note}>
            After-tax yield = (annual average rent − estimated non-homestead tax on half of median value) ÷ median value,
            using 67.83 mills for Warren and 57.47 for Sterling Heights. Before insurance, vacancy, repairs and financing.
          </p>
          <p>
            Warren keeps a yield edge even after its higher taxes. Sterling Heights trades some of that yield for newer
            housing stock, lower crime and simpler compliance. Many investors own in both. Read the full{" "}
            <a href="/real-estate-investment-sterling-heights" style={link}>Sterling Heights investment guide</a>, the
            buyer-focused{" "}
            <a href="/sterling-heights-vs-warren" style={link}>Sterling Heights vs. Warren</a>{" "}comparison, or the
            regional ranking of the{" "}
            <a href="/best-metro-detroit-suburbs-to-invest" style={link}>best Metro Detroit suburbs to invest in</a>.
          </p>
        </>
      ),
    },
    {
      heading: "How to buy a Warren rental that works",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Prove the rent first.</strong>{" "}With sources ranging from $1,258 to $1,873, nothing matters more.
              Get leased comps for the same bedroom count within a few blocks.
            </li>
            <li>
              <strong>Look up the school district on the parcel.</strong>{" "}The rental tax rate swings about 6 mills
              between the lowest and highest district inside the city.
            </li>
            <li>
              <strong>Price the inspection into the offer.</strong>{" "}Most Warren homes were built before 1970; budget for
              electrical, railings, smoke and CO detectors, and lead-safe paint work (any pre-1978 home needs the federal
              lead disclosure).
            </li>
            <li>
              <strong>Buy below the median, not at it.</strong>{" "}With 444 active listings and longer market times, dated
              and estate homes are where the discount is.
            </li>
            <li>
              <strong>Set up the license before the lease.</strong>{" "}Apply as soon as you close, name your local agent,
              and keep Form B current every time a tenant changes.
            </li>
          </ul>
          <p>
            Thinking about exiting later? Our guides to{" "}
            <a href="/sell-rental-property-michigan" style={link}>selling a rental property in Michigan</a>{" "}and{" "}
            <a href="/1031-exchange-michigan" style={link}>1031 exchanges in Michigan</a>{" "}cover the tax side.
          </p>
        </>
      ),
    },
    {
      heading: "Invest in Warren with Real Estate Market Center",
      body: (
        <>
          <p>
            <strong>Real Estate Market Center</strong>{" "}helps Warren and Macomb County investors find on- and
            off-market rentals, underwrite them with real leased comps and the correct non-homestead tax for the parcel,
            and walk the property with the city inspection in mind. <strong>Sundus Lewis</strong>{" "}and her team have
            closed <strong>$100M+</strong>{" "}across Metro Detroit since 2003 and hold a{" "}
            <strong>5.0 rating across 115+ Google reviews</strong>. See our{" "}
            <a href="/warren-real-estate-agent" style={link}>Warren agent page</a>, or check what a Warren home is worth
            with the{" "}
            <a href="/what-is-my-home-worth-warren" style={link}>Warren home value guide</a>{" "}or our{" "}
            <a href="/home-value" style={link}>free home value tool</a>.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Investing in Warren — common questions",
  faqs: [
    {
      question: "Is Warren, MI a good place to invest in rental property?",
      answer:
        "It can be, if you underwrite the full cost. Warren has the lowest entry prices of the big Macomb County cities (Movoto median list about $180,500 in December 2026), a gross rent yield of about 9.3%, and roughly 120% appreciation over ten years per NeighborhoodScout. Against that: a mandatory city rental license with an inspection every two years, rental property tax rates of about 67 to 73 mills, older housing stock, and a violent crime rate of 5.41 per 1,000 in 2024.",
    },
    {
      question: "Do I need a rental license to rent out a house in Warren?",
      answer:
        "Yes. The City of Warren says no one may rent or offer to rent a dwelling without a rental license from its Rental Inspections Division. Licenses last two years, require a passed inspection under the International Property Maintenance Code, cost $200 for a single-family home per the city's application, aren't transferable to a new owner, and require a local agent who lives within 50 miles. Call 586-574-4633.",
    },
    {
      question: "What are property taxes on a rental in Warren, MI?",
      answer:
        "Per the Macomb County 2025 Apportionment Report, non-homestead totals in Warren range from 67.22 mills (Eastpointe schools area) to 73.00 mills (Fitzgerald), with Warren Consolidated at 67.83. That's about $6,700 to $7,300 a year per $100,000 of taxable value. After a purchase, taxable value usually resets to about half of market value.",
    },
    {
      question: "How much does a house rent for in Warren?",
      answer:
        "Sources differ widely. Zumper's December 2026 median asking rent was $1,425 for a 3-bedroom and about $1,395 for houses; RentCafe's November 2026 average for a 2-bedroom apartment was $1,292; NeighborhoodScout's Q2 2026 average market rent was $1,873; and the Census ACS 2024 median gross rent across all leases was $1,258. Underwrite with leased MLS comps for the specific street.",
    },
    {
      question: "Does a Warren rental cash-flow?",
      answer:
        "With 20% down at an assumed 7.5% investor rate, a $180,000 house renting for $1,425 runs about $480 a month negative after taxes, insurance, an 8% vacancy reserve, a 10% repair reserve and the license fee. Break-even rent is about $2,010. It works with a lower price, a higher proven rent, or more money down (about 29% down if it rents near $1,873).",
    },
    {
      question: "Is Warren or Sterling Heights better for investors?",
      answer:
        "Warren has the higher yield, about 9.3% gross versus 7.1%, and still leads after its higher property taxes (roughly 5.9% vs 4.2% by our estimate). Sterling Heights has newer homes, lower crime (2.34 vs 5.41 violent crimes per 1,000 in 2024) and no citywide rental license that we found. Many investors choose based on how hands-on they want to be.",
    },
    {
      question: "Who can help me buy an investment property in Warren?",
      answer:
        "Real Estate Market Center helps Warren and Macomb County investors find on- and off-market rentals, underwrite them with leased comps and the correct non-homestead tax for the parcel, and plan for the city rental inspection before closing. Sundus Lewis and the team have closed $100M+ across Metro Detroit and hold a 5.0 rating across 115+ Google reviews.",
    },
  ],
  related: [
    { href: "/detroit-duplex-multifamily-market", label: "Detroit duplex prices & rents by ZIP" },
    { href: "/real-estate-investment-sterling-heights", label: "Real estate investment in Sterling Heights" },
    { href: "/best-metro-detroit-suburbs-to-invest", label: "Best Metro Detroit suburbs to invest in" },
    { href: "/rental-property-roi-calculator", label: "Rental property ROI calculator" },
    { href: "/keep-or-sell-rental-property-calculator", label: "Keep or sell rental property calculator" },
    { href: "/sterling-heights-vs-warren", label: "Sterling Heights vs. Warren" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/sell-rental-property-michigan", label: "Selling a rental property in Michigan" },
    { href: "/warren-real-estate-agent", label: "Warren real estate agent" },
  ],
  ctaHeading: "Looking at a Warren rental? Let's check the numbers first.",
  ctaBody: (
    <>
      Send us the address or the kind of property you want. We&rsquo;ll pull leased rent comps, the real non-homestead
      tax for that parcel, and what the city inspection is likely to flag, before you make an offer.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Book a free investor strategy call" },
  metaTitle: "Real Estate Investment in Warren, MI (2026): Rental License, Taxes & Real Math",
  metaDescription:
    "Investing in Warren, MI: the city rental license (inspection every 2 years, $200), rental tax rates for all 6 school districts (67 to 73 mills), rents from 5 sources, a worked $180K cash-flow example, and live Realcomp data.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
