import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const tableWrap = { overflowX: "auto", border: "1px solid var(--line)", borderRadius: 8, background: "#fff" } as const;
const table = { width: "100%", minWidth: 600, borderCollapse: "collapse", fontSize: 14, textAlign: "left" } as const;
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

const lakes = [
  { lake: "Wing Lake", size: "108 acres", depth: "90 ft max", type: "Private, permit required", boating: "Reported electric-only, no wake" },
  { lake: "Upper Straits Lake", size: "323 acres", depth: "98 ft max", type: "Private", boating: "All-sports" },
  { lake: "Cass Lake", size: "about 1,280 acres", depth: "about 123 ft max", type: "Public", boating: "All-sports" },
];

const data: GuidePageData = {
  slug: "wing-lake-homes-bloomfield",
  crumbLabel: "Wing Lake Homes",
  eyebrow: "Lakefront guide · Bloomfield Township, MI · 2026",
  h1: (
    <>
      <span style={{ color: "var(--s-gold)" }}>Wing Lake</span>{" "}Homes for Sale in Bloomfield Township
    </>
  ),
  h1Text: "Wing Lake Homes for Sale, Bloomfield Township MI (2026): The Lake, Prices, Rules & Schools",
  sub: (
    <>
      Wing Lake is a small, private, quiet lake in Bloomfield Township with a deep center, a maintained beach, and a
      history that goes back to 1818. Here is what the lake is like, what homes around it cost, and what buyers should
      check before they write an offer.
    </>
  ),
  bullets: [
    "108 acres, about 2 miles of shoreline, 90 ft deep",
    "Private lake; reported electric motors only, no wake",
    "Bloomfield Township, 48301 mailing area",
  ],
  publishedISO: "2026-12-03",
  publishedLabel: "December 3, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>Wing Lake</strong>{" "}is a <strong>108-acre private lake</strong>{" "}in Bloomfield Township, Oakland
            County, with about <strong>2 miles of shoreline</strong>, an average depth of about 14 feet, and a deepest
            point of about <strong>90 feet</strong>. Lake use requires a permit, and the lake is reported to allow{" "}
            <strong>only electric motors with no wake</strong>, with no jet skis. That makes it one of the quietest
            lakes close to Birmingham and Bloomfield Hills.
          </p>
          <p>
            The tradeoff is simple. Wing Lake is for swimming, paddling, fishing, and calm evenings on the water, not for
            waterskiing or wake boats. If you want a peaceful lake with a Bloomfield address, it belongs on your short
            list. If you want an all-sports lake, look at larger lakes a few miles west.
          </p>
          <p style={note}>
            Source: lakehomes.com Wing Lake profile, reviewed December 2026. Boating rules are as reported there;
            confirm current rules with the lake association before you buy.
          </p>
        </>
      ),
    },
    {
      heading: "The lake at a glance",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Size:</strong>{" "}108 acres, with about 2 miles of shoreline.
            </li>
            <li>
              <strong>Depth:</strong>{" "}about 14 feet on average, with a deepest point of about 90 feet. Water levels are
              reported as full year round, with no dam.
            </li>
            <li>
              <strong>Access:</strong>{" "}private. A permit is required to use the lake, which keeps traffic light.
            </li>
            <li>
              <strong>Boating:</strong>{" "}reported as electric motors only, no wake, no jet skis, and no houseboats.
            </li>
            <li>
              <strong>Beach:</strong>{" "}a well-kept beach maintained by Wing Lake Farms Inc.
            </li>
            <li>
              <strong>Fishing:</strong>{" "}largemouth bass, smallmouth bass, northern pike, and walleye are reported.
            </li>
          </ul>
          <p style={note}>Source: lakehomes.com Wing Lake profile (December 2026). Lake data is reported, not surveyed by us.</p>
        </>
      ),
    },
    {
      heading: "Quiet lake or all-sports lake? The real tradeoff",
      body: (
        <>
          <p>
            Most Oakland County lake buyers start with one question: do I want a <strong>quiet lake</strong>{" "}or an{" "}
            <strong>all-sports lake</strong>? It changes the price, the noise, and who your neighbors are on a summer
            Saturday. Here is how Wing Lake compares with two well-known lakes nearby.
          </p>
          <div style={tableWrap}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Lake</th>
                  <th style={th}>Size</th>
                  <th style={th}>Depth</th>
                  <th style={th}>Access</th>
                  <th style={th}>Boating</th>
                </tr>
              </thead>
              <tbody>
                {lakes.map((l) => (
                  <tr key={l.lake}>
                    <td style={{ ...td, fontWeight: 600 }}>{l.lake}</td>
                    <td style={td}>{l.size}</td>
                    <td style={td}>{l.depth}</td>
                    <td style={td}>{l.type}</td>
                    <td style={td}>{l.boating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources: lakehomes.com lake profiles for Wing Lake and Upper Straits Lake (December 2026); Cass Lake figures
            from our{" "}
            <a href="/luxury-homes-cass-lake" style={link}>Cass Lake guide</a>. Rules change; confirm with each lake
            association.
          </p>
          <ul style={list}>
            <li>
              <strong>Choose a quiet lake like Wing Lake</strong>{" "}if you value calm water for swimming and kayaking,
              want young kids safe near the shore, or simply want a view without engine noise.
            </li>
            <li>
              <strong>Choose an all-sports lake</strong>{" "}if waterskiing, tubing, or a pontoon cruise is the reason you
              are buying on the water. Expect more summer traffic and more competition for frontage.
            </li>
            <li>
              <strong>Resale cuts both ways.</strong>{" "}Quiet lakes appeal to a narrower but very motivated group of
              buyers. All-sports lakes draw a wider pool. Price your home against its own lake, not lakes in general.
            </li>
          </ul>
          <p>
            For the full map of local lakes, see our{" "}
            <a href="/oakland-county-lakefront-homes" style={link}>Oakland County lakefront homes guide</a>{" "}and the{" "}
            <a href="/luxury-homes-pine-lake" style={link}>Pine Lake guide</a>, another private lake in the Bloomfield
            area.
          </p>
        </>
      ),
    },
    {
      heading: "A little history: Sheriff Wing and the 1859 schoolhouse",
      body: (
        <>
          <p>
            The lake takes its name from <strong>Austin Eli Wing</strong>, a sheriff who explored the area with
            companions in <strong>1818</strong>{" "}and claimed 320 acres on the east shore of the lake. Farming families
            followed, and the community built a school.
          </p>
          <p>
            That school still stands. The <strong>Historic 1859 Wing Lake Schoolhouse</strong>, at 6490 Wing Lake Road
            where it crosses Maple Road, is described as the oldest standing school in the Bloomfield area. It was built
            in the Greek Revival style from fieldstone gathered on local farms. Bloomfield Hills Schools and the community
            began an extensive restoration in 2007, and today the building hosts schoolchildren for a day-in-history
            program. It is preserved through a partnership of Bloomfield Hills Schools, Oakland Schools, Bloomfield
            Township, and the Bloomfield Historical Society.
          </p>
          <p style={note}>Source: Bloomfield Historical Society, &ldquo;Historic Wing Lake School,&rdquo; reviewed December 2026.</p>
        </>
      ),
    },
    {
      heading: "Where the homes are",
      body: (
        <>
          <p>
            Homes on and near the lake sit along <strong>Wing Lake Road</strong>{" "}and the residential streets around the
            shore, including <strong>Worlington Road</strong>{" "}and <strong>Westwood Lane</strong>, which show up in
            lakefront listing records. Wing Lake Shores is one of the established neighborhoods by the lake. Most homes
            carry a Bloomfield Hills or Bloomfield Township mailing address in the 48301 ZIP code.
          </p>
          <p>
            Expect a mix of mid-century homes on generous, wooded lots and newer custom homes that replaced them. On a
            small private lake, frontage is limited, so off-water homes with lake privileges can be an easier way in.
            Before you buy, find out exactly which lake rights come with the parcel: frontage, deeded access, or
            association membership.
          </p>
        </>
      ),
    },
    {
      heading: "What homes cost",
      body: (
        <>
          <p>
            Wing Lake is too small to have its own reliable price index, so start with the wider market and then price
            from recent sales on the lake itself.
          </p>
          <ul style={list}>
            <li>
              <strong>Bloomfield Hills mailing area (live Realcomp data):</strong>{" "}182 homes for sale with an average
              list price of <strong>$1,651,854</strong>{" "}and an average of 70 days on market, as of December 3, 2026.
              This is the postal area, which includes much of Bloomfield Township, not only the City of Bloomfield Hills.
            </li>
            <li>
              <strong>Bloomfield Township:</strong>{" "}a median list price of about <strong>$1,022,497</strong>{" "}across 49
              listings in late November 2026 (Movoto).
            </li>
            <li>
              <strong>On the lake:</strong>{" "}waterfront homes usually price above the township median, while homes with
              lake access but no frontage often price closer to it. Frontage, lot depth, and the view drive the spread.
            </li>
          </ul>
          <p style={note}>
            Sources: Realcomp II Ltd. data compiled by Real Estate Market Center (active listings, asking prices,
            December 3, 2026); Movoto (November 29, 2026). Averages and medians measure different things; both are
            approximate.
          </p>
          <p>
            <a href="/homes?location=Bloomfield%20Hills" style={link}>Browse current Bloomfield-area listings</a>{" "}or get
            a{" "}
            <a href="/home-value" style={link}>free valuation of your Wing Lake home</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Schools and property taxes",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Schools:</strong>{" "}Bloomfield Township is served mainly by <strong>Bloomfield Hills Schools</strong>,
              with parts of the township in Birmingham Public Schools and a small area in Avondale. Homes in Wing Lake
              Shores are marketed as Bloomfield Hills Schools, but district lines follow parcels, not lakes. Confirm the
              district for any specific address.
            </li>
            <li>
              <strong>Millage:</strong>{" "}for 2025, Bloomfield Township primary residences paid about{" "}
              <strong>36.5911 mills</strong>{" "}in the township&rsquo;s Bloomfield Hills Schools area and{" "}
              <strong>37.1874 mills</strong>{" "}in its Birmingham Schools area. A second home or lake house without the
              homestead exemption pays roughly 13 to 14 mills more.
            </li>
            <li>
              <strong>Uncapping:</strong>{" "}the year after you buy, taxable value resets to half of market value. On a
              $1.2 million home at 36.5911 mills, that is roughly $21,950 a year as a primary residence. Run the real
              number in our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>uncapping calculator</a>.
            </li>
          </ul>
          <p style={note}>
            Sources: Bloomfield Township 2025 summer and winter tax-rate tables, as summarized in our{" "}
            <a href="/bloomfield-hills-vs-bloomfield-township" style={link}>Bloomfield Hills vs. Bloomfield Township</a>{" "}
            guide; Bloomfield Township school-district coverage per public district maps.
          </p>
        </>
      ),
    },
    {
      heading: "What to check before you buy on Wing Lake",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Lake rights:</strong>{" "}is it frontage, an easement, or association access? Get it in writing from
              the title work, not the listing remarks.
            </li>
            <li>
              <strong>Permits and rules:</strong>{" "}ask the association for current boating, dock, and permit rules, and
              any dues.
            </li>
            <li>
              <strong>Shoreline work:</strong>{" "}seawalls, docks, and shoreline changes in Michigan can require a state
              permit (EGLE). Ask what has been done and whether it was permitted.
            </li>
            <li>
              <strong>Septic or sewer:</strong>{" "}confirm how the home is served, and inspect accordingly.
            </li>
            <li>
              <strong>Survey and flood map:</strong>{" "}check the lot lines along the water and the FEMA flood map.
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Buying or selling on Wing Lake",
      body: (
        <>
          <p>
            Small private lakes trade slowly, and each sale sets the tone for the next one. Buyers do best by watching
            the lake for months and moving quickly when the right frontage comes up. Sellers do best with pricing built
            on Wing Lake sales, not township averages, and marketing that explains the quiet-lake lifestyle to the
            buyers who want it.
          </p>
          <p>
            Real Estate Market Center is an independent, family-run brokerage in Troy led by broker-owner Sundus Lewis,
            selling Oakland County homes since 2003, with more than $100 million closed and a 5.0-star rating across
            110+ Google reviews. Compare nearby communities in our{" "}
            <a href="/luxury-homes-in-bloomfield-hills" style={link}>Bloomfield Hills luxury homes guide</a>{" "}and{" "}
            <a href="/bloomfield-village" style={link}>Bloomfield Village guide</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: lakehomes.com (Wing Lake and Upper Straits Lake profiles, December 2026); Bloomfield Historical
            Society; Bloomfield Township tax-rate tables (2025); Realcomp II Ltd. (December 3, 2026); Movoto (November
            29, 2026). Figures are approximate; confirm lake rules with the association.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Wing Lake homes: common questions",
  faqs: [
    {
      question: "Where is Wing Lake in Michigan?",
      answer:
        "Wing Lake is in Bloomfield Township, Oakland County, a short drive from Birmingham, Bloomfield Hills, and Franklin. Homes around it generally carry a Bloomfield Hills or Bloomfield Township mailing address in the 48301 ZIP code.",
    },
    {
      question: "Is Wing Lake private?",
      answer:
        "Yes. Wing Lake is a private lake and a permit is required to use it. The beach is maintained by Wing Lake Farms Inc. Ask the association about current permits, rules, and dues before you buy.",
    },
    {
      question: "Can you use motorboats on Wing Lake?",
      answer:
        "Wing Lake is reported to allow only electric motor boats with no wake, and jet skis are not allowed. That makes it a quiet lake for swimming, paddling, and fishing rather than waterskiing. Confirm current rules with the lake association.",
    },
    {
      question: "How big and deep is Wing Lake?",
      answer:
        "Wing Lake covers about 108 acres with roughly 2 miles of shoreline. Its average depth is about 14 feet and its deepest point is about 90 feet, according to lakehomes.com.",
    },
    {
      question: "What school district is Wing Lake in?",
      answer:
        "Bloomfield Township is mainly served by Bloomfield Hills Schools, and the Wing Lake Shores neighborhood is marketed in that district, but parts of the township are in Birmingham Public Schools. District lines follow parcels, so confirm the district for the specific address.",
    },
    {
      question: "How much do homes on Wing Lake cost?",
      answer:
        "Wing Lake is too small for its own price index. For context, Bloomfield Township had a median list price of about $1,022,497 in late November 2026, and waterfront homes usually price above that. Pricing should be based on recent sales on the lake itself.",
    },
  ],
  related: [
    { href: "/oakland-county-lakefront-homes", label: "Oakland County lakefront homes" },
    { href: "/luxury-homes-pine-lake", label: "Pine Lake luxury homes" },
    { href: "/luxury-homes-cass-lake", label: "Cass Lake homes" },
    { href: "/bloomfield-hills-vs-bloomfield-township", label: "Bloomfield Hills vs. Bloomfield Township" },
    { href: "/bloomfield-village", label: "Bloomfield Village" },
    { href: "/luxury-homes-in-bloomfield-hills", label: "Bloomfield Hills luxury homes" },
  ],
  ctaHeading: "Buying or selling on Wing Lake?",
  ctaBody: (
    <>
      We&rsquo;ll price your home from Wing Lake sales, not township averages, or set up a quiet alert so you hear about
      lake homes first. No pressure.
    </>
  ),
  ctaPrimary: { href: "/home-value", label: "Get my Wing Lake home value" },
  metaTitle: "Wing Lake Homes for Sale, Bloomfield Township MI (2026 Guide)",
  metaDescription:
    "Wing Lake in Bloomfield Township: a 108-acre private lake, 90 ft deep, reported electric-only and no wake. Home prices, schools, 2025 millage, the 1859 schoolhouse, and quiet-lake vs all-sports tradeoffs.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
