import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;

const data: GuidePageData = {
  slug: "golf-course-homes-oakland-county",
  crumbLabel: "Golf Course Homes in Oakland County",
  eyebrow: "Luxury lifestyle guide · Oakland County, MI · 2026",
  h1: (
    <>
      Golf course homes in <span style={{ color: "var(--s-gold)" }}>Oakland County</span>
    </>
  ),
  h1Text: "Golf Course Homes in Oakland County, MI (2026): Communities, Clubs & What Fairway Frontage Is Worth",
  sub: (
    <>
      Oakland County is home to one of America&rsquo;s most storied championship courses and a ring of historic private
      clubs, plus residential communities built right around the fairways. Here are the communities, the clubs, and what
      the research says about the value of a golf-course lot.
    </>
  ),
  bullets: [
    "Oakland Hills: U.S. Opens in 2034 and 2051",
    "Golf communities: Wabeek, Twin Lakes, Northville Hills",
    "Michigan: 868 courses, 3rd most in the U.S.",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  video: {
    youtubeId: "IAWqJjMnEMw",
    title: "Golf Course Homes in Oakland County, MI (2026): Live on a Championship Course",
    description:
      "Golf course homes in Oakland County, Michigan: Oakland Hills Country Club, championship-course communities, and what buyers should know before buying on a fairway.",
    uploadDate: "2026-11-30",
    durationISO: "PT33S",
  },
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            The best-known places to own a home on a golf course in and around Oakland County are{" "}
            <strong>Wabeek</strong>{" "}in Bloomfield Township (a Jack Nicklaus design), <strong>Twin Lakes</strong>{" "}in
            Oakland Township (27 holes inside a roughly 1,000-acre community), and{" "}
            <strong>Northville Hills Golf Club</strong>{" "}in Northville Township (an Arnold Palmer Signature course inside a
            Toll Brothers neighborhood). Many more buyers simply live near one of the county&rsquo;s historic private
            clubs, led by <strong>Oakland Hills Country Club</strong>, which will host the U.S. Open in 2034 and 2051.
          </p>
        </>
      ),
    },
    {
      heading: "Communities built around the course",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Wabeek (Bloomfield Township):</strong>{" "}an 18-hole private course on about 150 acres, opened in 1972
              and designed by Jack Nicklaus with Pete Dye. Luxury homes and condos along streets such as Golf Ridge Drive
              and Wingate Road overlook the course, with a Bloomfield Hills mailing address.
            </li>
            <li>
              <strong>Twin Lakes Golf &amp; Swim Club (Oakland Township):</strong>{" "}a semi-private, 27-hole course that
              opened in 1996, designed by Jerry Matthews and Roy Hearn, with homes lining many fairways across a
              roughly 1,000-acre development.
            </li>
            <li>
              <strong>Northville Hills Golf Club (Northville Township):</strong>{" "}an 18-hole Arnold Palmer Signature daily-fee
              course at the heart of a Toll Brothers community off Six Mile Road, just over the Oakland County line. See
              our <a href="/luxury-homes-in-northville" style={link}>Northville luxury guide</a>.
            </li>
          </ul>
          <p style={note}>
            Sources: Nicklaus Design; Golf Digest; Michigan.org; Toll Brothers lifestyle guide. Confirm HOA and club
            membership terms for any specific home, since living on a course doesn&rsquo;t include membership.
          </p>
        </>
      ),
    },
    {
      heading: "Oakland Hills Country Club",
      body: (
        <>
          <p>
            Founded in 1916 in Bloomfield Township, Oakland Hills has two Donald Ross courses, the South (1918) and the
            North (1923). The South Course has hosted <strong>six U.S. Opens</strong>{" "}(1924, 1937, 1951, 1961, 1985, and
            1996), <strong>three PGA Championships</strong>{" "}(1972, 1979, and 2008), and the <strong>2004 Ryder Cup</strong>.
          </p>
          <p>
            Gil Hanse restored the South Course between 2019 and 2021, and in 2022 the USGA named Oakland Hills a host
            for the <strong>2034 and 2051 U.S. Opens</strong>{" "}and the <strong>2031 and 2042 U.S. Women&rsquo;s Opens</strong>,
            among other championships. The historic clubhouse was damaged by fire in February 2022. For buyers, the club
            anchors some of the most established estate neighborhoods in the Bloomfields.
          </p>
          <p style={note}>Sources: Wikipedia (Oakland Hills Country Club); ESPN and ClickOnDetroit coverage of the March 22, 2022 USGA announcement.</p>
        </>
      ),
    },
    {
      heading: "The historic private clubs",
      body: (
        <>
          <ul style={list}>
            <li><strong>Pine Lake Country Club (Orchard Lake):</strong>{" "}founded in 1902, with a course laid out by Willie Park Jr.; the club completed a $22 million renovation in 2024. See <a href="/luxury-homes-pine-lake" style={link}>Pine Lake luxury homes</a>.</li>
            <li><strong>Bloomfield Hills Country Club:</strong>{" "}founded in 1909, with a Harry Colt redesign that opened in 1915.</li>
            <li><strong>Orchard Lake Country Club:</strong>{" "}incorporated in 1926, a Colt &amp; Alison design. See <a href="/luxury-homes-in-orchard-lake" style={link}>Orchard Lake luxury homes</a>.</li>
            <li><strong>Franklin Hills Country Club (Franklin):</strong>{" "}a Donald Ross course from the 1920s with a clubhouse by Albert Kahn. See <a href="/luxury-homes-franklin-bingham-farms" style={link}>Franklin luxury homes</a>.</li>
            <li><strong>Indianwood Golf &amp; Country Club (Orion Township):</strong>{" "}founded in 1925, host of the 1989 and 1994 U.S. Women&rsquo;s Opens and the 2012 U.S. Senior Open.</li>
            <li><strong>Edgewood Country Club (Commerce Township):</strong>{" "}opened in 1928, remodeled by Arthur Hills in 1989.</li>
          </ul>
          <p style={note}>
            Sources: City of Bloomfield Hills; club histories; Golf Digest; GolfPass; Wikipedia. Club founding details
            from secondary sources are approximate.
          </p>
        </>
      ),
    },
    {
      heading: "What is a golf-course lot worth?",
      body: (
        <>
          <p>
            We found no Michigan-specific study, but national research consistently finds a premium, and it varies a lot
            by course:
          </p>
          <ul style={list}>
            <li>
              A 1995 study of 717 San Diego sales (Journal of Real Estate Finance and Economics) found a golf-course
              location added about <strong>7.6%</strong>{" "}to sale price.
            </li>
            <li>
              A 2009 Omaha study of 20 courses (Journal of Real Estate Research) found frontage premiums ranging from about{" "}
              <strong>5% to 28%</strong>{" "}depending on the type of course, with private non-equity clubs at the top.
            </li>
          </ul>
          <p>
            In practice, the view, privacy from the fairway, exposure to stray balls, and the course&rsquo;s condition and
            reputation all move the number. Pricing a specific home needs recent sales on that course.{" "}
            <a href="/home-value" style={link}>Get a free broker valuation</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Why Michigan works for golfers",
      body: (
        <>
          <p>
            Michigan has <strong>868 golf courses</strong>, the third most in the U.S. after Florida and California,
            according to the National Golf Foundation, and 86% of them are open to the public. Golf contributes about $3
            billion a year to the state&rsquo;s economy. For Oakland County buyers, that means dozens of public options on
            top of the private clubs.
          </p>
        </>
      ),
    },
    {
      heading: "What to check before buying on a course",
      body: (
        <>
          <ul style={list}>
            <li><strong>Membership is separate.</strong>{" "}A home on a private course rarely includes membership; ask about initiation, dues, and wait lists.</li>
            <li><strong>Lot position matters.</strong>{" "}Homes on the right side of a fairway for right-handed golfers see more errant shots. Look for netting, trees, and setbacks.</li>
            <li><strong>HOA rules and fees.</strong>{" "}Golf communities often have design rules, fence limits, and shared maintenance costs.</li>
            <li><strong>Course stability.</strong>{" "}Ask about the club&rsquo;s finances and any redevelopment plans; course closures can change a neighborhood.</li>
            <li><strong>Real taxes.</strong>{" "}Michigan resets taxable value after a sale. Use our <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>.</li>
          </ul>
          <p>
            Real Estate Market Center has helped Oakland County buyers and sellers since 2003, with more than $100 million
            closed and a 5.0-star rating across 110+ Google reviews. Browse the{" "}
            <a href="/most-exclusive-neighborhoods-oakland-county" style={link}>most exclusive neighborhoods in Oakland County</a>{" "}
            or{" "}
            <a href="/homes?location=Bloomfield%20Hills" style={link}>Bloomfield-area homes for sale</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: Wikipedia; USGA announcement via ESPN and ClickOnDetroit (2022); Nicklaus Design; Golf Digest;
            Michigan.org; Toll Brothers; club websites; National Golf Foundation (2026); Do &amp; Grudnitski (1995); Shultz
            &amp; Schmitz (2009). Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Golf course homes in Oakland County: common questions",
  faqs: [
    {
      question: "Where can I buy a home on a golf course in Oakland County?",
      answer:
        "The best-known golf-course home communities are Wabeek in Bloomfield Township (a Jack Nicklaus design), Twin Lakes in Oakland Township (27 holes in a roughly 1,000-acre development), and Northville Hills Golf Club in neighboring Northville Township (an Arnold Palmer Signature course in a Toll Brothers community). Many estate neighborhoods also sit near historic private clubs like Oakland Hills and Bloomfield Hills Country Club.",
    },
    {
      question: "When is the U.S. Open at Oakland Hills?",
      answer:
        "The USGA has awarded Oakland Hills Country Club the U.S. Open in 2034 and 2051 and the U.S. Women's Open in 2031 and 2042. The club has already hosted six U.S. Opens (1924, 1937, 1951, 1961, 1985, and 1996), three PGA Championships, and the 2004 Ryder Cup.",
    },
    {
      question: "Do golf course homes cost more?",
      answer:
        "Usually. National studies have found premiums from about 7.6% (San Diego, 1995) to between 5% and 28% depending on course type (Omaha, 2009). No Michigan-specific study was found, and the premium depends on the view, privacy, and the course's reputation, so recent sales on the same course are the best guide.",
    },
    {
      question: "Does buying a home on a golf course include a club membership?",
      answer:
        "Rarely. On private courses, membership is separate and may require an initiation fee, dues, and a wait list. Ask the club directly before you buy.",
    },
    {
      question: "How many golf courses are in Michigan?",
      answer:
        "Michigan has 868 golf courses, the third most in the U.S. after Florida and California, according to the National Golf Foundation (2026). About 86% are open to the public.",
    },
  ],
  related: [
    { href: "/most-exclusive-neighborhoods-oakland-county", label: "Most exclusive neighborhoods in Oakland County" },
    { href: "/luxury-homes-in-bloomfield-hills", label: "Luxury homes in Bloomfield Hills" },
    { href: "/luxury-homes-in-northville", label: "Luxury homes in Northville" },
    { href: "/luxury-homes-pine-lake", label: "Pine Lake luxury homes" },
    { href: "/oakland-county-lakefront-homes", label: "Oakland County lakefront homes" },
    { href: "/gated-communities-oakland-county", label: "Gated communities in Oakland County" },
  ],
  ctaHeading: "Want a home on the course?",
  ctaBody: (
    <>
      Tell us your club, community, or the view you want. We&rsquo;ll track golf-course listings, pull the recent sales on
      that course, and flag membership and HOA details before you offer. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to a luxury specialist" },
  metaTitle: "Golf Course Homes in Oakland County, MI (2026): Communities & Clubs",
  metaDescription:
    "Golf course homes in Oakland County, MI: Wabeek, Twin Lakes, Northville Hills, Oakland Hills (U.S. Opens 2034 & 2051), the historic private clubs, and what research says a fairway lot is worth.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
