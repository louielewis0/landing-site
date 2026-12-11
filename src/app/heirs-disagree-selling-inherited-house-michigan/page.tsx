import type { Metadata } from "next";
import CalcPage, { calcMetadata } from "@/components/site/CalcPage";
import Calculator from "./Calculator";

const SLUG = "heirs-disagree-selling-inherited-house-michigan";

export const metadata: Metadata = calcMetadata({
  slug: SLUG,
  title: "Do All Heirs Have to Agree to Sell an Inherited House in Michigan? (2026)",
  description:
    "No, not always. How Michigan's heirs property law (in effect since April 2025) handles siblings who disagree: court appraisal, a 45-day buyout right, and an open-market sale through a broker. Plus a free heir buyout calculator.",
});

const SRC = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const MCL = (sec: string) => `https://www.legislature.mi.gov/documents/mcl/pdf/MCL-${sec}.pdf`;
const th = { textAlign: "left" as const, padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 13, color: "var(--s-ink)" };
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", fontSize: 14, color: "var(--s-muted)", verticalAlign: "top" as const };

export default function Page() {
  return (
    <CalcPage
      slug={SLUG}
      crumbLabel="When Heirs Disagree About Selling"
      eyebrow="Inherited homes · Michigan law · 2026"
      h1={
        <>
          Do all heirs have to agree to <span style={{ color: "var(--s-gold)" }}>sell the house?</span>
        </>
      }
      h1Text="Do All Heirs Have to Agree to Sell an Inherited House in Michigan?"
      sub={
        <>
          Not always. It depends on whose name is on the deed right now. And since April 2, 2025, Michigan has a specific law for
          family-inherited property that gives the heirs who want to keep the house a first right to buy out the ones who want to
          sell, at a court-appraised price.
        </>
      }
      bullets={["Plain-English walk through the 2025 law", "Heir buyout calculator", "Free, no email required"]}
      video={{
        youtubeId: "fIPhFWUxlgo",
        title: "Do All Heirs Have to Agree to Sell a House in Michigan? The New 2025 Law Explained",
        description:
          "Do all heirs have to agree to sell an inherited house in Michigan? Since April 2, 2025, Michigan's Uniform Partition of Heirs Property Act sets the process: a court appraisal, a 45-day right for the heirs who want to keep the home to buy out the one who wants to sell, and an open-market sale through a licensed broker if no one does.",
        uploadDate: "2026-12-11",
        durationISO: "PT24S",
      }}
      appDescription="A free calculator for Michigan heirs that compares a court buyout price under the Uniform Partition of Heirs Property Act with each heir's net share of an open-market sale."
      sections={[
        {
          heading: "The short answer",
          body: (
            <>
              <p>
                <strong>If the house is still in the estate</strong>{" "}(probate is open and the deed is still in your parent&rsquo;s
                name), the personal representative usually does not need every heir to sign. Michigan&rsquo;s probate code lets a
                personal representative sell estate land, at public or private sale, unless the will or a court order says
                otherwise, as long as they act reasonably for the benefit of the people interested in the estate (
                <a href={MCL("700-3715")} style={link} {...SRC}>MCL 700.3715</a>
                ). Heirs who object can raise it with the probate court.
              </p>
              <p>
                <strong>If the house has already passed to the heirs</strong>{" "}(they now own it together, usually as tenants in
                common, through a deed, a Lady Bird deed or the end of probate), then yes, a normal sale needs every owner to sign. But no owner can
                be forced to stay in forever: any co-owner can ask the circuit court to divide or sell the property (
                <a href={MCL("600-3301")} style={link} {...SRC}>MCL 600.3301</a>
                ). For family-inherited property, the court now has to follow Michigan&rsquo;s{" "}
                <strong>Uniform Partition of Heirs Property Act</strong>, added by 2024 Public Act 215 and in effect since April 2,
                2025.
              </p>
            </>
          ),
        },
        {
          heading: "Is your house \"heirs property\"?",
          body: (
            <>
              <p>
                Under the definition in{" "}
                <a href={MCL("600-3402")} style={link} {...SRC}>MCL 600.3402</a>, property is heirs property when it&rsquo;s held as
                tenants in common and, at the time someone files to partition it, all three of these are true:
              </p>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li>There&rsquo;s no written agreement binding all the owners that says how a partition would work.</li>
                <li>At least one owner got their share from a relative, living or deceased.</li>
                <li>
                  At least 20% of the ownership is held by relatives, <em>or</em>{" "}20% is held by someone who got it from a relative,{" "}
                  <em>or</em>{" "}at least 20% of the owners are relatives.
                </li>
              </ul>
              <p>
                That describes most &ldquo;Mom left the house to the three of us&rdquo; situations. If it applies, the court must use the
                heirs property process unless every owner agrees in writing to do something else (
                <a href={MCL("600-3403")} style={link} {...SRC}>MCL 600.3403</a>
                ).
              </p>
            </>
          ),
        },
        {
          heading: "What happens if one heir sues to force a sale",
          body: (
            <>
              <p>The heirs property process runs in this order:</p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
                  <thead>
                    <tr>
                      <th style={th}>Step</th>
                      <th style={th}>What the law says</th>
                      <th style={th}>Clock</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={td}><strong>1. Value</strong></td>
                      <td style={td}>Unless all heirs agree on a value, the court orders an appraisal by a disinterested licensed Michigan appraiser, valuing the home as if one person owned all of it (<a href={MCL("600-3406")} style={link} {...SRC}>§3406</a>).</td>
                      <td style={td}>Notice within 10 days of filing; 30 days to object; hearing no sooner than 30 days after notice</td>
                    </tr>
                    <tr>
                      <td style={td}><strong>2. Buyout right</strong></td>
                      <td style={td}>Heirs who did <em>not</em>{" "}ask for a sale may buy out the ones who did, at the court&rsquo;s value times their share (<a href={MCL("600-3407")} style={link} {...SRC}>§3407</a>).</td>
                      <td style={td}>45 days to elect; at least 60 days to pay</td>
                    </tr>
                    <tr>
                      <td style={td}><strong>3. Divide, if possible</strong></td>
                      <td style={td}>If no buyout, the court orders a physical division unless that would cause great prejudice to the owners as a group (<a href={MCL("600-3408")} style={link} {...SRC}>§3408</a>). For a single house, that&rsquo;s rarely practical.</td>
                      <td style={td}>Court decides</td>
                    </tr>
                    <tr>
                      <td style={td}><strong>4. Open-market sale</strong></td>
                      <td style={td}>A court-ordered sale must be an <strong>open-market sale through a licensed Michigan real estate broker</strong>, listed no lower than the court&rsquo;s value, unless the court finds sealed bids or an auction would be better for the owners (<a href={MCL("600-3410")} style={link} {...SRC}>§3410</a>).</td>
                      <td style={td}>Heirs have 10 days to agree on a broker, or the court picks one</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Two things in this law matter most in practice. First, the heirs who want to keep the home get a real chance to do
                it at a fair, court-set price, instead of losing it at a courthouse auction. Second, if it is sold, it goes to the
                open market with a broker, which is how families get full value. Add up the minimum waiting periods after the
                appraisal is filed and a court buyout takes at least about <strong>145 days</strong>, before counting the time to
                file, serve everyone and get the appraisal done.
              </p>
            </>
          ),
        },
        {
          heading: "Ways families settle it without going to court",
          body: (
            <>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li>
                  <strong>Agree on one value first.</strong>{" "}Most disputes are really about price. A written market analysis or an
                  appraisal everyone can see often ends the argument. If all heirs agree on the value, even a court must adopt it
                  (§3406(2)).
                </li>
                <li>
                  <strong>Negotiate a private buyout.</strong>{" "}The calculator above shows the two anchors: the statutory buyout
                  figure (value times share) and what the departing heirs would net from an open-market sale after commission and
                  costs. Any price in between can work.
                </li>
                <li>
                  <strong>Agree to list it, with rules.</strong>{" "}Put a list price, a minimum acceptable offer and a deadline in
                  writing. That written agreement also takes the property out of the heirs property process if anyone later
                  files (§3403).
                </li>
                <li>
                  <strong>Account for who paid what.</strong>{" "}Taxes, insurance and repairs one heir paid alone are a common
                  sticking point. The court weighs those contributions when deciding whether to divide the property (§3409);
                  families can credit them in a private deal too.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "Taxes and costs to know before anyone signs",
          body: (
            <>
              <p>
                Inherited property generally gets a stepped-up tax basis to its value at the date of death, so selling soon after
                usually produces little or no capital gain. Our{" "}
                <a href="/selling-an-inherited-house-michigan" style={link}>guide to selling an inherited house in Michigan</a>{" "}
                covers probate, the basis rule and selling as-is. A seller also pays Michigan&rsquo;s transfer tax of 0.86% (0.75%
                state plus 0.11% county) on the sale price; see the full{" "}
                <a href="/cost-of-selling-a-house-in-michigan" style={link}>cost of selling a house in Michigan</a>.
              </p>
              <p>
                If one heir keeps the house, watch the property tax. A transfer of ownership normally uncaps the taxable value, though
                Michigan exempts some transfers between close relatives when the home isn&rsquo;t rented or used commercially. Run
                the numbers in our{" "}
                <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Where a broker fits in",
          body: (
            <>
              <p>
                A broker can&rsquo;t give legal advice, and in a contested case every heir should talk to a Michigan probate or real
                estate attorney. What a broker can do is give the family a neutral, written read on value from recent sales, and
                if the heirs agree to sell, or the court orders an open-market sale, list it to get full price. Real Estate Market
                Center, an independent Metro Detroit brokerage since 2003, helps families value and sell inherited homes; see our{" "}
                <a href="/sell-my-house-as-is-metro-detroit" style={link}>as-is selling guide</a>{" "}if the house needs work, or get a{" "}
                <a href="/home-value" style={link}>free home valuation</a>{" "}to start.
              </p>
            </>
          ),
        },
      ]}
      faqHeading="Heirs who disagree: common questions"
      faqs={[
        {
          question: "Do all heirs have to agree to sell an inherited house in Michigan?",
          answer:
            "Not always. If the house is still in an open probate estate, the personal representative can usually sell it without every heir's signature, unless the will or a court order says otherwise (MCL 700.3715). If the heirs already own it together, a normal sale needs every owner to sign, but any co-owner can ask the circuit court to partition it, and since April 2, 2025 family-inherited property goes through Michigan's Uniform Partition of Heirs Property Act.",
        },
        {
          question: "Can one sibling force the sale of an inherited house in Michigan?",
          answer:
            "A sibling who co-owns the house can file a partition action in circuit court. Under Michigan's heirs property law, the court first sets the value by appraisal, then gives the siblings who want to keep the house 45 days to elect to buy out the one who wants to sell, at the court's value times that sibling's share. Only if nobody buys them out, and the property can't fairly be divided, does the court order a sale, which must normally be an open-market sale through a licensed broker.",
        },
        {
          question: "How is the buyout price set under Michigan's heirs property law?",
          answer:
            "It's the court-determined fair market value of the entire property multiplied by the selling heir's fractional share (MCL 600.3407). The value comes from a court-ordered appraisal by a disinterested licensed appraiser, unless all of the heirs agree on a value or a valuation method first.",
        },
        {
          question: "How long does a partition of heirs property take in Michigan?",
          answer:
            "The statutory waiting periods alone add up to at least about 145 days after the court-ordered appraisal is filed if there's a buyout: 10 days for notice, 30 days before the value hearing, 45 days to elect a buyout and at least 60 days to pay. Filing, serving every heir and completing the appraisal add more time, and contested cases take longer.",
        },
        {
          question: "Will a court-ordered sale of an inherited house be an auction?",
          answer:
            "Usually not anymore for family-inherited property. Michigan's heirs property law requires an open-market sale through a licensed real estate broker, listed at no less than the court's value, unless the court finds sealed bids or an auction would be more economically advantageous for the owners as a group (MCL 600.3410).",
        },
      ]}
      ctaHeading="Stuck on what the house is worth?"
      ctaBody="We'll prepare a free written market analysis every heir can see, and if the family decides to sell, we'll list it for full value. No pressure, and no legal advice: we'll tell you when it's time to call an attorney."
      ctaPrimary={{ href: "/home-value", label: "Get a free valuation" }}
    >
      <Calculator />
    </CalcPage>
  );
}
