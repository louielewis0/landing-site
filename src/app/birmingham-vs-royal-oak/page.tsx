import type { Metadata } from "next";
import GuidePage, { guideMetadata, type GuidePageData } from "@/components/site/GuidePage";

const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;
const list = { margin: 0, paddingLeft: 18, display: "grid", gap: 10 } as const;
const note = { fontSize: 13, color: "var(--s-muted)" } as const;
const th = { padding: "10px 12px", borderBottom: "2px solid var(--line)", fontWeight: 700 } as const;
const td = { padding: "10px 12px", borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;
const tableWrap = { overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "#fff" } as const;
const table = { width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 13.5, textAlign: "left" } as const;
const srOnly = { position: "absolute", left: -9999 } as const;

/* Every figure below is sourced in the table notes. Approximate, 2026. */
const rows: [string, string, string][] = [
  ["Typical home value (Zillow ZHVI, Oct 2026)", "~$741,712 (+6.2% in a year)", "~$323,610 (+1.5% in a year)"],
  ["Median home value (NeighborhoodScout, Q2 2026)", "~$954,416", "~$406,671"],
  ["Median list price (Movoto, Dec 8, 2026)", "~$947,500", "~$364,900"],
  ["List price per sq ft (Movoto, Dec 8, 2026)", "~$370", "~$231"],
  ["Median listing size (Movoto, Dec 8, 2026)", "~2,566 sq ft", "~1,593 sq ft"],
  ["For sale now (Realcomp, Dec 8, 2026)", "147 listings, avg. asking ~$1,698,551", "253 listings, avg. asking ~$474,960"],
  ["Population (2020 Census)", "21,813", "58,211"],
  ["Land area", "~4.8 sq mi", "~11.8 sq mi"],
  ["Homes built 2000 or later (NeighborhoodScout, 2024 data)", "19.2%", "10.4%"],
  ["Homes built 1940 to 1969", "45.9%", "56.7%"],
  ["School district (main)", "Birmingham Public Schools", "Royal Oak Schools"],
  ["District rank (Public School Review)", "#18 of 862 in Michigan (top 5%)", "#147 of 862 in Michigan (top 20%)"],
  ["Violent / property crime per 1,000 (NeighborhoodScout, 2024)", "0.59 / 6.35", "1.29 / 8.03"],
  ["Median property tax paid, with mortgage (ACS 2024 via City-Data)", "~$10,627", "~$4,863"],
  ["Average Walk Score (Walk Score)", "60", "57"],
  ["Downtown", "Old Woodward Ave. and Maple Rd., Shain Park", "Main St. and Washington Ave., Farmers Market"],
  ["Distance to Detroit (City-Data)", "~12.3 miles", "~8.5 miles"],
];

const data: GuidePageData = {
  slug: "birmingham-vs-royal-oak",
  crumbLabel: "Birmingham vs. Royal Oak",
  eyebrow: "Comparison guide · Oakland County, MI · 2026",
  h1: (
    <>
      Birmingham vs. <span style={{ color: "var(--s-gold)" }}>Royal Oak</span>, MI: Which Suburb Fits You?
    </>
  ),
  h1Text: "Birmingham vs Royal Oak, MI: Which Suburb Fits You? (2026)",
  sub: (
    <>
      Two walkable Woodward Avenue downtowns, about four miles apart, at very different prices. Here is how Birmingham
      and Royal Oak compare on home values, live listings, housing stock, schools, taxes, safety data, and commute,
      with every number sourced and dated.
    </>
  ),
  bullets: [
    "Typical value: ~$741,712 vs. ~$323,610 (Zillow, Oct 2026)",
    "Price gap: about $418,000",
    "147 vs. 253 homes for sale (Realcomp, Dec 8, 2026)",
  ],
  publishedISO: "2026-12-08",
  publishedLabel: "December 8, 2026",
  video: {
    youtubeId: "hat-FyDyoMc",
    title: "Birmingham vs Royal Oak, MI (2026): Same Road, $418K Apart",
    description:
      "Birmingham vs Royal Oak, Michigan: neighbors on Woodward with typical home values about $418K apart ($742K vs $324K, Zillow ZHVI Oct 2026). Price per square foot, home size and school rankings (18th vs 147th of 862 districts) compared.",
    uploadDate: "2026-12-09",
    durationISO: "PT33S",
  },
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>
            <strong>
              Choose Birmingham if you want a top-5% school district, larger and newer homes, and the Old Woodward
              downtown. Choose Royal Oak if you want a bigger city with a busy Main Street, the Detroit Zoo and
              Corewell Health&rsquo;s Beaumont hospital in town, and a mid-century house for less than half the price.
              The gap in typical home value is about $418,000 (Zillow, October 2026).
            </strong>
          </p>
          <p>
            Both cities sit on Woodward Avenue in southern Oakland County, both have downtowns you can walk to dinner
            in, and both host the Woodward Dream Cruise route. What separates them is price, lot and house size, and
            school data. Zillow&rsquo;s home value index puts the typical Birmingham home at about{" "}
            <strong>$741,712</strong>{" "}and the typical Royal Oak home at about <strong>$323,610</strong>{" "}as of
            October 2026, so a Birmingham home costs roughly 2.3 times as much by that measure.
          </p>
          <p>
            We don&rsquo;t steer buyers toward or away from any city. This page lays out the data so you can decide
            what matters to you, and our team will help you check the details on any specific home.
          </p>
        </>
      ),
    },
    {
      heading: "Birmingham vs. Royal Oak side by side",
      body: (
        <>
          <div style={tableWrap}>
            <table style={table}>
              <caption style={srOnly}>Birmingham, Michigan compared with Royal Oak, Michigan, 2026</caption>
              <thead>
                <tr>
                  <th scope="col" style={th}></th>
                  <th scope="col" style={th}>Birmingham</th>
                  <th scope="col" style={th}>Royal Oak</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" style={{ ...td, fontWeight: 700 }}>{r[0]}</th>
                    <td style={td}>{r[1]}</td>
                    <td style={td}>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={note}>
            Sources (all approximate, 2026): Zillow Home Value Index, smoothed and seasonally adjusted, all homes,
            October 2026 (Zillow Research public data); NeighborhoodScout real estate pages (home values Q2 2026;
            housing stock 2024); Movoto market trends (December 8, 2026); statistics compiled by Real Estate Market
            Center from Realcomp II Ltd. active listings (December 8, 2026, asking prices); U.S. Census 2020 via
            Wikipedia; Public School Review district pages (rank based on 2022&ndash;23 state test data); NeighborhoodScout
            crime pages (2024 data, released October 2025); City-Data (American Community Survey 2024 estimates);
            Walk Score city pages. The value figures use different methods, so we show each one rather than averaging
            them.
          </p>
        </>
      ),
    },
    {
      heading: "Home prices: four sources, one clear gap",
      body: (
        <>
          <p>
            Every source we checked puts Birmingham at more than double Royal Oak. The exact numbers differ because
            each one measures something different:
          </p>
          <ul style={list}>
            <li>
              <strong>Zillow Home Value Index (October 2026):</strong>{" "}Birmingham ~$741,712, up about 6.2% from
              October 2025 (~$698,434). Royal Oak ~$323,610, up about 1.5% from ~$318,880. This is a smoothed estimate
              of a middle-of-the-market home, condos included.
            </li>
            <li>
              <strong>NeighborhoodScout median home value (Q2 2026):</strong>{" "}Birmingham ~$954,416, Royal Oak
              ~$406,671.
            </li>
            <li>
              <strong>Movoto median list price (December 8, 2026):</strong>{" "}Birmingham ~$947,500 and Royal Oak
              ~$364,900. Movoto shows Birmingham&rsquo;s median list price down about 31% from a year earlier, which
              mostly reflects a different mix of homes on the market, not a 31% drop in values.
            </li>
            <li>
              <strong>Realcomp MLS average asking price (December 8, 2026):</strong>{" "}Birmingham ~$1,698,551 and
              Royal Oak ~$474,960. Averages are pulled up by a handful of very expensive listings, so they run well
              above medians.
            </li>
          </ul>
          <p>
            The takeaway holds across all four: by the Zillow measure the typical Birmingham home costs about{" "}
            <strong>$418,000 more</strong>{" "}than the typical Royal Oak home, and Birmingham values have grown faster
            over the past year. Want a number for a specific house? Our{" "}
            <a href="/home-value" style={link}>free home value estimate</a>{" "}is reviewed by a broker, or see{" "}
            <a href="/what-is-my-home-worth-royal-oak" style={link}>what your Royal Oak home is worth</a>{" "}and{" "}
            <a href="/what-is-my-home-worth-birmingham" style={link}>what your Birmingham home is worth</a>.
          </p>
        </>
      ),
    },
    {
      heading: "What's for sale right now (Realcomp, December 8, 2026)",
      body: (
        <>
          <p>
            Pulled from the Realcomp MLS feed behind our own home search on December 8, 2026 (asking prices, not sale
            prices):
          </p>
          <div style={tableWrap}>
            <table style={{ ...table, minWidth: 520 }}>
              <caption style={srOnly}>Active listings in Birmingham and Royal Oak, Realcomp, December 8, 2026</caption>
              <thead>
                <tr>
                  <th scope="col" style={th}></th>
                  <th scope="col" style={th}>Birmingham</th>
                  <th scope="col" style={th}>Royal Oak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...td, fontWeight: 700 }}>Active listings</th>
                  <td style={td}>147</td>
                  <td style={td}>253</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...td, fontWeight: 700 }}>Average asking price</th>
                  <td style={td}>~$1,698,551</td>
                  <td style={td}>~$474,960</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...td, fontWeight: 700 }}>Average days on market</th>
                  <td style={td}>60</td>
                  <td style={td}>71</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...td, fontWeight: 700 }}>New listings, last 30 days</th>
                  <td style={td}>55</td>
                  <td style={td}>74</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={note}>
            Statistics compiled by Real Estate Market Center from Realcomp II Ltd. active listings, December 8, 2026,
            asking prices. Movoto counted 213 Birmingham and 422 Royal Oak listings the same day; its count uses a
            different area definition and listing set, so the two counts don&rsquo;t match. Days on market here is an
            average for active listings, and December inventory runs slow in both cities.
          </p>
          <p>
            Browse what&rsquo;s live today:{" "}
            <a href="/homes?location=Birmingham" style={link}>Birmingham homes for sale</a>{" "}and{" "}
            <a href="/homes?location=Royal%20Oak" style={link}>Royal Oak homes for sale</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Housing stock: what your money buys",
      body: (
        <>
          <p>
            Both cities were mostly built out in the middle of the last century, but Birmingham has rebuilt faster.
            NeighborhoodScout&rsquo;s housing data (2024) shows:
          </p>
          <ul style={list}>
            <li>
              <strong>Built 2000 or later:</strong>{" "}19.2% of Birmingham homes vs. 10.4% in Royal Oak. Nearly one in
              five Birmingham homes dates from this century, about double Royal Oak&rsquo;s share.
            </li>
            <li>
              <strong>Built 1940 to 1969:</strong>{" "}56.7% in Royal Oak vs. 45.9% in Birmingham. Royal Oak&rsquo;s
              core inventory is the mid-century house, including the bungalows the city is known for.
            </li>
            <li>
              <strong>Built 1939 or earlier:</strong>{" "}about the same in both, 16.5% in Royal Oak and 15.9% in
              Birmingham.
            </li>
            <li>
              <strong>Single-family detached homes:</strong>{" "}70.64% of Birmingham&rsquo;s housing units vs. 64.82% of
              Royal Oak&rsquo;s.
            </li>
          </ul>
          <p>
            Listing data shows the size gap. On December 8, 2026, Movoto&rsquo;s median Birmingham listing was about{" "}
            <strong>2,566 square feet</strong>{" "}at about $370 per square foot, while the median Royal Oak listing was
            about <strong>1,593 square feet</strong>{" "}at about $231 per square foot. So the price gap is partly a size
            gap and partly a location premium: Birmingham costs roughly 60% more per square foot, and the typical home
            for sale is about 1,000 square feet larger.
          </p>
          <p>
            If you like Birmingham&rsquo;s downtown but not detached-home prices, condos and townhomes near Old
            Woodward are the usual entry point. See our{" "}
            <a href="/birmingham-condos" style={link}>Birmingham condos guide</a>. For the estate end of the market,
            see <a href="/luxury-homes-in-birmingham" style={link}>luxury homes in Birmingham</a>{" "}and{" "}
            <a href="/best-neighborhoods-in-birmingham" style={link}>Birmingham&rsquo;s best neighborhoods</a>.
          </p>
        </>
      ),
    },
    {
      heading: "The downtowns: Old Woodward vs. Main Street",
      body: (
        <>
          <p>
            Walkability is the reason most people shortlist these two cities together. Walk Score gives Birmingham an
            average of <strong>60</strong>{" "}and Royal Oak <strong>57</strong>, both in Walk Score&rsquo;s &ldquo;somewhat
            walkable&rdquo; range citywide.
          </p>
          <ul style={list}>
            <li>
              <strong>Birmingham</strong>{" "}centers on Old Woodward Avenue and Maple Road. Shain Park, the city&rsquo;s
              main commons, hosts the Village Fair, art shows, and summer concerts. City Hall sits one block off Old
              Woodward.
            </li>
            <li>
              <strong>Royal Oak</strong>{" "}centers on Main Street and Washington Avenue, its traditional shopping
              district. Anchors include the Royal Oak Music Theatre and the Royal Oak Farmers Market, which dates to
              1925 and has been at its current location since 1927. Since the early 2000s the downtown has added
              mixed-use buildings with condos and lofts.
            </li>
          </ul>
          <p>
            One tax detail: Royal Oak properties inside the Downtown District pay an extra levy of 1.6003 mills (City
            of Royal Oak, 2025), so a downtown condo carries a slightly higher rate than a house a few blocks out.
          </p>
        </>
      ),
    },
    {
      heading: "Schools: Birmingham Public Schools vs. Royal Oak Schools",
      body: (
        <>
          <p>
            Public School Review ranks <strong>Birmingham Public Schools #18</strong>{" "}of 862 Michigan districts (top
            5%) and <strong>Royal Oak Schools #147</strong>{" "}of 862 (top 20%). Those ranks come from combined math and
            reading test results for the 2022&ndash;23 school year, so treat them as one input, not the final word.
          </p>
          <ul style={list}>
            <li>
              <strong>Math proficiency:</strong>{" "}66% in Birmingham vs. 43% in Royal Oak (Michigan average 35%).
            </li>
            <li>
              <strong>Reading proficiency:</strong>{" "}71% vs. 58% (Michigan average 46%).
            </li>
            <li>
              <strong>Graduation rate:</strong>{" "}97% vs. 92%.
            </li>
            <li>
              <strong>Size:</strong>{" "}13 schools and about 7,217 students in Birmingham; 9 schools and about 4,727
              students in Royal Oak.
            </li>
          </ul>
          <p>
            By Niche&rsquo;s 2026 list, Birmingham Public Schools ranks #9 in Michigan, which we cover in our{" "}
            <a href="/best-school-districts-metro-detroit" style={link}>Metro Detroit school districts guide</a>. Both
            cities score above state averages on every measure above.
          </p>
          <p>
            <strong>Boundary check:</strong>{" "}district lines don&rsquo;t follow city limits. Birmingham Public Schools
            reaches beyond the city, and the City of Royal Oak publishes tax rates for three districts inside its
            limits: Royal Oak, Berkley, and Clawson. Always confirm the district for a specific address. Our guide to{" "}
            <a href="/homes-in-birmingham-public-schools" style={link}>homes in Birmingham Public Schools</a>{" "}shows
            where the district extends past the city.
          </p>
        </>
      ),
    },
    {
      heading: "Property taxes: the rate is not the bill",
      body: (
        <>
          <p>
            Royal Oak&rsquo;s 2025 rate for a primary residence in the Royal Oak Schools area was{" "}
            <strong>37.9610 mills</strong>: 28.8939 summer plus 9.0671 winter (City of Royal Oak 2025 summer and winter
            tax-rate sheets). Downtown District properties add 1.6003 mills.
          </p>
          <p>
            Birmingham&rsquo;s 2026 summer rate for a primary residence is <strong>33.3812 mills</strong>, including a
            city levy of 12.9731 mills (City of Birmingham Treasurer, adopted for 2026). The city had not posted its
            2026 winter rates when we checked, so we can&rsquo;t give a full-year Birmingham total that lines up with
            Royal Oak&rsquo;s.
          </p>
          <p>
            In practice, home value drives the bill far more than the rate. The American Community Survey (2024
            estimates, via City-Data) puts the median annual property tax paid by mortgaged homeowners at about{" "}
            <strong>$10,627</strong>{" "}in Birmingham and about <strong>$4,863</strong>{" "}in Royal Oak.
          </p>
          <p>
            Michigan buyers should also plan for &ldquo;uncapping&rdquo;: after a sale, taxable value resets to half
            of market value the next year. On a Royal Oak home bought at Movoto&rsquo;s median list price of ~$364,900,
            that works out to roughly $6,900 a year at 37.9610 mills. Run any price in our{" "}
            <a href="/michigan-property-tax-uncapping-calculator" style={link}>property tax uncapping calculator</a>.
            Second homes and rentals pay a higher non-homestead rate in both cities.
          </p>
        </>
      ),
    },
    {
      heading: "Crime data",
      body: (
        <>
          <p>
            NeighborhoodScout&rsquo;s figures for 2024 (released October 2025), per 1,000 residents:
          </p>
          <ul style={list}>
            <li>
              <strong>Birmingham:</strong>{" "}0.59 violent and 6.35 property crimes per 1,000; 154 total reported
              crimes; crime index 54 (safer than 54% of U.S. cities).
            </li>
            <li>
              <strong>Royal Oak:</strong>{" "}1.29 violent and 8.03 property crimes per 1,000; 543 total reported
              crimes; crime index 43 (safer than 43% of U.S. cities).
            </li>
          </ul>
          <p>
            Royal Oak has about 2.7 times as many residents, which affects raw totals. We present the
            numbers as published and don&rsquo;t steer; you can review the full data at NeighborhoodScout or with each
            city&rsquo;s police department.
          </p>
        </>
      ),
    },
    {
      heading: "Commute, Woodward, and what's in town",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Woodward Avenue (M-1)</strong>{" "}runs through both cities and is the route of the Woodward Dream
              Cruise.
            </li>
            <li>
              <strong>Distance to Detroit:</strong>{" "}City-Data puts Royal Oak about 8.5 miles and Birmingham about
              12.3 miles from Detroit. Royal Oak also sits on I-75 and I-696.
            </li>
            <li>
              <strong>Rail and bus:</strong>{" "}Amtrak&rsquo;s Wolverine line serves Royal Oak and the Troy&ndash;
              Birmingham station. SMART buses serve Royal Oak.
            </li>
            <li>
              <strong>Royal Oak landmarks:</strong>{" "}the Detroit Zoo (partly in Royal Oak, extending into Huntington
              Woods) and Corewell Health William Beaumont University Hospital.
            </li>
            <li>
              <strong>Birmingham landmarks:</strong>{" "}Shain Park and more than twenty city parks.
            </li>
          </ul>
          <p style={note}>
            Sources: Wikipedia articles for Royal Oak and Birmingham, Michigan; City-Data (straight-line distance).
            Drive times vary by route and hour, so we haven&rsquo;t listed them.
          </p>
        </>
      ),
    },
    {
      heading: "Which one fits your priorities?",
      body: (
        <>
          <ul style={list}>
            <li>
              <strong>Budget under ~$450,000:</strong>{" "}Royal Oak&rsquo;s detached-home market is the realistic
              option; in Birmingham that budget usually means a condo. Compare{" "}
              <a href="/homes?location=Royal%20Oak" style={link}>Royal Oak listings</a>{" "}with{" "}
              <a href="/birmingham-condos" style={link}>Birmingham condos</a>.
            </li>
            <li>
              <strong>School test scores are your top filter:</strong>{" "}Birmingham Public Schools posts higher
              proficiency and graduation rates by Public School Review&rsquo;s data. Verify the district for each
              address.
            </li>
            <li>
              <strong>Newer construction or more square footage:</strong>{" "}Birmingham has about twice the share of
              post-2000 homes and a larger median listing.
            </li>
            <li>
              <strong>Mid-century character and value per square foot:</strong>{" "}Royal Oak, at about $231 per square
              foot vs. about $370.
            </li>
            <li>
              <strong>Closer to Detroit, I-75, I-696, the Zoo, and Beaumont:</strong>{" "}Royal Oak.
            </li>
            <li>
              <strong>Selling in one and buying in the other:</strong>{" "}start with a broker-reviewed{" "}
              <a href="/home-value" style={link}>home value estimate</a>{" "}and our guide to the{" "}
              <a href="/cost-of-selling-a-house-in-michigan" style={link}>cost of selling a house in Michigan</a>.
            </li>
          </ul>
          <p>
            Weighing other options along the corridor? See{" "}
            <a href="/troy-vs-birmingham" style={link}>Troy vs. Birmingham</a>,{" "}
            <a href="/birmingham-vs-bloomfield-hills" style={link}>Birmingham vs. Bloomfield Hills</a>,{" "}
            <a href="/rochester-hills-vs-birmingham" style={link}>Rochester Hills vs. Birmingham</a>, and our ranking
            of the <a href="/best-metro-detroit-suburbs" style={link}>best Metro Detroit suburbs</a>.
          </p>
        </>
      ),
    },
    {
      heading: "Buying or selling in Birmingham or Royal Oak with Real Estate Market Center",
      body: (
        <>
          <p>
            Real Estate Market Center is an independent, family-run brokerage serving Oakland County since 2003, led by
            broker and owner <strong>Sundus Lewis</strong>, who has more than 20 years in Metro Detroit real estate. Our
            team has closed more than $100 million in sales and holds a 5.0-star rating across 115+ Google reviews.
            We have an office at 280 N. Old Woodward Ave. in downtown Birmingham, a few miles up Woodward from Royal
            Oak.
          </p>
          <p>
            For any home you consider in either city, we&rsquo;ll pull the recent comparable sales, confirm the school
            district and the real tax figure after uncapping, and tell you how long similar homes have been sitting.
            Read more about working with Sundus as a{" "}
            <a href="/best-real-estate-agent-royal-oak" style={link}>Royal Oak real estate agent</a>{" "}or a{" "}
            <a href="/best-real-estate-agent-birmingham" style={link}>Birmingham real estate agent</a>, or read our{" "}
            <a href="/living-in-birmingham" style={link}>guide to living in Birmingham</a>.
          </p>
        </>
      ),
    },
  ],
  faqHeading: "Birmingham vs. Royal Oak: common questions",
  faqs: [
    {
      question: "Is Birmingham or Royal Oak more expensive?",
      answer:
        "Birmingham, by a wide margin. Zillow's home value index put the typical Birmingham home at about $741,712 and the typical Royal Oak home at about $323,610 in October 2026, a gap of roughly $418,000. Movoto's median list prices on December 8, 2026 were about $947,500 in Birmingham and $364,900 in Royal Oak.",
    },
    {
      question: "Which has better schools, Birmingham or Royal Oak?",
      answer:
        "By test data, Birmingham Public Schools ranks higher: Public School Review places it #18 of 862 Michigan districts (top 5%) versus #147 for Royal Oak Schools (top 20%), based on 2022-23 math and reading results. Both districts score above state averages. District lines don't match city limits, so confirm the district for any address.",
    },
    {
      question: "How far apart are Birmingham and Royal Oak?",
      answer:
        "They are neighbors on Woodward Avenue. City-Data lists Royal Oak about 4.3 miles from Birmingham, and both are on the Woodward Dream Cruise route. Royal Oak is closer to Detroit, about 8.5 miles versus about 12.3 miles for Birmingham.",
    },
    {
      question: "Which has higher property taxes, Birmingham or Royal Oak?",
      answer:
        "Royal Oak's 2025 primary-residence rate in the Royal Oak Schools area was 37.9610 mills (summer plus winter). Birmingham's 2026 summer rate is 33.3812 mills, and its winter rates were not yet posted when we checked. Because Birmingham homes are worth much more, the typical bill is higher there: about $10,627 versus $4,863 for mortgaged homeowners, per 2024 Census survey estimates.",
    },
    {
      question: "Which downtown is more walkable?",
      answer:
        "They are close. Walk Score gives Birmingham an average of 60 and Royal Oak 57. Birmingham's downtown centers on Old Woodward and Maple around Shain Park; Royal Oak's centers on Main Street and Washington Avenue, with the Royal Oak Music Theatre and Farmers Market nearby.",
    },
    {
      question: "How many homes are for sale in Birmingham and Royal Oak right now?",
      answer:
        "On December 8, 2026, the Realcomp MLS showed 147 active listings in Birmingham with an average asking price of about $1,698,551, and 253 in Royal Oak averaging about $474,960 (asking prices, compiled by Real Estate Market Center). Inventory changes daily.",
    },
    {
      question: "What kind of homes will I find in Royal Oak versus Birmingham?",
      answer:
        "Royal Oak is mostly mid-century: about 57% of homes were built from 1940 to 1969, and the median listing in December 2026 was about 1,593 square feet. Birmingham has about twice Royal Oak's share of homes built since 2000 (19.2% vs. 10.4%, NeighborhoodScout) and a median listing of about 2,566 square feet.",
    },
  ],
  related: [
    { href: "/homes?location=Birmingham", label: "Birmingham homes for sale" },
    { href: "/homes?location=Royal%20Oak", label: "Royal Oak homes for sale" },
    { href: "/birmingham-condos", label: "Birmingham condos" },
    { href: "/what-is-my-home-worth-royal-oak", label: "What's my Royal Oak home worth?" },
    { href: "/what-is-my-home-worth-birmingham", label: "What's my Birmingham home worth?" },
    { href: "/best-real-estate-agent-royal-oak", label: "Best real estate agent in Royal Oak" },
    { href: "/troy-vs-birmingham", label: "Troy vs. Birmingham" },
    { href: "/birmingham-vs-bloomfield-hills", label: "Birmingham vs. Bloomfield Hills" },
    { href: "/home-value", label: "Free home value estimate" },
  ],
  ctaHeading: "Deciding between Birmingham and Royal Oak?",
  ctaBody: (
    <>
      Tell us your budget and must-haves. We&rsquo;ll pull live listings and recent sales in both cities, confirm the
      school district, and estimate the real tax bill for every home you like. No pressure.
    </>
  ),
  ctaPrimary: { href: "/contact", label: "Talk to Sundus Lewis" },
  metaTitle: "Birmingham vs Royal Oak, MI: Which Suburb Fits You? (2026)",
  metaDescription:
    "Birmingham vs. Royal Oak, MI compared with sourced 2026 data: typical home value ~$741,712 vs. ~$323,610 (Zillow), live Realcomp listings, schools, millage, crime, housing stock, and downtowns.",
};

export const metadata: Metadata = guideMetadata(data);

export default function Page() {
  return <GuidePage data={data} />;
}
