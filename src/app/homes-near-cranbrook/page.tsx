import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;

const data: GuidePageData = {
  slug: "homes-near-cranbrook",
  crumbLabel: "Homes Near Cranbrook",
  eyebrow: "Luxury neighborhood guide · Bloomfield Hills, MI · 2026",
  h1: (
    <>
      Homes near <span style={{ color: "var(--s-gold)" }}>Cranbrook</span> in Bloomfield Hills
    </>
  ),
  h1Text: "Homes Near Cranbrook in Bloomfield Hills (2026): Neighborhoods, Prices & What to Know",
  sub: (
    <>
      Cranbrook is the 319-acre campus that gives Bloomfield Hills much of its identity: a National Historic Landmark
      with a top private school, an art academy, a science institute, and famous gardens. Here is what living nearby
      costs, which school districts apply, and what buyers should check.
    </>
  ),
  bullets: [
    "319-acre National Historic Landmark campus",
    "City of Bloomfield Hills median value ~$1.08M (Q1 2026)",
    "Cranbrook Upper School: $45,800 day / $63,000 boarding",
  ],
  publishedISO: "2026-11-29",
  publishedLabel: "November 29, 2026",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            Homes near Cranbrook sit in the City of Bloomfield Hills and the surrounding parts of Bloomfield Township, in
            some of Metro Detroit&rsquo;s most established estate neighborhoods. NeighborhoodScout puts the median home value inside the
            City of Bloomfield Hills at about <strong>$1,077,468</strong>{" "}(Q1 2026, up 5.3% in a year). Across the wider
            Bloomfield Hills mailing-address area, which includes much of Bloomfield Township, Movoto showed a{" "}
            <strong>median list price of $799,900</strong>{" "}in November 2026, up 7.0% from a year earlier, at about{" "}
            <strong>$233 per square foot</strong>{" "}and <strong>48 days</strong>{" "}on market.
          </p>
          <p>
            Most of the city is served by <strong>Bloomfield Hills Schools</strong>, but a southern portion is in{" "}
            <strong>Birmingham Public Schools</strong>, so the district depends on the exact address. Families who choose
            Cranbrook&rsquo;s private schools instead should plan for 2026&ndash;27 Upper School tuition of{" "}
            <strong>$45,800</strong>{" "}for day students.
          </p>
        </>
      ),
    },
    {
      heading: "What Cranbrook is",
      body: (
        <>
          <p>
            Cranbrook Educational Community, at 39221 Woodward Avenue, began as a 174-acre farm that newspaper publisher
            George Gough Booth and Ellen Scripps Booth bought in 1904. They named it after Cranbrook, England, the
            birthplace of George Booth&rsquo;s father. Today it is a <strong>319-acre campus</strong>{" "}designated a{" "}
            <strong>National Historic Landmark</strong>{" "}on June 29, 1989, with much of it designed by Finnish architect
            Eliel Saarinen. Albert Kahn designed Cranbrook House.
          </p>
          <ul style={list}>
            <li><strong>Cranbrook Schools:</strong>{" "}a private day and boarding school from lower school through grade 12.</li>
            <li><strong>Cranbrook Academy of Art</strong>{" "}and the <strong>Cranbrook Art Museum</strong>.</li>
            <li><strong>Cranbrook Institute of Science:</strong>{" "}natural history exhibits and the Acheson Planetarium.</li>
            <li><strong>Cranbrook House &amp; Gardens:</strong>{" "}the Booths&rsquo; manor house and its gardens.</li>
          </ul>
          <p style={note}>Source: Cranbrook Educational Community history via Wikipedia.</p>
        </>
      ),
    },
    {
      heading: "Living next to Cranbrook: what you get",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Gardens on your doorstep.</strong>{" "}Cranbrook&rsquo;s gardens are open daily, 7am to 7pm from mid-March
              through September and 8am to 5pm in fall and winter, weather permitting. Self-guided visits are
              give-as-you-wish; guided garden tours are $15.
            </li>
            <li>
              <strong>A science museum and planetarium.</strong>{" "}The Institute of Science is open Wednesday through
              Saturday 10am to 5pm and Sunday noon to 4pm, with late hours until 10pm on the first and third Fridays.
            </li>
            <li>
              <strong>Architecture tours.</strong>{" "}Saarinen House tours are $20 for adults and $10 for students, and
              Cranbrook House offers guided tours, typically in the warmer months.
            </li>
            <li>
              <strong>Landmarks nearby.</strong>{" "}Kirk in the Hills, a church modeled on Scotland&rsquo;s Melrose Abbey on
              40 acres beside Island Lake in Bloomfield Township, has a 77-bell carillon.
            </li>
          </ul>
          <p style={note}>
            Hours and prices from Cranbrook House &amp; Gardens, the Cranbrook Institute of Science, and the Cranbrook
            Center for Collections and Research (2026). Check before visiting, as schedules change.
          </p>
        </>
      ),
    },
    {
      heading: "Neighborhoods around the campus",
      body: (
        <>
          <p>
            The streets around Cranbrook mix mid-century estates, older custom homes, and a few gated enclaves on large,
            wooded lots. Listing descriptions commonly place these near the campus:
          </p>
          <ul style={list}>
            <li>
              <strong>Rudgate:</strong>{" "}described in listings as across from Cranbrook, and one of Oakland County&rsquo;s
              gated communities (see our{" "}
              <a href="/gated-communities-oakland-county" style={link}>verified gated communities list</a>).
            </li>
            <li>
              <strong>Lone Pine Road corridor:</strong>{" "}estate homes north of Quarton Road and west of Woodward, including
              the gated Hills of Lone Pine.
            </li>
            <li>
              <strong>Bloomfield Village</strong>{" "}and the older neighborhoods to the south, closer to downtown Birmingham,
              where some homes fall in Birmingham Public Schools.
            </li>
          </ul>
          <p style={note}>
            Neighborhood descriptions come from listing data, not an official boundary map. Confirm location, district,
            and HOA details for any specific home.
          </p>
        </>
      ),
    },
    {
      heading: "Schools: public district or Cranbrook",
      body: (
        <>
          <p>
            Public students near Cranbrook attend <strong>Bloomfield Hills Schools</strong>, ranked #7 in Michigan by Niche
            for 2026, or <strong>Birmingham Public Schools</strong>{" "}(#9) depending on the address. See our guide to{" "}
            <a href="/homes-in-the-bloomfield-hills-school-district" style={link}>homes in the Bloomfield Hills School District</a>.
          </p>
          <p>Cranbrook Schools&rsquo; published 2026&ndash;27 tuition:</p>
          <ul style={list}>
            <li><strong>Upper School (grades 9&ndash;12):</strong>{" "}$45,800 day, $63,000 boarding</li>
            <li><strong>Middle School (grades 6&ndash;8):</strong>{" "}$38,600</li>
            <li><strong>Lower School (grades 1&ndash;5):</strong>{" "}$35,300</li>
          </ul>
          <p style={note}>Source: Cranbrook Schools tuition page, 2026&ndash;27 school year. Financial aid is available.</p>
        </>
      ),
    },
    {
      heading: "What to check before buying near Cranbrook",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>City or township?</strong>{" "}Many homes with a Bloomfield Hills mailing address are actually in
              Bloomfield Township, which affects taxes and services. Our{" "}
              <a href="/luxury-homes-in-bloomfield-hills" style={link}>Bloomfield Hills luxury guide</a>{" "}explains the
              difference.
            </li>
            <li>
              <strong>Real property taxes.</strong>{" "}The City of Bloomfield Hills&rsquo; 2025 total was 35.9981 mills for a
              primary residence. Michigan resets taxable value the year after a sale, so use our{" "}
              <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
            </li>
            <li>
              <strong>Older estates need specialists.</strong>{" "}Inspect roofs, boilers, septic or sewer, and mature trees
              on wooded lots.
            </li>
            <li>
              <strong>Quiet sales.</strong>{" "}Many estates here trade privately. Ask how to see homes that aren&rsquo;t on
              the public sites.
            </li>
          </ul>
          <p>
            Real Estate Market Center has helped buyers and sellers across Oakland County since 2003, with more than $100
            million closed and a 5.0-star rating across 110+ Google reviews.{" "}
            <a href="/homes?location=Bloomfield%20Hills" style={link}>Browse Bloomfield Hills homes for sale</a>{" "}or{" "}
            <a href="/what-is-my-home-worth-bloomfield-hills" style={link}>see what your Bloomfield Hills home is worth</a>.
          </p>
          <p style={{ fontSize: 12, color: "var(--s-muted)" }}>
            Sources: NeighborhoodScout (Q1 2026); Movoto Bloomfield Hills market data (November 2026); Cranbrook Schools, House &amp; Gardens, and
            Institute of Science websites (2026); Wikipedia (Cranbrook Educational Community, Bloomfield Hills, Kirk in
            the Hills); Niche 2026; City of Bloomfield Hills 2025 millage rates. Figures are approximate.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Homes near Cranbrook: common questions",
  faqs: [
    {
      question: "How much do homes near Cranbrook cost?",
      answer:
        "NeighborhoodScout puts the median home value in the City of Bloomfield Hills, home to Cranbrook, at about $1,077,468 (Q1 2026). Across the wider Bloomfield Hills mailing-address area, Movoto showed a median list price of $799,900 in November 2026 at about $233 per square foot. Estate homes on the larger wooded lots near the campus generally run above both figures.",
    },
    {
      question: "What school district serves homes near Cranbrook?",
      answer:
        "Most of the City of Bloomfield Hills is in Bloomfield Hills Schools (Niche 2026: #7 in Michigan), but a southern portion is in Birmingham Public Schools (#9). Confirm the district for the specific address before you buy.",
    },
    {
      question: "How much is Cranbrook tuition?",
      answer:
        "For the 2026–27 school year, Cranbrook Schools lists Upper School tuition of $45,800 for day students and $63,000 for boarding students, Middle School at $38,600, and Lower School at $35,300. Financial aid is available.",
    },
    {
      question: "What is Cranbrook in Bloomfield Hills?",
      answer:
        "Cranbrook Educational Community is a 319-acre campus at 39221 Woodward Avenue in Bloomfield Hills, founded by George Gough Booth and Ellen Scripps Booth on land bought in 1904. It includes Cranbrook Schools, the Academy of Art, the Art Museum, the Institute of Science, and Cranbrook House & Gardens, and was named a National Historic Landmark in 1989.",
    },
    {
      question: "Can you visit Cranbrook's gardens?",
      answer:
        "Yes. The gardens are open daily, 7am to 7pm from mid-March through September and 8am to 5pm in fall and winter, weather permitting. Self-guided visits are give-as-you-wish, and guided garden tours cost $15.",
    },
    {
      question: "Is a Bloomfield Hills address always in the City of Bloomfield Hills?",
      answer:
        "No. Many homes with a Bloomfield Hills mailing address are in Bloomfield Township, which has different property taxes and services. Check the parcel's municipality before comparing prices or taxes.",
    },
  ],
  related: [
    { href: "/luxury-homes-in-bloomfield-hills", label: "Luxury homes in Bloomfield Hills" },
    { href: "/living-in-bloomfield-hills", label: "Living in Bloomfield Hills" },
    { href: "/homes-in-the-bloomfield-hills-school-district", label: "Bloomfield Hills School District homes" },
    { href: "/gated-communities-oakland-county", label: "Gated communities in Oakland County" },
    { href: "/turtle-lake-bloomfield-hills", label: "Turtle Lake, Bloomfield Hills" },
  ],
  ctaHeading: "Looking for a home near Cranbrook?",
  ctaBody: (
    <>
      Tell us the streets and school district you want. We&rsquo;ll watch for homes near the campus, including quiet
      sales, and pull the real tax number and recent comparable sales for anything you love. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to a Bloomfield Hills expert" },
  metaTitle: "Homes Near Cranbrook, Bloomfield Hills (2026): Prices, Schools & Neighborhoods",
  metaDescription:
    "Living near Cranbrook in Bloomfield Hills: ~$1.08M city median value, $799,900 area median list (Nov 2026), Bloomfield Hills vs Birmingham school districts, Cranbrook 2026-27 tuition ($45,800 day), nearby estate neighborhoods, and what to check.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
