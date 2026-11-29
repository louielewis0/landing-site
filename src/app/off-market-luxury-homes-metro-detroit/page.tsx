import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const th = { padding: "10px 12px", borderBottom: "2px solid var(--line)", fontWeight: 700, whiteSpace: "nowrap" } as const;
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;

const options: [string, string, string][] = [
  ["Fully public (standard MLS listing)", "Every agent, plus Zillow, Realtor.com and other sites through IDX and syndication", "Maximum exposure and competition"],
  ["Coming Soon", "Agents and the public see it's on the way, but no showings", "Must go active within 5 business days of entry"],
  ["Delayed marketing", "Filed with the MLS and shown only to other MLS members at first", "Public marketing starts after the delay; seller certification required"],
  ["Office exclusive", "Filed with the MLS but shared only inside the listing brokerage", "Most private; no public marketing; seller certification required"],
];

const data: GuidePageData = {
  slug: "off-market-luxury-homes-metro-detroit",
  crumbLabel: "Off-Market Luxury Homes",
  eyebrow: "Luxury buyer & seller guide · Metro Detroit · 2026",
  h1: (
    <>
      Off-market luxury homes in <span style={{ color: "var(--s-gold)" }}>Metro Detroit</span>: how private sales work
    </>
  ),
  h1Text: "Off-Market Luxury Homes in Metro Detroit (2026): How Private Sales Work",
  sub: (
    <>
      Some of Oakland County&rsquo;s best estates change hands without ever appearing on Zillow. Here is how off-market
      and &ldquo;pocket&rdquo; listings actually work under 2026 MLS rules, what the research says about price, and how
      buyers and sellers should approach them.
    </>
  ),
  bullets: [
    "What Realcomp's 2026 rules allow",
    "Off-MLS sales: a median 1.5% less (Zillow)",
    "Michigan seller disclosure still applies",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            An <strong>off-market</strong>{" "}(or &ldquo;pocket&rdquo;) listing is a home sold without full public
            marketing. In Southeast Michigan, sellers can legitimately keep a sale private through the MLS&rsquo;s{" "}
            <strong>office exclusive</strong>{" "}or <strong>delayed marketing</strong>{" "}options, both of which require a
            signed seller certification. What a listing broker can&rsquo;t do is market a home to the public and keep it
            off the MLS: under the Clear Cooperation Policy, the listing must go into the MLS within{" "}
            <strong>one business day</strong>{" "}of public marketing.
          </p>
          <p>
            The trade-off is real. Zillow found homes sold off the MLS in 2023&ndash;2024 went for a median{" "}
            <strong>1.5% less</strong>{" "}(about $4,975), while Compass, which runs a private-listing program, reports its
            pre-marketed homes sold for more. Privacy has value; so does competition. The right choice depends on the
            seller&rsquo;s goals.
          </p>
        </>
      ),
    },
    {
      heading: "The rules in 2026: what's allowed",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Clear Cooperation Policy (NAR, effective 2020):</strong>{" "}once a home is marketed to the public
              (yard sign, social post, flyer, open house), it must be submitted to the MLS within one business day. On May
              29, 2026, NAR said it decided to keep the policy and add flexibility for sellers, so claims that it was
              repealed are wrong.
            </li>
            <li>
              <strong>Multiple Listing Options for Sellers (NAR, March 25, 2025):</strong>{" "}MLSs had to adopt it by
              September 30, 2025. It created &ldquo;delayed marketing&rdquo; listings that other agents can see before
              public marketing begins, and kept office-exclusive listings. Both require the seller&rsquo;s signed,
              informed consent to waive immediate public marketing.
            </li>
            <li>
              <strong>Realcomp (Southeast Michigan&rsquo;s MLS):</strong>{" "}its May 2026 listing policies apply the one
              business day rule, require Coming Soon listings to go active within 5 business days with no showings in the
              meantime, and set fines of $1,000, $2,000, and $5,000 or more for violations.
            </li>
          </ul>
          <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "#fff", marginTop: 14 }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 13.5, textAlign: "left" }}>
              <caption style={{ position: "absolute", left: -9999 }}>Listing options for Michigan sellers under Realcomp rules</caption>
              <thead>
                <tr>
                  <th scope="col" style={th}>Option</th>
                  <th scope="col" style={th}>Who sees it</th>
                  <th scope="col" style={th}>Key rule</th>
                </tr>
              </thead>
              <tbody>
                {options.map((o) => (
                  <tr key={o[0]}>
                    <th scope="row" style={{ ...td, fontWeight: 700 }}>{o[0]}</th>
                    <td style={td}>{o[1]}</td>
                    <td style={td}>{o[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: NAR (Clear Cooperation Policy, 2019 board vote and May 29, 2026 guidance; Multiple Listing Options
            for Sellers, March 25, 2025); Realcomp Listing Policies (May 2026). Realcomp has not published a fixed length
            for the delayed-marketing period, so ask your agent for the current rule.
          </p>
        </>
      ),
    },
    {
      heading: "What the research says about price",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Zillow (March 2025):</strong>{" "}homes sold off the MLS in 2023&ndash;2024 sold for a median $4,975, or
              1.5%, less than comparable MLS sales, and the gap was larger in communities of color (3.2%). Zillow
              estimated sellers lost about $1 billion.
            </li>
            <li>
              <strong>Compass (2024 and July 2026):</strong>{" "}reported that homes it pre-marketed privately sold for about
              2.9% more, and later 4.6% more.
            </li>
          </ul>
          <p>
            Both companies have a stake in the answer, Zillow in public listings and Compass in private ones, so treat
            them as competing claims. Neither published a share of luxury sales that happen off-market in Metro Detroit,
            and we won&rsquo;t guess one.
          </p>
        </>
      ),
    },
    {
      heading: "Selling privately: when it makes sense",
      body: (
        <>
          <p>Private marketing can be the right call when:</p>
          <ul style={list}>
            <li><strong>Privacy matters more than the last dollar,</strong>{" "}for example for public figures, executives, or during a divorce or estate settlement.</li>
            <li><strong>You want to test a price</strong>{" "}with a small group of qualified buyers before going public.</li>
            <li><strong>Timing is flexible</strong>{" "}and you don&rsquo;t need maximum competition right away.</li>
          </ul>
          <p>The costs:</p>
          <ul style={list}>
            <li><strong>Fewer buyers compete,</strong>{" "}which can mean a lower price (the Zillow finding above).</li>
            <li><strong>Weaker price discovery.</strong>{" "}Without the open market, it&rsquo;s harder to know you got top dollar.</li>
            <li>
              <strong>Fair-housing concerns.</strong>{" "}NAR says MLS listing supports fair housing by giving all buyers
              equal access, and fair-housing advocates have warned that private listings can deepen segregation.
            </li>
          </ul>
          <p>
            A middle path many luxury sellers choose is a short delayed-marketing period to give agents with qualified
            buyers a first look, then full public launch. Start with a{" "}
            <a href="/home-value" style={link}>free broker valuation</a>{" "}so you know the number before deciding.
          </p>
        </>
      ),
    },
    {
      heading: "Buying off-market: how to see homes others don't",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Work with an active local MLS member.</strong>{" "}Delayed-marketing listings are visible to MLS
              participants before the public, so an agent watching your target neighborhoods sees them first.
            </li>
            <li>
              <strong>Be specific and pre-approved.</strong>{" "}Sellers who go private want qualified buyers. A clear
              brief (area, school district, budget, must-haves) and proof of funds get you shown.
            </li>
            <li>
              <strong>Expect less negotiating leverage on information.</strong>{" "}With few comparable sales visible, ask
              for recent comps before you offer.
            </li>
            <li>
              <strong>Disclosure still applies.</strong>{" "}Michigan&rsquo;s Seller Disclosure Act requires the seller&rsquo;s
              disclosure statement before you sign a binding purchase agreement, private sale or not.
            </li>
          </ul>
          <p>
            Off-market activity is most common in the estate communities: see{" "}
            <a href="/luxury-homes-in-bloomfield-hills" style={link}>Bloomfield Hills</a>,{" "}
            <a href="/luxury-homes-in-birmingham" style={link}>Birmingham</a>, and the{" "}
            <a href="/gated-communities-oakland-county" style={link}>gated communities of Oakland County</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Michigan law still protects buyers",
      body: (
        <>
          <p>
            The Seller Disclosure Act (MCL 565.951 and following) covers transfers of one to four residential units and
            has no exception for private sales. If the disclosure arrives late, the buyer can cancel within 72 hours of
            in-person delivery or 120 hours if it was mailed, up until the deed transfers. Exemptions include certain
            court-ordered, foreclosure, fiduciary, family, and divorce transfers. Our{" "}
            <a href="/michigan-seller-disclosure-requirements" style={link}>Michigan seller disclosure guide</a>{" "}covers the
            form.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run Oakland County brokerage and Realcomp MLS member
            since 2003, with more than $100 million closed and a 5.0-star rating across 110+ Google reviews.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: National Association of REALTORS (2019, 2025, 2026); Realcomp II Ltd. listing policies (May 2026);
            Zillow research via RISMedia and Inman (March 2025); Compass via RISMedia and Real Estate News (2025, 2026);
            Michigan Legislature, MCL 565.953 and 565.954. Not legal advice.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Off-market luxury homes: common questions",
  faqs: [
    {
      question: "What is an off-market home?",
      answer:
        "An off-market or pocket listing is a home sold without full public marketing on sites like Zillow. In Southeast Michigan, sellers can keep a sale private through Realcomp's office-exclusive or delayed-marketing options, which require a signed seller certification. Once a home is marketed to the public, the Clear Cooperation Policy requires it to be entered into the MLS within one business day.",
    },
    {
      question: "Is the Clear Cooperation Policy still in effect in 2026?",
      answer:
        "Yes. On May 29, 2026, the National Association of REALTORS said it decided to retain the Clear Cooperation Policy while adding flexibility for sellers. Realcomp's May 2026 listing policies still require a listing to be submitted to the MLS within one business day of public marketing.",
    },
    {
      question: "Do off-market homes sell for less?",
      answer:
        "Research conflicts. Zillow found homes sold off the MLS in 2023–2024 sold for a median 1.5% less, about $4,975. Compass, which runs a private-listing program, reported its pre-marketed homes sold for 2.9% to 4.6% more. Both have a stake in the outcome, so weigh privacy against the value of full competition.",
    },
    {
      question: "How can I find off-market luxury homes in Metro Detroit?",
      answer:
        "Work with an active local Realcomp MLS member who watches your target neighborhoods, since delayed-marketing listings are visible to MLS participants before the public. Give a specific brief and proof of funds, and ask for recent comparable sales before you offer. Call Real Estate Market Center to start a private search.",
    },
    {
      question: "Does a seller still have to give a disclosure in a private sale?",
      answer:
        "Yes. Michigan's Seller Disclosure Act requires the disclosure statement before the buyer signs a binding purchase agreement for one to four residential units, with no exception for private sales. If it is delivered late, the buyer can cancel within 72 hours of in-person delivery or 120 hours if mailed.",
    },
    {
      question: "Should I sell my luxury home off-market?",
      answer:
        "It depends on your goals. Private sales offer discretion and a way to test price, but fewer buyers compete, which can lower the result. Many luxury sellers use a short delayed-marketing period, then launch publicly. A free broker valuation helps you decide with real numbers.",
    },
  ],
  related: [
    { href: "/luxury-homes-in-bloomfield-hills", label: "Luxury homes in Bloomfield Hills" },
    { href: "/luxury-homes-in-birmingham", label: "Luxury homes in Birmingham" },
    { href: "/gated-communities-oakland-county", label: "Gated communities in Oakland County" },
    { href: "/most-exclusive-neighborhoods-oakland-county", label: "Most exclusive neighborhoods in Oakland County" },
    { href: "/michigan-seller-disclosure-requirements", label: "Michigan seller disclosure requirements" },
    { href: "/sell-your-home-metro-detroit", label: "Sell your home for more" },
  ],
  ctaHeading: "Want a private search or a discreet sale?",
  ctaBody: (
    <>
      Tell us what you&rsquo;re looking for, or what you&rsquo;re thinking of selling. We&rsquo;ll explain every listing
      option, show you the numbers, and keep it confidential. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Start a confidential conversation" },
  metaTitle: "Off-Market Luxury Homes in Metro Detroit (2026): How Private Sales Work",
  metaDescription:
    "How off-market and pocket listings work in Metro Detroit in 2026: Realcomp's office-exclusive and delayed-marketing rules, the Clear Cooperation Policy, what research says about price (Zillow: -1.5%), and Michigan disclosure law.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
