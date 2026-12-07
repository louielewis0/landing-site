import type { Metadata } from "next";
import CalcPage, { calcMetadata } from "@/components/site/CalcPage";
import Calculator from "./Calculator";

const SLUG = "keep-or-sell-rental-property-calculator";

export const metadata: Metadata = calcMetadata({
  slug: SLUG,
  title: "Keep or Sell Rental Property Calculator (Michigan, 2026)",
  description:
    "Free keep-or-sell calculator for Michigan landlords. Compare selling your rental now, after depreciation recapture, capital gains and Michigan's 4.25% tax, against keeping it for cash flow and appreciation. Includes break-even and 1031 estimates.",
});

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const th = { textAlign: "left" as const, padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 13, color: "var(--s-ink)" };
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 14, color: "var(--s-muted)", verticalAlign: "top" as const };

export default function Page() {
  return (
    <CalcPage
      slug={SLUG}
      crumbLabel="Keep or Sell Rental Property Calculator"
      eyebrow="Landlord tool · Michigan · 2026"
      h1={
        <>
          Should you keep your rental, or <span style={{ color: "var(--s-gold)" }}>sell it now?</span>
        </>
      }
      h1Text="Keep or Sell Rental Property Calculator (Michigan)"
      sub="Most keep-or-sell calculators skip the tax bill. This one doesn't. It nets out depreciation recapture, capital gains, the 3.8% investment tax and Michigan's 4.25% income tax on both paths, then compares the cash you'd have if you sold today against keeping the property for a few more years."
      bullets={["After-tax on both paths", "Break-even appreciation rate", "Instant, no email required"]}
      appDescription="A free calculator that compares selling a Michigan rental property now against keeping it for a set number of years, including depreciation recapture, federal capital gains, the net investment income tax, Michigan income tax, transfer tax, cash flow after reserves, mortgage paydown and appreciation."
      sections={[
        {
          heading: "The short answer",
          body: (
            <>
              <p>
                Keep a rental when its cash flow plus appreciation beats what your equity would earn somewhere else,{" "}
                <strong>after</strong>{" "}the tax you&rsquo;ll owe whenever you sell. Sell when your equity has grown so
                large that the property&rsquo;s return on that equity has fallen behind safer options, or when the
                headaches cost you more than the income.
              </p>
              <p>
                The trap is comparing the two paths on the wrong numbers. Your sale price is not your money. On a typical
                Metro Detroit rental held for a decade, the tax bill alone can run into the tens of thousands, and you pay
                a version of it on either path: now if you sell, later if you keep. The calculator above taxes both
                paths so the comparison is fair.
              </p>
            </>
          ),
        },
        {
          heading: "How the calculator works",
          body: (
            <>
              <p>
                <strong>Sell now.</strong>{" "}Your sale price, minus commission and closing costs, minus Michigan&rsquo;s
                0.86% transfer tax (0.75% state plus 0.11% county), minus your mortgage payoff, minus the estimated tax on
                your gain. That net figure is then grown at the &ldquo;return on sale cash&rdquo; rate you enter, so you
                can compare it with the keep path on the same future date.
              </p>
              <p>
                <strong>Keep it.</strong>{" "}Each month it collects rent (less vacancy), sets aside your repair and
                management reserves, pays property tax, insurance and the mortgage, and adds up what&rsquo;s left. At the
                end of the holding period it sells the property at the appreciated value, pays the same kinds of selling
                costs, pays off the remaining mortgage, and pays tax on a larger gain, because you&rsquo;ll have taken
                more depreciation by then.
              </p>
              <p>
                <strong>The verdict</strong>{" "}is the difference between those two totals. The{" "}
                <strong>break-even</strong>{" "}line tells you the yearly appreciation rate at which the two paths tie,
                which is often the most useful number on the page: if you don&rsquo;t believe your area will grow faster
                than that, selling is the stronger bet.
              </p>
            </>
          ),
        },
        {
          heading: "The tax math, step by step",
          body: (
            <>
              <p>
                A rental doesn&rsquo;t get the $250,000 or $500,000 home-sale exclusion that a primary residence does (IRS
                Publication 523). Here&rsquo;s what the calculator applies, the same figures we use in our{" "}
                <a href="/sell-rental-property-michigan" style={link}>guide to selling a rental property in Michigan</a>:
              </p>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li>
                  <strong>Depreciation.</strong>{" "}Residential rental buildings are depreciated over 27.5 years, straight
                  line (IRS Publication 527). Land isn&rsquo;t depreciated, which is why the calculator asks what share of
                  your purchase price was the building. If you know the exact figure from your returns, enter it.
                </li>
                <li>
                  <strong>Recapture, capped at 25%.</strong>{" "}The part of your gain equal to the depreciation you took
                  (&ldquo;unrecaptured section 1250 gain&rdquo;) is taxed at your ordinary rate, but no higher than 25%
                  (IRS Publication 544). The IRS counts depreciation that was allowed or allowable, so skipping it on
                  your returns doesn&rsquo;t avoid this.
                </li>
                <li>
                  <strong>Long-term capital gains.</strong>{" "}The rest of the gain is taxed at 0%, 15% or 20% if you held
                  the property more than a year.
                </li>
                <li>
                  <strong>Net investment income tax, 3.8%.</strong>{" "}Applies to higher earners, with modified AGI over
                  $200,000 single or $250,000 married filing jointly (IRS Topic 559).
                </li>
                <li>
                  <strong>Michigan income tax, 4.25%.</strong>{" "}Michigan taxes the gain as income. Treasury confirmed the
                  rate stays at 4.25% for the 2026 tax year.
                </li>
              </ul>
              <p>
                Worked example, using the calculator&rsquo;s defaults: a house bought for $150,000, with about $120,000
                of that allocated to the building, rented for 12 years. Depreciation is roughly $4,364 a year, about
                $52,000 in total. Sold today for $260,000 with about 6.4% in total selling costs, the taxable gain is
                roughly $146,000. Recapture at a 22% bracket, 15% on the rest and Michigan&rsquo;s 4.25% put the
                estimated tax near <strong>$31,700</strong>, before any 3.8% NIIT. That&rsquo;s money you don&rsquo;t
                have to spend if you keep the property, but you will owe a larger version of it later unless you
                exchange or hold until death.
              </p>
            </>
          ),
        },
        {
          heading: "Keep vs. sell: what usually decides it",
          body: (
            <>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
                  <thead>
                    <tr>
                      <th style={th}>Signal</th>
                      <th style={th}>Points toward keeping</th>
                      <th style={th}>Points toward selling</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={td}>Return on equity</td>
                      <td style={td}>Cash flow is a healthy share of your equity</td>
                      <td style={td}>Lots of equity, thin cash flow</td>
                    </tr>
                    <tr>
                      <td style={td}>Mortgage rate</td>
                      <td style={td}>Locked at a low rate you can&rsquo;t replace</td>
                      <td style={td}>Paid off or high rate</td>
                    </tr>
                    <tr>
                      <td style={td}>Big repairs</td>
                      <td style={td}>Roof, furnace and windows are recent</td>
                      <td style={td}>Roof, furnace or sewer line near end of life</td>
                    </tr>
                    <tr>
                      <td style={td}>Area outlook</td>
                      <td style={td}>Rents and values still climbing</td>
                      <td style={td}>Expected growth below your break-even rate</td>
                    </tr>
                    <tr>
                      <td style={td}>Your time</td>
                      <td style={td}>You enjoy managing, or pay a manager and still cash flow</td>
                      <td style={td}>The calls and turnovers cost you more than the income</td>
                    </tr>
                    <tr>
                      <td style={td}>Tax situation</td>
                      <td style={td}>Big gain you&rsquo;d rather defer or never realize</td>
                      <td style={td}>Lower-income year, or you&rsquo;ll 1031 into something better</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The first row matters most and gets ignored most. A house you bought for $150,000 that&rsquo;s now worth
                $260,000 with $90,000 left on the loan has about $170,000 of equity. If it clears about $4,900 a year after
                reserves, that&rsquo;s under 3% cash-on-equity before appreciation. The calculator shows this as
                &ldquo;first-year cash return on your equity&rdquo; so you can see when a property has quietly become a
                low-yield place to park money.
              </p>
            </>
          ),
        },
        {
          heading: "The third option: sell and keep investing with a 1031",
          body: (
            <>
              <p>
                If the real problem is <em>this</em>{" "}property (an old roof, a bad tenant pattern, a flat
                neighborhood) rather than owning rentals at all, a 1031 like-kind exchange lets you sell and buy another
                investment property while deferring federal capital-gains and recapture tax. You must use a qualified
                intermediary, identify the replacement within <strong>45 days</strong>, and close within{" "}
                <strong>180 days</strong>. Michigan follows the federal treatment.
              </p>
              <p>
                The calculator shows roughly how much tax an exchange would defer today. For the full rules see our{" "}
                <a href="/1031-exchange-michigan" style={link}>1031 exchange guide for Michigan</a>, and the{" "}
                <a href="/1031-exchange-calculator" style={link}>1031 calculator</a>{" "}runs the deferral in more detail.
                Looking for where to trade into? Our{" "}
                <a href="/best-metro-detroit-suburbs-to-invest" style={link}>best Metro Detroit suburbs to invest in</a>{" "}
                ranks the options.
              </p>
            </>
          ),
        },
        {
          heading: "If you decide to sell",
          body: (
            <>
              <p>
                Selling a tenant-occupied home in Michigan has its own rules. A fixed-term lease stays in force after the
                sale. A month-to-month tenancy can be ended with notice equal to one rental period, usually one month,
                under MCL 554.134. Under MCL 554.614 you stay liable for the security deposit until it&rsquo;s transferred
                to the buyer and the tenant is notified by mail. Our{" "}
                <a href="/sell-rental-property-michigan" style={link}>rental-seller guide</a>{" "}covers the tenant-in-place
                vs. vacant decision and why a cash offer&rsquo;s discount often costs more than a couple of months of
                vacancy.
              </p>
              <p>
                The two inputs that swing this calculator most are your sale price and your rent. Online estimates miss
                both by enough to flip the verdict. Get a real number with a{" "}
                <a href="/home-value" style={link}>free home valuation</a>, check what nearby rentals are listed at on{" "}
                <a href="/homes" style={link}>our home search</a>, or test the rent side in the{" "}
                <a href="/rental-property-roi-calculator" style={link}>rental property ROI calculator</a>. If the home was
                once your primary residence, the{" "}
                <a href="/sell-or-rent-calculator" style={link}>sell or rent calculator</a>{" "}is built for that
                &ldquo;accidental landlord&rdquo; case.
              </p>
            </>
          ),
        },
        {
          heading: "What this estimate leaves out",
          body: (
            <>
              <p>
                It doesn&rsquo;t tax the rental income itself year by year (depreciation often shelters much of it), and
                it doesn&rsquo;t model suspended passive losses, which can be released when you sell and lower the real
                tax bill. It doesn&rsquo;t include the home-sale exclusion for a property you lived in for 2 of the last 5
                years, the step-up in basis your heirs may get if you hold until death, or the tax on whatever your sale
                cash earns. Property tax and insurance are held flat, which understates costs a little over a long hold.
              </p>
              <p>
                Treat the result as a direction, not a decision. A CPA should confirm the tax figures, and a local broker
                should confirm the sale price and rent. Sources: IRS Publications 523, 527, 544 and Topic 559; Michigan
                Department of Treasury (4.25% individual income tax rate for 2026); Michigan Legislature (MCL 554.134,
                554.614; state and county real estate transfer tax acts).
              </p>
            </>
          ),
        },
      ]}
      faqHeading="Keep or sell a rental: common questions"
      faqs={[
        {
          question: "Should I keep or sell my rental property?",
          answer:
            "Keep it if its cash flow plus expected appreciation beats what your equity would earn elsewhere after the tax you'll owe when you sell. Sell if your equity has grown so much that the property's return on that equity is low, if a major repair is coming, or if expected growth is below your break-even rate. The calculator on this page runs both paths after tax.",
        },
        {
          question: "How much tax will I pay if I sell my rental property in Michigan?",
          answer:
            "It depends on your gain and income. Depreciation you took, or were allowed to take, is taxed at your ordinary rate capped at 25%. The rest of the gain is taxed at long-term capital-gains rates of 0%, 15% or 20%. Higher earners may owe the 3.8% net investment income tax, and Michigan taxes the gain at 4.25% for 2026. A CPA should confirm your exact numbers.",
        },
        {
          question: "What is depreciation recapture on a rental property?",
          answer:
            "Residential rental buildings are depreciated over 27.5 years, which lowers your basis. When you sell, the part of your gain equal to that depreciation is called unrecaptured section 1250 gain and is taxed at your ordinary rate, capped at 25%. The IRS counts depreciation that was allowable even if you never claimed it.",
        },
        {
          question: "Can I avoid capital gains tax when I sell a rental?",
          answer:
            "You can defer it with a 1031 like-kind exchange by reinvesting in another investment property through a qualified intermediary, identifying the replacement within 45 days and closing within 180 days. Holding until death can also matter because heirs may receive a stepped-up basis. If you lived in the home 2 of the last 5 years you may qualify for part of the home-sale exclusion, but depreciation is still taxed.",
        },
        {
          question: "What is a good return on equity for a rental property?",
          answer:
            "There's no single number, but compare your yearly cash flow after reserves to your equity, then add expected appreciation and mortgage paydown. If that total is below what a lower-risk investment would pay, the property may have become a low-yield place to hold your money. The calculator shows your first-year cash return on equity.",
        },
        {
          question: "Is it better to sell a rental with the tenant in place or vacant?",
          answer:
            "Vacant usually sells for more because owner-occupant buyers can bid, while tenant-occupied homes sell mostly to investors. A fixed-term lease stays in force after the sale, and a month-to-month tenancy can be ended with one rental period of notice under MCL 554.134. Weigh the price difference against a month or two of lost rent.",
        },
      ]}
      ctaHeading="Want a real keep-or-sell number?"
      ctaBody="The calculator is only as good as the sale price and rent you enter. A local broker will pull sold and leased comps for your address and walk through both paths with you, free, with no push either way."
      ctaPrimary={{ href: "/home-value", label: "Start with a free home valuation" }}
    >
      <Calculator />
    </CalcPage>
  );
}
