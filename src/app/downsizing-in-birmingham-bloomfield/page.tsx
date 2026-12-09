import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;

const data: GuidePageData = {
  slug: "downsizing-in-birmingham-bloomfield",
  crumbLabel: "Downsizing in Birmingham & Bloomfield",
  eyebrow: "Downsizer's guide · Birmingham & Bloomfield, MI · 2026",
  h1: (
    <>
      Downsizing in <span style={{ color: "var(--s-gold)" }}>Birmingham &amp; Bloomfield</span>
    </>
  ),
  h1Text: "Downsizing in Birmingham & Bloomfield, MI (2026): Where to Move, Taxes & How to Sell",
  sub: (
    <>
      You&rsquo;ve owned the family home for years and want less house without leaving the area. Here is where
      downsizers move, what condos and smaller homes cost, the tax rules that surprise people, and how to sell the big
      house well.
    </>
  ),
  bullets: [
    "Up to $500K of gain tax-free for married sellers (IRS)",
    "The tax trap: Michigan uncapping on the new home",
    "Condo prices in Birmingham & Bloomfield, Nov 2026",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Most Birmingham and Bloomfield downsizers move to a <strong>downtown Birmingham condo</strong>, a{" "}
            <strong>first-floor-primary home or townhome</strong>{" "}in the Bloomfields, or an{" "}
            <strong>active-adult community</strong>{" "}a short drive north. If you&rsquo;re married and have lived in the
            home at least two of the last five years, up to <strong>$500,000 of profit</strong>{" "}on the sale is free of
            federal tax ($250,000 if single).
          </p>
          <p>
            The surprise is property tax. Your current bill reflects years of Michigan&rsquo;s cap on taxable value. The
            new home starts over at full value, so <strong>a smaller home can come with a bigger tax bill</strong>. Run
            the numbers before you choose.
          </p>
        </>
      ),
    },
    {
      heading: "You're not alone: who's downsizing",
      body: (
        <>
          <p>NAR&rsquo;s 2025 Profile of Home Buyers and Sellers (July 2024 to June 2025) shows why so many local homes are changing hands:</p>
          <ul style={list}>
            <li>The median seller was <strong>64</strong>, the oldest on record, and had owned the home a median <strong>11 years</strong>.</li>
            <li>The median repeat buyer was <strong>62</strong>.</li>
            <li>
              Among buyers over 60, the top reasons to move were being closer to family (26%), retirement (13%), and
              downsizing (11%). Surprisingly, sellers over 60 cut their home size by only about 100 square feet on
              average, so &ldquo;downsizing&rdquo; is often about layout and upkeep, not square footage.
            </li>
          </ul>
          <p style={note}>Source: National Association of REALTORS, 2025 Profile and January 2026 analysis of buyers over 60.</p>
        </>
      ),
    },
    {
      heading: "Where downsizers move, and what it costs",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Downtown Birmingham condos:</strong>{" "}about 57 condos and townhomes listed in November 2026 with a
              median list price of $899,000 and $365 per square foot. Walkable, maintenance-free, and you stay in the
              community. See our full{" "}
              <a href="/birmingham-condos" style={link}>Birmingham condo guide</a>.
            </li>
            <li>
              <strong>Bloomfield Hills condos and townhomes:</strong>{" "}about 51 listed, from roughly $130,000 to $1.18
              million, with a median list price of $775,000 and $232 per square foot.
            </li>
            <li>
              <strong>Bloomfield Township condos:</strong>{" "}a small pool of about 18 listings with a median list price
              near $974,000 and $222 per square foot.
            </li>
            <li>
              <strong>Active-adult (55+) communities nearby:</strong>{" "}including Heritage in the Hills (gated, about 281
              homes, resale only), the Reserves of Auburn Hills, and Villa Montclair in Auburn Hills, and Del Webb&rsquo;s
              Kensington Ridge in Milford (about 611 homes, new construction). Listed price ranges run from the $300,000s
              to the $700,000s.
            </li>
          </ul>
          <p style={note}>
            Sources: Movoto condo and townhome data (November 2026); 55places.com Detroit-area listings. Small samples
            move quickly; ask for current inventory.
          </p>
        </>
      ),
    },
    {
      heading: "The tax rules every downsizer should know",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Federal capital gains exclusion:</strong>{" "}exclude up to $250,000 of gain ($500,000 on a joint
              return) if you owned and lived in the home at least 24 months in the five years before the sale. The two
              periods don&rsquo;t have to overlap (IRS Topic 701 and Publication 523). Long-time owners in Birmingham
              and Bloomfield can exceed the limit, so talk to a tax advisor.
            </li>
            <li>
              <strong>Uncapping on the new home:</strong>{" "}under Michigan&rsquo;s Proposal A, a home&rsquo;s taxable
              value is capped while you own it, then resets to its State Equalized Value (half of market value) the
              year after it changes hands. If you&rsquo;ve owned your current home for decades, its taxable value may be
              far below that, so a less expensive new home can still carry higher taxes. Our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>{" "}shows the real
              bill.
            </li>
            <li>
              <strong>Principal Residence Exemption:</strong>{" "}file Form 2368 on the new home and rescind it on the old
              one with Form 2602, or with Form 4640 (conditional rescission) if the old home is for sale and you qualify.
            </li>
            <li>
              <strong>Transfer-tax refund:</strong>{" "}Michigan exempts some principal-residence sales from the state
              transfer tax when the home&rsquo;s SEV hasn&rsquo;t risen since you bought it and it sells for no more than
              its true cash value (claimed on Form 2796). Most long-time owners in appreciating areas won&rsquo;t
              qualify, but it&rsquo;s worth checking.
            </li>
            <li>
              <strong>Homestead Property Tax Credit:</strong>{" "}for tax year 2025, the credit is available to households
              with resources up to $71,500 and homes with a taxable value under $165,400, with a maximum credit of $1,900.
            </li>
          </ul>
          <p style={note}>
            Sources: IRS Topic 701 (reviewed November 2026); Michigan Department of Treasury guidance on transfers of
            ownership, PRE forms, transfer-tax refunds, and the 2025 Homestead Property Tax Credit. Not tax advice.
          </p>
        </>
      ),
    },
    {
      heading: "Selling the family home well",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Price from local sales, not memories.</strong>{" "}Long-held homes often need updates that buyers
              price in. Start with a{" "}
              <a href="/home-value" style={link}>free broker valuation</a>{" "}built on recent comparable sales.
            </li>
            <li>
              <strong>Know your net.</strong>{" "}Our{" "}
              <a href="/home-sale-proceeds-calculator" style={link}>home sale proceeds calculator</a>{" "}shows what you keep
              after commission, the 0.86% Michigan transfer tax, title, and payoff.
            </li>
            <li>
              <strong>Sequence the move.</strong>{" "}Decide whether to buy first, sell first, or use a rent-back. A short
              rent-back after closing can give you time to move without carrying two homes.
            </li>
            <li>
              <strong>Prefer privacy?</strong>{" "}Some sellers start with a quiet, limited launch. See how{" "}
              <a href="/off-market-luxury-homes-metro-detroit" style={link}>off-market sales</a>{" "}work and what they cost.
            </li>
          </ul>
          <p>
            Real Estate Market Center is a family-run Oakland County brokerage that has helped local families buy and
            sell since 2003, with more than $100 million closed and a 5.0-star rating across 115+ Google reviews. We can
            handle both sides of the move.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: IRS; Michigan Department of Treasury; National Association of REALTORS (2025 Profile, January 2026);
            Movoto (November 2026); 55places.com. Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Downsizing in Birmingham & Bloomfield: common questions",
  faqs: [
    {
      question: "Do I pay capital gains tax when I sell my home to downsize?",
      answer:
        "Often not, up to a limit. The IRS lets you exclude up to $250,000 of gain, or $500,000 on a joint return, if you owned and lived in the home at least 24 months during the five years before the sale. Gains above the limit are taxable, which can happen with long-held homes in Birmingham and Bloomfield, so check with a tax advisor.",
    },
    {
      question: "Will my property taxes go down if I buy a smaller home in Michigan?",
      answer:
        "Not necessarily. Michigan caps a home's taxable value while you own it, then resets it to half of market value the year after a sale. A long-time owner's taxable value is often far below that, so a less expensive new home can carry a higher tax bill. Estimate the new home's taxes before you buy.",
    },
    {
      question: "Where do people downsize near Birmingham and Bloomfield?",
      answer:
        "Popular choices are downtown Birmingham condos (median list price about $899,000 in November 2026), Bloomfield Hills condos and townhomes (median about $775,000), first-floor-primary homes in the Bloomfields, and 55+ communities such as Heritage in the Hills in Auburn Hills and Del Webb's Kensington Ridge in Milford.",
    },
    {
      question: "Should I buy or sell first when downsizing?",
      answer:
        "It depends on your finances and the market. Selling first gives you a firm budget; buying first avoids a double move. Many downsizers sell with a short rent-back so they can move once. A local agent can line up both transactions.",
    },
    {
      question: "What forms do I file for the Principal Residence Exemption when I move?",
      answer:
        "File Form 2368 with the assessor for your new home, and rescind the exemption on your old home with Form 2602. If the old home is for sale and you qualify, you may use Form 4640, a conditional rescission.",
    },
  ],
  related: [
    { href: "/birmingham-condos", label: "Birmingham condos" },
    { href: "/sell-your-home-metro-detroit", label: "Sell your home for more" },
    { href: "/home-sale-proceeds-calculator", label: "Home sale proceeds calculator" },
    { href: "/michigan-property-tax-uncapping-calculator", label: "Property tax uncapping calculator" },
    { href: "/rochester-hills-condos", label: "Rochester Hills condos" },
    { href: "/michigan-property-taxes-explained", label: "Michigan property taxes explained" },
  ],
  ctaHeading: "Planning your next move?",
  ctaBody: (
    <>
      We&rsquo;ll value your current home, run the tax numbers on the next one, and line up the timing so you move
      once. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Start with a free valuation" },
  metaTitle: "Downsizing in Birmingham & Bloomfield, MI (2026): Where to Move & Taxes",
  metaDescription:
    "A downsizer's guide to Birmingham and Bloomfield, MI: condo prices (Nov 2026), 55+ communities nearby, the $250K/$500K IRS exclusion, Michigan's uncapping trap on the new home, PRE forms, and selling the family home.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
