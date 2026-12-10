import CalcPage, { calcMetadata } from "@/components/site/CalcPage";
import { getMarketMeter, isIdxConfigured } from "@/lib/idx";
import { MARKET_METER_SNAPSHOT, verdictFor, VERDICT_LABEL, type MarketMeterData, type MeterRow } from "@/lib/market-meter";
import MarketMeter from "./MarketMeter";

const SLUG = "buyers-or-sellers-market-metro-detroit";

// Realcomp aggregates are cached 12h inside getMarketMeter; the page follows.
export const revalidate = 43200;
export const maxDuration = 60;

export const metadata = calcMetadata({
  slug: SLUG,
  title: "Buyer's or Seller's Market? Metro Detroit by City (Live 2026 Data)",
  description:
    "Is it a buyer's or seller's market in Metro Detroit right now? Live months of supply, sale-to-list and days on market for Detroit, Troy, Sterling Heights, West Bloomfield, Birmingham and 22 more cities, plus the price split: tight under $750K, a buyer's market above $2M. From Realcomp MLS data.",
});

const SRC = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = { color: "var(--s-gold-ink)", fontWeight: 600 } as const;

async function loadData(): Promise<MarketMeterData> {
  if (!isIdxConfigured()) return MARKET_METER_SNAPSHOT;
  try {
    // Never let a slow MLS response hold the page hostage.
    return await Promise.race([
      getMarketMeter(),
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 40_000)),
    ]);
  } catch {
    return MARKET_METER_SNAPSHOT;
  }
}

const usd = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)} million` : `$${Math.round(n / 1000).toLocaleString()},000`;
const dateLabel = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function Page() {
  const data = await loadData();
  const city = (name: string): MeterRow | undefined => data.cities.find((c) => c.city === name);
  const tier = (label: string) => data.tiers.find((t) => t.label === label);
  const v = (mos: number) => VERDICT_LABEL[verdictFor(mos)].toLowerCase();

  const asOf = dateLabel(data.asOf);
  const m = data.metro;
  const tightest = data.cities[0];
  const loosest = data.cities[data.cities.length - 1];
  const top = tier("$2M+");
  const mid = tier("$300K–$500K");
  const oneToTwo = tier("$1M–$2M");
  const det = city("Detroit");
  const slowest = data.cities.reduce((a, b) => (b.dom > a.dom ? b : a));
  const under750 = data.tiers.filter((t) => t.lo < 750000);
  const under750Tight = under750.length > 0 && under750.every((t) => verdictFor(t.mos) === "seller");
  const under750List = under750.map((t) => `${t.mos} months (${t.label})`).join(", ");

  /* One sentence per city searchers ask about ("[city] housing market trends"). */
  const citySentence = (name: string, extra: string) => {
    const c = city(name);
    if (!c) return null;
    return (
      <p key={name}>
        <strong>{name}:</strong>{" "}
        {c.mos} months of supply ({v(c.mos)}). {c.active.toLocaleString()} homes for sale against{" "}
        {c.sold90.toLocaleString()} sales in the last 90 days; homes that sold averaged {usd(c.avgSold)}, closed at{" "}
        {c.stl}% of their final list price, and took about {c.dom} days. {extra}
      </p>
    );
  };

  return (
    <CalcPage
      slug={SLUG}
      crumbLabel="Buyer's or Seller's Market?"
      eyebrow={`Live market meter · Metro Detroit · ${asOf}`}
      h1={
        <>
          Is it a buyer&rsquo;s or a seller&rsquo;s market in <span style={{ color: "var(--s-gold)" }}>your city?</span>
        </>
      }
      h1Text="Is It a Buyer's or Seller's Market in Metro Detroit? (Live, by City)"
      sub={
        <>
          The honest answer is &ldquo;it depends where, and at what price.&rdquo; This meter answers it for{" "}
          {data.cities.length}{" "}Metro Detroit cities using MLS sales, not opinions: how many months it would take to sell
          every home on the market at today&rsquo;s pace, what share of list price homes are getting, and how fast they
          go.
        </>
      }
      bullets={["Realcomp MLS data, refreshed twice a day", `${data.cities.length} cities plus 6 price tiers`, "Free, no email required"]}
      video={{
        youtubeId: "pf6AxCXR1No",
        title: "Is Metro Detroit a Buyer's or Seller's Market? It Depends on Price (Dec 2026 MLS Data)",
        description:
          "Is Metro Detroit a buyer's or seller's market? It depends on price. Homes over $2 million have 11.7 months of supply, a buyer's market, while homes from $300K to $500K have just 2.5 months (Realcomp MLS, 90 days to Dec 10, 2026).",
        uploadDate: "2026-12-10",
        durationISO: "PT32S",
      }}
      appDescription="A free interactive meter showing whether each Metro Detroit city is a buyer's or seller's market, using months of supply, sale-to-list ratio and days on market computed from Realcomp MLS data."
      sections={[
        {
          heading: "The short answer",
          body: (
            <>
              <p>
                As of {asOf}, Metro Detroit (Oakland, Macomb and Wayne counties) has{" "}
                <strong>{m.mos} months of supply</strong>: {m.active.toLocaleString()} homes for sale against{" "}
                {m.sold90.toLocaleString()} sales in the last 90 days. That&rsquo;s a <strong>{v(m.mos)}</strong>{" "}
                overall. Homes that sold went for {m.stl}% of their final asking price, on average, after about {m.dom}{" "}
                days on the market.
              </p>
              <p>
                But &ldquo;Metro Detroit&rdquo; is not one market. The tightest city on the meter is{" "}
                <strong>{tightest.city}</strong>{" "}at {tightest.mos} months; the loosest is{" "}
                <strong>{loosest.city}</strong>{" "}at {loosest.mos} months. And price matters more than place:
                {mid && (
                  <>
                    {" "}homes between $300,000 and $500,000 have just {mid.mos} months of supply,
                  </>
                )}
                {top && (
                  <>
                    {" "}while homes over $2 million have <strong>{top.mos} months</strong>, a {v(top.mos)}.
                  </>
                )}
              </p>
            </>
          ),
        },
        {
          heading: "How to read the meter",
          body: (
            <>
              <p>
                <strong>Months of supply</strong>{" "}is the standard measure of who has leverage. It answers one question:
                if no new listings came on, how many months would it take to sell every home currently for sale at the
                recent sales pace? We calculate it as active listings divided by the average monthly sales of the last 90
                days.
              </p>
              <p>
                Economists put a balanced market somewhere around 4 to 6 months. Redfin describes roughly four to five
                months as balanced and also uses six as the dividing line (
                <a href="https://www.redfin.com/blog/what-is-housing-inventory/" style={link} {...SRC}>Redfin</a>); the
                National Association of Home Builders cites five to six months (
                <a href="https://eyeonhousing.org/2024/06/considering-housing-inventory-why-both-new-and-existing-supply-matters/" style={link} {...SRC}>NAHB</a>
                ). Our meter uses those ranges:
              </p>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li><strong>Under 4 months: seller&rsquo;s market.</strong>{" "}Not enough homes for the buyers who want them. Good homes draw competition and sell close to asking.</li>
                <li><strong>4 to 6 months: near balanced.</strong>{" "}Neither side has much structural leverage. Price and condition decide the outcome.</li>
                <li><strong>Over 6 months: buyer&rsquo;s market.</strong>{" "}Buyers have choices and time, and sellers who overprice tend to sit.</li>
              </ul>
              <p>
                Two supporting numbers tell you how the leverage plays out. <strong>Sale-to-list</strong>{" "}is the average
                sold price divided by the average final list price of the homes that sold; near 100% means sellers are
                getting their asking price. <strong>Days on market</strong>{" "}is how long those sold homes took.
              </p>
            </>
          ),
        },
        {
          heading: "The luxury split: why $2 million and up is a buyer's market",
          body: (
            <>
              {top && oneToTwo && mid ? (
                <>
                  <p>
                    The single biggest pattern in the data is price. Across the three counties there are{" "}
                    {top.active.toLocaleString()} homes listed above $2 million, and only {top.sold90.toLocaleString()}{" "}
                    sold in the last 90 days. At that pace it would take <strong>{top.mos} months</strong>{" "}to clear the
                    inventory. Homes at that level sold for {top.stl}% of their final list price and took about {top.dom}{" "}
                    days. Between $1 million and $2 million the figure is {oneToTwo.mos} months ({v(oneToTwo.mos)}). Compare
                    that with {mid.mos} months between $300,000 and $500,000, where homes are selling at {mid.stl}% of list
                    in about {mid.dom} days.
                  </p>
                  <p>
                    For a luxury seller, that means pricing is the whole game. The pool of buyers who can pay $2 million
                    or more is small, and every one of them can see how long a listing has sat. A top-tier home that comes
                    to market priced like it&rsquo;s 2022 tends to collect price cuts instead of offers. For a luxury
                    buyer, it means real negotiating room: concessions, inspection repairs and price are all on the
                    table, especially on homes with longer market time.
                  </p>
                </>
              ) : (
                <p>Price-tier data is temporarily unavailable; check back shortly.</p>
              )}
              <p>
                Thinking about a luxury sale? Start with our{" "}
                <a href="/off-market-luxury-homes-metro-detroit" style={link}>guide to selling off-market</a>, our{" "}
                <a href="/most-exclusive-neighborhoods-oakland-county" style={link}>most exclusive neighborhoods in Oakland County</a>{" "}
                ranking, or a{" "}
                <a href="/home-value" style={link}>free home valuation</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Is Detroit a buyer's or seller's market?",
          body: det ? (
            <>
              <p>
                The City of Detroit stands apart from its suburbs. With {det.active.toLocaleString()} homes for
                sale and {det.sold90.toLocaleString()} sales in the last 90 days, Detroit has{" "}
                <strong>{det.mos} months of supply</strong>: a {v(det.mos)}. Sold homes averaged {usd(det.avgSold)}, at{" "}
                {det.stl}% of final list price, after about {det.dom} days{slowest.city === "Detroit" ? ", the slowest pace of any city we track" : ""}.
              </p>
              <p>
                That city-wide number hides huge differences between neighborhoods. Historic districts like Palmer Woods,
                Sherwood Forest and Indian Village trade very differently from blocks with high vacancy. If you&rsquo;re
                weighing a Detroit sale, ask for the numbers on your own neighborhood, not the city average. See our{" "}
                <a href="/richest-neighborhoods-in-detroit" style={link}>guide to Detroit&rsquo;s richest neighborhoods</a>,{" "}
                <a href="/palmer-woods-homes-for-sale" style={link}>Palmer Woods</a>{" "}and{" "}
                <a href="/indian-village-detroit-homes" style={link}>Indian Village</a>.
              </p>
            </>
          ) : (
            <p>Detroit data is temporarily unavailable; check back shortly.</p>
          ),
        },
        {
          heading: "Housing market trends in the cities people ask about",
          body: (
            <>
              {citySentence(
                "Troy",
                "Troy's school district keeps buyer demand deep, so well-priced homes tend to move."
              )}
              {citySentence(
                "Sterling Heights",
                "Much of its ranch and colonial stock sits in the $300,000 to $500,000 band; the price-tier chart above shows how that band compares."
              )}
              {citySentence(
                "West Bloomfield",
                "Lakefront and gated homes trade on their own curve, so check the lake or subdivision, not just the township."
              )}
              {citySentence(
                "Birmingham",
                "Birmingham's high prices put much of its inventory in the upper tiers, where supply has historically run longer than in the middle of the market."
              )}
              {citySentence(
                "Bloomfield Hills",
                "The Bloomfield Hills mailing city includes much of Bloomfield Township, so this mixes the city's estates with township subdivisions."
              )}
              {citySentence("Rochester Hills", "")}
              {citySentence("Royal Oak", "")}
              <p>
                For deeper reads on each city, see{" "}
                <a href="/what-is-my-home-worth-troy" style={link}>what your Troy home is worth</a>,{" "}
                <a href="/what-is-my-home-worth-sterling-heights" style={link}>Sterling Heights home values</a>,{" "}
                <a href="/what-is-my-home-worth-west-bloomfield" style={link}>West Bloomfield</a>,{" "}
                <a href="/what-is-my-home-worth-birmingham" style={link}>Birmingham</a>{" "}and{" "}
                <a href="/what-is-my-home-worth-bloomfield-hills" style={link}>Bloomfield Hills</a>, or browse homes for sale in{" "}
                <a href="/homes?location=Troy" style={link}>Troy</a>,{" "}
                <a href="/homes?location=Sterling%20Heights" style={link}>Sterling Heights</a>{" "}and{" "}
                <a href="/homes?location=West%20Bloomfield" style={link}>West Bloomfield</a>.
              </p>
            </>
          ),
        },
        {
          heading: "So is it a good time to sell?",
          body: (
            <>
              <p>
                Below $750,000, supply runs {under750List}.{" "}
                {under750Tight
                  ? "Every one of those bands is a seller's market, and sold homes are closing within a few points of their final asking price. That doesn't mean every home sells itself. It means a home priced to the recent sales and presented well should not need to give much away."
                  : "Compare your band with the 4 to 6 month balanced range: the further below it, the more leverage sellers have; above it, buyers have the edge."}
              </p>
              <p>
                Three things matter more than the city-wide meter:
              </p>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li><strong>Your price band.</strong>{" "}The tier chart above shows leverage shifting toward buyers as price rises.</li>
                <li><strong>The season.</strong>{" "}This window covers fall into early winter, when both listings and sales slow. Spring usually brings more of both, so the meter will move.</li>
                <li><strong>Your timeline.</strong>{" "}If you need to buy your next home too, a tight market cuts both ways: you sell quickly, then compete as a buyer. Our{" "}
                  <a href="/should-i-buy-or-sell-now-metro-detroit" style={link}>buy-or-sell-now guide</a>{" "}walks through that.</li>
              </ul>
              <p>
                To see what you&rsquo;d walk away with, try the{" "}
                <a href="/home-sale-proceeds-calculator" style={link}>home sale proceeds calculator</a>{" "}and our breakdown of the{" "}
                <a href="/cost-of-selling-a-house-in-michigan" style={link}>cost of selling a house in Michigan</a>. For a wider
                view of prices and trends, see the{" "}
                <a href="/metro-detroit-housing-market-update" style={link}>Metro Detroit housing market update</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Where the numbers come from (and their limits)",
          body: (
            <>
              <p>
                Every figure on this page is computed by Real Estate Market Center from Realcomp II Ltd., the MLS for
                Southeast Michigan. They are aggregates only. No individual listing is shown. The page refreshes about
                twice a day; the date at the top of the meter shows when the numbers were calculated.
              </p>
              <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                <li><strong>Residential only</strong>{" "}(houses, condos and similar), active and closed sales. Rentals are excluded.</li>
                <li><strong>Prices are averages, not medians.</strong>{" "}A few very expensive sales can pull an average up, so compare cities by months of supply first.</li>
                <li><strong>Cities are MLS mailing cities.</strong>{" "}A mailing city can include parts of a neighboring township; Bloomfield Hills is the clearest example.</li>
                <li><strong>Sale-to-list</strong>{" "}uses the final list price. Measured against the original asking price, the ratios run lower, because it includes homes that had price cuts.</li>
                <li><strong>Small markets swing.</strong>{" "}A city with fewer than about 50 sales in 90 days can move a full month on a handful of closings.</li>
              </ul>
              <p>Information deemed reliable but not guaranteed.</p>
            </>
          ),
        },
      ]}
      faqHeading="Buyer's or seller's market: common questions"
      faqs={[
        {
          question: "Is Metro Detroit a buyer's or seller's market right now?",
          answer: `As of ${asOf}, Metro Detroit (Oakland, Macomb and Wayne counties) has about ${m.mos} months of supply based on Realcomp MLS data, which is a ${v(m.mos)} overall. It depends on price: ${mid ? `homes between $300,000 and $500,000 have ${mid.mos} months, ` : ""}while homes over $2 million have ${top ? `${top.mos} months (a ${v(top.mos)})` : "far more"}.`,
        },
        {
          question: "Is Detroit a buyer's or seller's market?",
          answer: det
            ? `The City of Detroit has about ${det.mos} months of supply (${det.active.toLocaleString()} homes for sale, ${det.sold90.toLocaleString()} sales in the last 90 days), which makes it a ${v(det.mos)} as of ${asOf}. Neighborhoods vary widely, so compare your own neighborhood's sales.`
            : "Detroit is usually the loosest market in the metro, with the most months of supply. Check the live meter on this page for the current figure.",
        },
        {
          question: "How many months of supply is a balanced housing market?",
          answer:
            "Roughly 4 to 6 months. Redfin describes about four to five months as balanced and also uses six as the line between seller's and buyer's markets; the National Association of Home Builders cites five to six months. Below that range sellers have the leverage; above it, buyers do.",
        },
        {
          question: "Is it a good time to sell a house in Metro Detroit?",
          answer: `Metro Detroit has about ${m.mos} months of supply overall (a ${v(m.mos)}) and sold homes are closing near ${m.stl}% of list price on average, based on Realcomp MLS data as of ${asOf}. Below $750,000, supply runs ${under750List}. ${top ? `Above $2 million it is ${top.mos} months, so pricing correctly from the first day matters more. ` : ""}Your price band, the season and whether you also need to buy matter more than the headline number.`,
        },
        {
          question: "What are the housing market trends in Troy, Sterling Heights and West Bloomfield?",
          answer: [city("Troy"), city("Sterling Heights"), city("West Bloomfield")]
            .filter((c): c is MeterRow => !!c)
            .map((c) => `${c.city} has ${c.mos} months of supply, with sold homes averaging ${c.stl}% of list price in about ${c.dom} days`)
            .join("; ")
            .concat(`, based on Realcomp MLS data as of ${asOf}.`),
        },
        {
          question: "How often is this market meter updated?",
          answer:
            "The figures are recalculated from Realcomp MLS data about twice a day. The date at the top of the meter shows when the current numbers were computed. The sold window is always the most recent 90 days.",
        },
      ]}
      ctaHeading="Want the read on your street, not just your city?"
      ctaBody="City averages are a starting point. A broker will pull the sold and active homes around your address and tell you what this market means for your price and timing, free and with no pressure."
      ctaPrimary={{ href: "/home-value", label: "Get a free home valuation" }}
    >
      <MarketMeter data={data} />
    </CalcPage>
  );
}
