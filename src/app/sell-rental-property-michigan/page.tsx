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

const options = [
  {
    path: "List it vacant",
    buyer: "Owner-occupants and investors",
    price: "Usually the highest",
    speed: "Typical market time (about 47 to 76 days in Dec 2026 for the cities below)",
    tradeoff: "No rent while it sits empty, plus make-ready costs",
  },
  {
    path: "List it with the tenant in place",
    buyer: "Mostly investors",
    price: "Often a little lower; investors price on rent",
    speed: "Similar, if the lease and rent roll are clean",
    tradeoff: "Showings need tenant cooperation; buyer pool is smaller",
  },
  {
    path: "Sell to your tenant",
    buyer: "Your current tenant",
    price: "Fair market, negotiated",
    speed: "Depends on their financing",
    tradeoff: "No showings, no vacancy; tenant must qualify for a loan",
  },
  {
    path: "Cash “we buy houses” offer",
    buyer: "Wholesalers and flippers",
    price: "Usually the lowest",
    speed: "Fastest (often days to weeks)",
    tradeoff: "Speed and certainty cost you equity",
  },
  {
    path: "1031 exchange",
    buyer: "Any buyer; you buy a replacement",
    price: "Market price",
    speed: "Strict 45 and 180 day deadlines",
    tradeoff: "Defers tax but you must reinvest in like-kind property",
  },
];

const cities = [
  { city: "Warren", forSale: 444, avg: "$199,170", dom: 55 },
  { city: "Madison Heights", forSale: 64, avg: "$220,502", dom: 47 },
  { city: "Southfield", forSale: 204, avg: "$258,837", dom: 71 },
  { city: "Clinton Township", forSale: 236, avg: "$266,315", dom: 69 },
  { city: "Ferndale", forSale: 118, avg: "$281,504", dom: 56 },
  { city: "Auburn Hills", forSale: 41, avg: "$328,666", dom: 51 },
  { city: "Sterling Heights", forSale: 240, avg: "$368,681", dom: 76 },
  { city: "Royal Oak", forSale: 256, avg: "$475,749", dom: 72 },
];

const data: GuidePageData = {
  slug: "sell-rental-property-michigan",
  crumbLabel: "Sell a Rental Property in Michigan",
  eyebrow: "Landlord's guide · Michigan · 2026",
  h1: (
    <>
      How to Sell a <span style={{ color: "var(--s-gold)" }}>Rental Property</span> in Michigan
    </>
  ),
  h1Text: "How to Sell a Rental Property in Michigan (2026): Tenants, Taxes & Your Options",
  sub: (
    <>
      Selling a single-family rental is not like selling your own home. The tenant&rsquo;s lease, the security deposit,
      and the tax bill all follow their own rules. Here is what Michigan law says, what the IRS will take, and how to
      decide between listing it, selling to your tenant, or taking a cash offer.
    </>
  ),
  bullets: [
    "A fixed-term lease stays with the house; the buyer inherits it",
    "Depreciation you took is taxed at up to 25% when you sell",
    "Live Realcomp data for 8 rental-heavy cities, December 2026",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  video: {
    youtubeId: "yaqUTd7rgZg",
    title: "Selling a Rental Property in Michigan (2026): Tenants, Taxes & the Cash Offer Trap",
    description:
      "Before you take a cash offer on a Michigan rental: depreciation recapture at up to 25%, Michigan's 4.25% income tax, what happens to the lease and security deposit, and why two months of vacancy usually costs less than a cash discount.",
    uploadDate: "2026-12-03",
    durationISO: "PT33S",
  },
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            You can sell a Michigan rental with the tenant still living there. A <strong>fixed-term lease</strong>{" "}
            stays in force and passes to the buyer. A <strong>month-to-month tenant</strong>{" "}can be given notice equal
            to one rental period, usually one month, under MCL 554.134. You must transfer the{" "}
            <strong>security deposit</strong>{" "}to the buyer and mail the tenant written notice, or you stay liable for
            it (MCL 554.614).
          </p>
          <p>
            The part most &ldquo;we buy houses&rdquo; pages skip is tax. A rental does not get the $250,000 or $500,000
            home-sale exclusion unless you lived in it. The depreciation you claimed (or could have claimed) is taxed at up
            to <strong>25%</strong>, the rest of the gain at capital-gains rates, and Michigan adds{" "}
            <strong>4.25%</strong>. Know that number before you pick a buyer, because it changes what a &ldquo;fast
            cash&rdquo; discount really costs you.
          </p>
        </>
      ),
    },
    {
      heading: "Your five ways to sell, side by side",
      body: (
        <>
          <p>
            Every landlord has the same five doors. The right one depends on whether you value price, speed, or
            simplicity most, and on whether the tenant is an asset (paying, long lease) or a problem.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Path</th>
                  <th style={th}>Who buys</th>
                  <th style={th}>Price</th>
                  <th style={th}>Speed</th>
                  <th style={th}>The tradeoff</th>
                </tr>
              </thead>
              <tbody>
                {options.map((o) => (
                  <tr key={o.path}>
                    <td style={{ ...td, fontWeight: 600 }}>{o.path}</td>
                    <td style={td}>{o.buyer}</td>
                    <td style={td}>{o.price}</td>
                    <td style={td}>{o.speed}</td>
                    <td style={td}>{o.tradeoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            General guidance from our brokerage experience, not a guarantee. Market times are from Realcomp active
            listings, December 3, 2026 (table below).
          </p>
          <p>
            <strong>Our take:</strong>{" "}if the house is in decent shape and you can live without the rent for a couple
            of months, selling it vacant to an owner-occupant usually nets the most. Owner-occupants pay for a home they
            love; investors pay for a spreadsheet. If the tenant has a long lease at a strong rent, an investor buyer may
            pay full value for that income, and you skip the vacancy. A cash offer makes sense when the house needs real
            work, the tenant won&rsquo;t cooperate, or time matters more than money.
          </p>
        </>
      ),
    },
    {
      heading: "Selling with a tenant in place: what Michigan law says",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Fixed-term leases survive the sale.</strong>{" "}When a landlord sells during a lease, the buyer takes
              the property subject to the time left on it. You can&rsquo;t end a valid lease early just because you
              sold, unless the lease itself allows it. Read your lease for any sale or early-termination clause.
            </li>
            <li>
              <strong>Month-to-month tenants get one rental period of notice.</strong>{" "}Under MCL 554.134(1), a tenancy
              at will can be ended by either side with one month&rsquo;s notice; when rent is paid monthly, notice equal
              to the rent interval is enough. Give written notice and plan the dates so the home is empty before closing
              if your buyer needs it vacant.
            </li>
            <li>
              <strong>The security deposit must be handed off properly.</strong>{" "}MCL 554.614 says the selling landlord
              stays liable for the deposit until one of three things happens: the deposit is transferred to the buyer
              and the tenant is told in writing, by ordinary mail, with the new owner&rsquo;s name and address; the buyer
              complies with the deposit rules on their own; or the deposit is returned to the tenant. Put the transfer
              in the purchase agreement and credit it to the buyer at closing.
            </li>
            <li>
              <strong>Showings follow your lease.</strong>{" "}Michigan doesn&rsquo;t set one statewide notice period for a
              landlord to enter. Your lease&rsquo;s access clause controls, so check it and give reasonable notice.
              Tenants who feel respected show the house better. A small rent credit for keeping it show-ready is often
              money well spent.
            </li>
            <li>
              <strong>Never use pressure to empty the house.</strong>{" "}Shutting off utilities, changing locks, or removing
              a tenant&rsquo;s things without a court order is illegal in Michigan. If a tenant won&rsquo;t leave after
              proper notice, the process runs through district court. Talk to a landlord-tenant attorney first.
            </li>
          </ul>
          <p style={note}>
            Sources: MCL 554.134 (Revised Statutes of 1846) and MCL 554.614 (Landlord-Tenant Act, 1972 PA 348), Michigan
            Legislature, reviewed December 2026; Michigan Judicial Institute Landlord-Tenant Benchbook. This is general
            information, not legal advice.
          </p>
        </>
      ),
    },
    {
      heading: "The paperwork an investor buyer will ask for",
      body: (
        <>
          <p>A tenant-occupied sale goes faster when you have this ready before you list:</p>
          <ul style={list}>
            <li>
              <strong>The signed lease</strong>{" "}and any renewals or addenda (pets, parking, utilities).
            </li>
            <li>
              <strong>A rent roll or ledger:</strong>{" "}rent amount, due date, what&rsquo;s been paid, any late history.
            </li>
            <li>
              <strong>The security deposit amount</strong>{" "}and where it&rsquo;s held. Michigan requires deposits to be
              kept in a regulated financial institution (or backed by a bond).
            </li>
            <li>
              <strong>A tenant estoppel letter,</strong>{" "}signed by the tenant, confirming the rent, deposit, and lease
              end date. It protects both you and the buyer from surprises.
            </li>
            <li>
              <strong>Rental registration or certificate.</strong>{" "}Many Michigan cities require rentals to be registered
              and inspected. Detroit requires a Certificate of Compliance; Auburn Hills requires rental registration under
              its rental ordinance. Your buyer will need to register in their own name, so share your current status.
            </li>
            <li>
              <strong>Expense history:</strong>{" "}taxes, insurance, utilities you pay, and the last 2 years of repairs.
              Investors price on net income, so real numbers beat guesses.
            </li>
          </ul>
          <p>
            At closing, the title company prorates the current month&rsquo;s rent and credits the deposit to the buyer.
            Michigan&rsquo;s seller disclosure rules still apply to most residential sales; see our{" "}
            <a href="/michigan-seller-disclosure-requirements" style={link}>seller disclosure guide</a>.
          </p>
        </>
      ),
    },
    {
      heading: "The tax bill on a rental sale (with a worked example)",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Depreciation recapture, up to 25%.</strong>{" "}Residential rental buildings are depreciated over
              27.5 years. When you sell, the gain equal to that depreciation (&ldquo;unrecaptured section 1250
              gain&rdquo;) is taxed at your ordinary rate, capped at 25%. The IRS counts depreciation you were{" "}
              <em>allowed</em>{" "}to take even if you never claimed it.
            </li>
            <li>
              <strong>Capital gains on the rest.</strong>{" "}Gain above the depreciation amount is taxed at long-term
              capital-gains rates (0%, 15%, or 20%) if you held the property more than a year.
            </li>
            <li>
              <strong>Net investment income tax, 3.8%.</strong>{" "}Applies to higher earners (modified AGI over $200,000
              single or $250,000 married filing jointly).
            </li>
            <li>
              <strong>Michigan income tax, 4.25%.</strong>{" "}Michigan taxes the gain as income. Treasury confirmed the rate
              stays at 4.25% for the 2026 tax year.
            </li>
            <li>
              <strong>Lived there before you rented it?</strong>{" "}You may still get part of the home-sale exclusion if you
              lived in it 2 of the 5 years before the sale, but depreciation is never excluded, and time spent as a rental
              can reduce the exclusion. See IRS Publication 523.
            </li>
          </ul>
          <p>
            <strong>Illustrative example</strong>{" "}(round numbers, not tax advice). You bought a Warren ranch for
            $150,000 in 2014, with about $120,000 of that allocated to the building. Straight-line depreciation is roughly
            $4,364 a year, so after about 12 years you&rsquo;ve taken around <strong>$52,000</strong>. You sell for
            $260,000 and pay about $15,600 in selling costs.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <tbody>
                <tr><td style={td}>Sale price minus selling costs</td><td style={td}>$244,400</td></tr>
                <tr><td style={td}>Adjusted basis ($150,000 minus $52,000 depreciation)</td><td style={td}>$98,000</td></tr>
                <tr><td style={{ ...td, fontWeight: 600 }}>Total taxable gain</td><td style={{ ...td, fontWeight: 600 }}>about $146,400</td></tr>
                <tr><td style={td}>Recapture: $52,000 at up to 25%</td><td style={td}>up to $13,000</td></tr>
                <tr><td style={td}>Remaining $94,400 at 15%</td><td style={td}>about $14,160</td></tr>
                <tr><td style={td}>Michigan 4.25% on the full gain</td><td style={td}>about $6,220</td></tr>
                <tr><td style={{ ...td, fontWeight: 600 }}>Estimated tax before NIIT</td><td style={{ ...td, fontWeight: 600 }}>up to about $33,400</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Now picture a cash buyer offering $205,000 instead of $260,000 &ldquo;to save you the hassle.&rdquo; The
            lower price trims your tax a bit, but you still give up roughly $55,000 of sale price. Run your own numbers
            with our{" "}
            <a href="/home-sale-proceeds-calculator" style={link}>net proceeds calculator</a>, then take them to your CPA.
          </p>
          <p style={note}>
            Sources: IRS Publication 527 (residential rental property, 27.5-year recovery), Publication 544 and Form 4797
            (sales of business property), Publication 523 (selling your home), IRS Topic 559 (net investment income
            tax); Michigan Department of Treasury, 2026 individual income tax rate notice (April 15, 2026). Example is
            simplified (ignores mid-month convention, improvements, and suspended losses).
          </p>
        </>
      ),
    },
    {
      heading: "Deferring the tax: the 1031 exchange",
      body: (
        <>
          <p>
            If you want to stay invested, a 1031 like-kind exchange lets you sell the rental and buy another investment
            property while deferring federal capital-gains and recapture tax. The rules are strict: you must use a
            qualified intermediary (you can&rsquo;t touch the money), identify replacement property within{" "}
            <strong>45 days</strong>, and close within <strong>180 days</strong>. Michigan follows the federal treatment.
          </p>
          <p>
            Plan the exchange <em>before</em>{" "}you sign a purchase agreement. Our{" "}
            <a href="/1031-exchange-michigan" style={link}>1031 exchange guide for Michigan</a>{" "}covers the details, and
            the{" "}
            <a href="/1031-exchange-calculator" style={link}>1031 calculator</a>{" "}estimates the tax you&rsquo;d defer.
          </p>
        </>
      ),
    },
    {
      heading: "What rental-heavy cities look like right now (live data)",
      body: (
        <>
          <p>
            Most single-family rentals in Metro Detroit sit in starter-home suburbs. Here is what active inventory looks
            like in eight of them, pulled from the Realcomp MLS on December 3, 2026. These are{" "}
            <strong>asking prices</strong>{" "}of homes for sale now, not closed sales.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>City</th>
                  <th style={th}>Homes for sale</th>
                  <th style={th}>Avg. list price</th>
                  <th style={th}>Avg. days on market</th>
                </tr>
              </thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.city}>
                    <td style={{ ...td, fontWeight: 600 }}>{c.city}</td>
                    <td style={td}>{c.forSale}</td>
                    <td style={td}>{c.avg}</td>
                    <td style={td}>{c.dom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Market statistics compiled by Real Estate Market Center from Realcomp II Ltd. data, active residential
            listings, December 3, 2026. Averages, not medians; information deemed reliable but not guaranteed. Metro-wide,
            10,984 homes were for sale with an average of 75 days on market.
          </p>
          <p>
            What it means for a landlord: in most of these cities, a well-priced home still sells in about two months.
            That&rsquo;s the real cost of selling vacant (roughly two months of lost rent plus utilities), and it&rsquo;s
            usually far smaller than a cash buyer&rsquo;s discount. Browse current listings in{" "}
            <a href="/homes?location=Warren" style={link}>Warren</a>,{" "}
            <a href="/homes?location=Sterling%20Heights" style={link}>Sterling Heights</a>, or{" "}
            <a href="/homes?location=Royal%20Oak" style={link}>Royal Oak</a>{" "}to see your competition.
          </p>
        </>
      ),
    },
    {
      heading: "Michigan costs and rules that hit landlords differently",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Transfer tax, 0.86%.</strong>{" "}Michigan&rsquo;s state (0.75%) plus county (0.11%) transfer tax is
              normally paid by the seller. The principal-residence transfer-tax exemption doesn&rsquo;t apply to a rental.
              On a $260,000 sale that&rsquo;s about $2,236. More in our{" "}
              <a href="/cost-of-selling-a-house-in-michigan" style={link}>cost of selling guide</a>.
            </li>
            <li>
              <strong>Your buyer&rsquo;s tax bill will reset.</strong>{" "}Michigan uncaps taxable value the year after a
              sale. A rental you&rsquo;ve held for years may have a taxable value well below half its market value, so an
              investor buyer will budget for a higher bill. Expect them to price that in. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}shows how big
              the jump is.
            </li>
            <li>
              <strong>Lead paint disclosure.</strong>{" "}Homes built before 1978 require the federal lead-based paint
              disclosure, and a buyer gets a 10-day window to test unless they waive it.
            </li>
            <li>
              <strong>Condition matters more than you think.</strong>{" "}Tenant wear (paint, flooring, a tired kitchen)
              shows. A few thousand dollars in paint and flooring between tenants can move an owner-occupant&rsquo;s
              offer by far more. If repairs are bigger, see{" "}
              <a href="/sell-my-house-as-is-metro-detroit" style={link}>selling as-is on the open market</a>.
            </li>
          </ul>
          <p style={note}>
            Sources: Michigan State Real Estate Transfer Tax Act (1993 PA 330) and County Real Estate Transfer Tax;
            Michigan General Property Tax Act (Proposal A uncapping); U.S. EPA/HUD lead disclosure rule.
          </p>
        </>
      ),
    },
    {
      heading: "Should you sell at all?",
      body: (
        <>
          <p>
            Before you sell, compare it to keeping the property. A home with a low-rate mortgage and steady rent may be
            worth more to you as a rental than as a check, especially after tax. Our{" "}
            <a href="/sell-or-rent-calculator" style={link}>sell-or-rent calculator</a>{" "}and{" "}
            <a href="/rental-property-roi-calculator" style={link}>rental ROI calculator</a>{" "}put both sides on one page.
            If you&rsquo;re thinking about trading up instead, see the{" "}
            <a href="/best-metro-detroit-suburbs-to-invest" style={link}>best Metro Detroit suburbs to invest in</a>.
          </p>
          <p>
            Inherited the rental? The rules are different (stepped-up basis often wipes out most of the gain). See{" "}
            <a href="/selling-an-inherited-house-michigan" style={link}>selling an inherited house in Michigan</a>.
          </p>
        </>
      ),
    },
    {
      heading: "How we help landlords sell",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run brokerage in Troy that has helped Oakland, Macomb,
            and Wayne County owners buy and sell since 2003, with more than $100 million closed and a 5.0-star rating
            across 115+ Google reviews. Broker-owner Sundus Lewis has sold investor and owner-occupant homes for over
            20 years, so we can tell you honestly which buyer pays more for your house.
          </p>
          <ul style={list}>
            <li>A free valuation priced two ways: vacant to an owner-occupant, and tenant-in-place to an investor.</li>
            <li>A plan for the tenant: notice dates, showing schedule, deposit transfer, and estoppel letter.</li>
            <li>Marketing on the Realcomp MLS to both buyer pools, so you see real competing offers.</li>
            <li>Coordination with your CPA or 1031 intermediary before you sign.</li>
          </ul>
          <p>
            Start with a{" "}
            <a href="/home-value" style={link}>free home valuation</a>{" "}or call (248) 568-6081.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Michigan Legislature (MCL 554.134, 554.614, 1993 PA 330); IRS Publications 523, 527, 544, Topic 559;
            Michigan Department of Treasury (2026 rate notice); Realcomp II Ltd. (December 3, 2026). Figures are
            approximate. Not legal or tax advice.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Selling a rental property in Michigan: common questions",
  faqs: [
    {
      question: "Can I sell my rental property in Michigan while a tenant lives there?",
      answer:
        "Yes. A fixed-term lease stays in force after the sale and the buyer takes over as landlord for the rest of the term. A month-to-month tenancy can be ended with notice equal to one rental period, usually one month, under MCL 554.134. Many investor buyers prefer a paying tenant in place.",
    },
    {
      question: "What happens to the tenant's security deposit when I sell?",
      answer:
        "Under MCL 554.614 you stay liable for the deposit until you transfer it to the buyer and notify the tenant in writing by ordinary mail with the buyer's name and address, the buyer complies with the deposit rules, or the deposit is returned to the tenant. Most sellers credit the deposit to the buyer at closing.",
    },
    {
      question: "How much tax will I pay when I sell a rental property in Michigan?",
      answer:
        "It depends on your gain and income. Depreciation you took (or were allowed to take) is taxed at up to 25%, the rest of the gain at long-term capital-gains rates of 0%, 15%, or 20%, higher earners may owe the 3.8% net investment income tax, and Michigan taxes the gain at 4.25% for 2026. A CPA should run your exact numbers.",
    },
    {
      question: "Do I have to pay depreciation recapture if I never claimed depreciation?",
      answer:
        "Usually yes. The IRS taxes depreciation that was allowed or allowable, so skipping it on your returns doesn't avoid recapture at sale. If you missed years of depreciation, ask a CPA about correcting it before you sell.",
    },
    {
      question: "Is it better to sell a rental vacant or with the tenant in place?",
      answer:
        "Vacant usually brings the highest price because owner-occupants can buy it, but you lose rent while it's on the market. Tenant-occupied can work well when the lease is long and the rent is strong, because investors pay for that income. A local agent can price both ways so you can compare.",
    },
    {
      question: "Can I avoid capital gains tax when I sell a rental property?",
      answer:
        "You can defer it with a 1031 exchange by reinvesting in another investment property through a qualified intermediary, identifying the replacement within 45 days and closing within 180 days. If you lived in the home 2 of the last 5 years you may qualify for part of the home-sale exclusion, but depreciation is still taxed.",
    },
    {
      question: "Should I take a cash offer for my rental house?",
      answer:
        "Only if speed or the home's condition matters more than price. Cash buyers usually pay well below market to leave room for profit. In most Metro Detroit suburbs a well-priced home still sells in about two months, so compare the cash discount to two months of lost rent before deciding.",
    },
  ],
  related: [
    { href: "/detroit-duplex-multifamily-market", label: "Detroit duplex prices & rents by ZIP" },
    { href: "/keep-or-sell-rental-property-calculator", label: "Keep or sell rental property calculator" },
    { href: "/sell-or-rent-calculator", label: "Sell or rent calculator" },
    { href: "/1031-exchange-michigan", label: "1031 exchange in Michigan" },
    { href: "/home-sale-proceeds-calculator", label: "Net proceeds calculator (sellers)" },
    { href: "/cost-of-selling-a-house-in-michigan", label: "Cost of selling a house in Michigan" },
    { href: "/selling-an-inherited-house-michigan", label: "Selling an inherited house in Michigan" },
    { href: "/best-metro-detroit-suburbs-to-invest", label: "Best Metro Detroit suburbs to invest in" },
    { href: "/real-estate-investment-warren", label: "Real estate investment in Warren" },
    { href: "/real-estate-investment-sterling-heights", label: "Real estate investment in Sterling Heights" },
  ],
  ctaHeading: "Thinking about selling your rental?",
  ctaBody: (
    <>
      We&rsquo;ll price it two ways, vacant and tenant-occupied, and show you the net after costs so you can pick the
      buyer who pays the most. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get my rental's value (free)" },
  metaTitle: "How to Sell a Rental Property in Michigan (2026): Tenants & Taxes",
  metaDescription:
    "Selling a rental in Michigan: what happens to the lease and security deposit (MCL 554.614), depreciation recapture at up to 25%, Michigan's 4.25% tax, 1031 options, and live Realcomp data for 8 rental-heavy cities.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
