import type { Metadata } from "next";
import CalcPage, { calcMetadata } from "@/components/site/CalcPage";
import Calculator from "./Calculator";
import { MF_CITIES, DETROIT_DUPLEX_ZIPS, DETROIT_DUPLEX_BANDS } from "@/lib/detroit-multifamily";

const SLUG = "detroit-duplex-multifamily-market";

export const metadata: Metadata = calcMetadata({
  slug: SLUG,
  title: "Detroit Duplex Prices 2026: What They Actually Sell For, by ZIP",
  description:
    "Detroit duplexes and small multifamily, from MLS sales: asking about $69,600 a unit, selling near $54,100, at 91.7% of list with 11 months of supply. Sold prices and HUD FY2026 voucher rents by ZIP, plus a free duplex cash-flow calculator.",
});

const SRC = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const th = { textAlign: "left" as const, padding: "10px 10px", borderBottom: "1px solid var(--line)", fontSize: 12.5, color: "var(--s-ink)", whiteSpace: "nowrap" as const };
const td = { padding: "9px 10px", borderBottom: "1px solid var(--line)", fontSize: 14, color: "var(--s-muted)", whiteSpace: "nowrap" as const };
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const det = MF_CITIES.find((c) => c.city === "Detroit")!;
const gap = Math.round((1 - det.soldPerUnit / det.askPerUnit) * 100);
const grm = (z: { avgSold: number; fmr2: number }) => z.avgSold / (z.fmr2 * 24);
const dearborn = MF_CITIES.find((c) => c.city === "Dearborn")!;
const gpp = MF_CITIES.find((c) => c.city === "Grosse Pointe Park")!;
const hamtramck = MF_CITIES.find((c) => c.city === "Hamtramck")!;
const under100 = DETROIT_DUPLEX_BANDS[0].n + DETROIT_DUPLEX_BANDS[1].n;
const bandsTotal = DETROIT_DUPLEX_BANDS.reduce((t, b) => t + b.n, 0);

export default function Page() {
  return (
    <CalcPage
      slug={SLUG}
      crumbLabel="Detroit Duplex & Multifamily Market"
      eyebrow="Investor data · Realcomp MLS · December 2026"
      h1={
        <>
          Detroit duplexes: what they <span style={{ color: "var(--s-gold)" }}>actually sell for</span>, ZIP by ZIP
        </>
      }
      h1Text="Detroit Duplex & Multifamily Prices (2026): Sold Prices and Rents by ZIP"
      sub={
        <>
          Listing sites show asking prices. This page shows what Detroit duplexes and small multifamily buildings{" "}
          <em>sold</em>{" "}for over the last 12 months, from the MLS, next to what HUD says each ZIP rents for. Then run any deal
          through the calculator.
        </>
      }
      bullets={["Closed MLS sales, not asking prices", "HUD FY2026 rents for every ZIP", "Free, no email required"]}
      appDescription="A free Detroit duplex calculator that loads each ZIP's average sold duplex price from MLS data and HUD's FY2026 Small Area Fair Market Rent, then estimates net operating income, cap rate, cash flow and cash-on-cash return."
      sections={[
        {
          heading: "The short answer",
          body: (
            <>
              <p>
                In the 12 months to December 11, 2026, {det.sold12} multifamily buildings sold in Detroit through the MLS, and{" "}
                {det.active} are for sale now. At that pace there are about <strong>{det.mos} months of supply</strong>, a
                buyer&rsquo;s market by any standard (economists put a balanced market around 4 to 6 months). Buildings that sold went
                for <strong>{det.stl}% of their final list price</strong>{" "}on average, after about {det.dom} days on the market.
              </p>
              <p>
                The gap between asking and selling is the headline. Active Detroit multifamily listings ask about{" "}
                <strong>{usd(det.askPerUnit)} per unit</strong>; the ones that sold closed at about{" "}
                <strong>{usd(det.soldPerUnit)} per unit</strong>, roughly {gap}% less. Duplexes are most of the market:{" "}
                {det.duplexSold12} of the {det.sold12} sales, at an average of {usd(det.duplexSoldAvg)}, while the{" "}
                {det.duplexActive} duplexes for sale now ask {usd(det.duplexAskAvg)} on average. Part of that gap is mix (better
                buildings ask more and some sit), and part is negotiation. Either way, an asking price is not a comp.
              </p>
            </>
          ),
        },
        {
          heading: "Sold prices and HUD rents by Detroit ZIP",
          body: (
            <>
              <p>
                Every ZIP below had at least 9 duplex sales in the last 12 months. The HUD figure is the FY2026 Small Area Fair
                Market Rent for a 2-bedroom unit. In the Detroit-Warren-Livonia area, all voucher programs set rent limits by ZIP
                using these numbers (
                <a href="https://www.huduser.gov/portal/datasets/fmr/fmrs/FY2026_code/2026summary.odn?&year=2026&fmrtype=Final&selection_type=county&fips=2616399999" style={link} {...SRC}>HUD</a>
                ). The gross rent multiplier assumes two 2-bedroom units at that rent: price divided by a year of gross rent.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
                  <thead>
                    <tr>
                      <th style={th}>ZIP</th>
                      <th style={th}>Area (approx.)</th>
                      <th style={th}>Sold (12 mo)</th>
                      <th style={th}>Avg sold</th>
                      <th style={th}>Sold vs. list</th>
                      <th style={th}>Days</th>
                      <th style={th}>For sale now</th>
                      <th style={th}>HUD 2 BR</th>
                      <th style={th}>Gross rent multiplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DETROIT_DUPLEX_ZIPS.map((z) => (
                      <tr key={z.zip}>
                        <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>{z.zip}</td>
                        <td style={td}>{z.area}</td>
                        <td style={td}>{z.sold}</td>
                        <td style={td}>{usd(z.avgSold)}</td>
                        <td style={td}>{z.stl}%</td>
                        <td style={td}>{z.dom}</td>
                        <td style={td}>{z.active}</td>
                        <td style={td}>{usd(z.fmr2)}</td>
                        <td style={td}>{grm(z).toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Read the multiplier carefully. A low number (Detroit&rsquo;s lowest-priced ZIPs run around 2.5 to 4) means the price is
                cheap relative to the rent a voucher could pay, which is exactly why those duplexes attract investors. It also
                usually means the building needs work, the block has vacancy, or both. The higher-multiplier ZIPs, like
                Southwest Detroit (48209), Indian Village and West Village (48214), New Center (48202) and Woodbridge (48208),
                are where buyers are paying for location and condition, not just the rent roll.
              </p>
              <p>
                Detroit duplex prices are spread wide: {under100} of the {bandsTotal} duplex sales in the last year, about{" "}
                {Math.round((under100 / bandsTotal) * 100)}%, closed under $100,000, while {DETROIT_DUPLEX_BANDS[5].n}{" "}sold for
                $300,000 or more.
              </p>
            </>
          ),
        },
        {
          heading: "Gross isn't net: the four costs that sink Detroit duplex math",
          body: (
            <>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li>
                  <strong>Property tax after the sale.</strong>{" "}A rental doesn&rsquo;t get Michigan&rsquo;s 18-mill homestead exemption,
                  and the year after you buy, the taxable value uncaps toward half of market value. Detroit&rsquo;s assessor puts
                  commercial-rate millage at roughly 88 mills (
                  <a href="https://detroitmi.gov/departments/office-chief-financial-officer/ocfo-divisions/office-assessor/office-assessor-faqs" style={link} {...SRC}>City of Detroit</a>
                  ), so a rental can owe something on the order of 4% of its price a year. Never underwrite from the seller&rsquo;s
                  bill; run it through our{" "}
                  <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
                </li>
                <li>
                  <strong>Rehab and inspection.</strong>{" "}Voucher units must pass inspection, and Detroit requires rental
                  registration and a certificate of compliance before a unit can be rented. Budget for roofs, boilers, electrical
                  and lead-safe work on pre-1978 buildings.
                </li>
                <li>
                  <strong>The HUD number is a ceiling.</strong>{" "}Housing authorities generally set their payment standards between
                  90% and 110% of the Fair Market Rent, and rent must be reasonable for the unit and block. A 2-bedroom with no
                  updates will not command the top of the range.
                </li>
                <li>
                  <strong>Vacancy and turnover.</strong>{" "}Two units means two turnovers. The calculator defaults to 8% vacancy and a
                  12% repair reserve; on older buildings, both can run higher.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "Outside the city: where small multifamily trades",
          body: (
            <>
              <p>
                Detroit is about two-thirds of the region&rsquo;s small multifamily sales. The rest are spread thin, so treat these as
                directional: a handful of sales can swing the averages.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
                  <thead>
                    <tr>
                      <th style={th}>City</th>
                      <th style={th}>Sold (12 mo)</th>
                      <th style={th}>Avg sold</th>
                      <th style={th}>Sold per unit</th>
                      <th style={th}>Sold vs. list</th>
                      <th style={th}>Days</th>
                      <th style={th}>For sale now</th>
                      <th style={th}>Months of supply</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MF_CITIES.filter((c) => c.sold12 >= 9).map((c) => (
                      <tr key={c.city}>
                        <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>{c.city}</td>
                        <td style={td}>{c.sold12}</td>
                        <td style={td}>{usd(c.soldAvg)}</td>
                        <td style={td}>{usd(c.soldPerUnit)}</td>
                        <td style={td}>{c.stl}%</td>
                        <td style={td}>{c.dom}</td>
                        <td style={td}>{c.active}</td>
                        <td style={td}>{c.mos ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Two contrasts stand out. <strong>Dearborn</strong>{" "}had {dearborn.sold12} sales against just {dearborn.active}{" "}
                listings now, about {dearborn.mos} months of supply, a seller&rsquo;s market (Grosse Pointe and Wyandotte read even lower, on just one listing each).{" "}
                <strong>Hamtramck</strong>{" "}duplexes averaged {usd(hamtramck.duplexSoldAvg)}, about {Math.round((hamtramck.duplexSoldAvg / det.duplexSoldAvg - 1) * 100)}% more than Detroit&rsquo;s, and{" "}
                <strong>Grosse Pointe Park</strong>{" "}two-family flats averaged {usd(gpp.duplexSoldAvg)}. Those flats are a
                different product: owner-occupied upper/lower units on tree-lined streets, bought as much for the address as the
                rent. See our{" "}
                <a href="/luxury-homes-grosse-pointe-park" style={link}>Grosse Pointe Park guide</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Buying or selling a duplex in this market",
          body: (
            <>
              <p>
                <strong>Buying in Detroit:</strong>{" "}with 11 months of supply and sales closing well under list, you have room to
                negotiate. Comp against <em>sold</em>{" "}duplexes on the same few blocks, get the real tax and water history, and
                price the rehab before you price the offer. Our{" "}
                <a href="/rental-property-roi-calculator" style={link}>rental property ROI calculator</a>{" "}handles single-family
                rentals the same way.
              </p>
              <p>
                <strong>Selling:</strong>{" "}buyers in this segment are investors with calculators. A rent roll, leases, recent
                utility bills and a clean inspection history are worth more than photos. If you&rsquo;re deciding whether to hold,
                run the{" "}
                <a href="/keep-or-sell-rental-property-calculator" style={link}>keep-or-sell calculator</a>{" "}and read our guide to{" "}
                <a href="/sell-rental-property-michigan" style={link}>selling a rental in Michigan</a>, including the tax bill
                cash buyers don&rsquo;t mention. Trading up? A{" "}
                <a href="/1031-exchange-michigan" style={link}>1031 exchange</a>{" "}can defer the tax.
              </p>
              <p>
                Browse{" "}
                <a href="/homes?location=Detroit" style={link}>homes for sale in Detroit</a>, compare the{" "}
                <a href="/best-metro-detroit-suburbs-to-invest" style={link}>best Metro Detroit suburbs to invest in</a>, or check
                whether your city is a{" "}
                <a href="/buyers-or-sellers-market-metro-detroit" style={link}>buyer&rsquo;s or seller&rsquo;s market</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Where the numbers come from",
          body: (
            <>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li>
                  <strong>Sales and listings:</strong>{" "}Real Estate Market Center&rsquo;s aggregates of Realcomp II Ltd. MLS data,
                  &ldquo;residential income&rdquo; property type (2 or more units), closed sales in the 12 months to December 11,
                  2026, and active listings on that date. Aggregates only; no individual listing is shown.
                </li>
                <li>
                  <strong>Prices are averages, not medians.</strong>{" "}Per-unit figures divide total dollars by total units.
                  &ldquo;Sold vs. list&rdquo; compares total sold prices with the final list prices of those same buildings.
                </li>
                <li>
                  <strong>Cities are MLS mailing cities;</strong>{" "}area names next to ZIPs are approximate, since ZIPs cross
                  neighborhood lines.
                </li>
                <li>
                  <strong>Rents:</strong>{" "}HUD FY2026 Small Area Fair Market Rents, Detroit-Warren-Livonia HUD Metro FMR Area.
                </li>
              </ul>
              <p>Information deemed reliable but not guaranteed. Not financial or tax advice.</p>
            </>
          ),
        },
      ]}
      faqHeading="Detroit duplexes: common questions"
      faqs={[
        {
          question: "How much does a duplex cost in Detroit in 2026?",
          answer: `Detroit duplexes that sold through the MLS in the 12 months to December 11, 2026 averaged about ${usd(det.duplexSoldAvg)} (${det.duplexSold12} sales), while duplexes listed for sale on that date asked about ${usd(det.duplexAskAvg)} on average. Prices vary widely by ZIP, from under $100,000 in parts of the east and west sides to about $200,000 or more in Southwest Detroit, New Center and Woodbridge.`,
        },
        {
          question: "Is Detroit multifamily a buyer's market right now?",
          answer: `Yes. Detroit had about ${det.mos} months of multifamily supply (${det.active} for sale against ${det.sold12} sales in 12 months), and buildings sold for ${det.stl}% of their final list price on average, after about ${det.dom} days. Economists generally treat 4 to 6 months as balanced.`,
        },
        {
          question: "What will Section 8 pay for a 2-bedroom in Detroit?",
          answer:
            "It depends on the ZIP. HUD's FY2026 Small Area Fair Market Rents for a 2-bedroom range from about $1,060 (48209) to $2,120 (48226 downtown) across Detroit, with most neighborhood ZIPs between about $1,100 and $1,400. Housing authorities generally set payment standards between 90% and 110% of those figures, and the unit must pass inspection.",
        },
        {
          question: "What is a good gross rent multiplier for a Detroit duplex?",
          answer:
            "Using HUD 2-bedroom rents, Detroit's busiest duplex ZIPs trade around 3 to 4.5 times a year's gross rent, and the most sought-after areas around 6 to 8 or more. A low multiplier looks attractive on paper but usually reflects rehab needs, vacancy risk and high property taxes, so judge deals on net operating income, not gross rent.",
        },
        {
          question: "How are rental properties taxed in Detroit?",
          answer:
            "A rental doesn't receive Michigan's 18-mill homestead exemption, and its taxable value uncaps the year after a sale. Detroit's assessor cites roughly 88 mills for commercial-rate property, so budget for a tax bill far above what an owner-occupant seller paid. Confirm the estimate for the specific parcel before you buy.",
        },
      ]}
      ctaHeading="Looking at a specific Detroit duplex?"
      ctaBody="Send the address. We'll pull sold duplex comps on those blocks, the tax and listing history, and what similar units actually rent for, so you know your number before you offer."
      ctaPrimary={{ href: "/contact", label: "Talk to an investor-savvy broker" }}
    >
      <Calculator />
    </CalcPage>
  );
}
