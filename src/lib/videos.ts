/**
 * YouTube watch pages (/videos/[slug]). One entry per channel video that is
 * embedded on a guide page. Titles match the live YouTube titles (verified via
 * oEmbed 2026-12-09); descriptions reuse the host page's VideoObject copy.
 * `transcript` is the on-screen text from the caption .srt (these videos have
 * no voiceover). When no verified .srt exists, it is omitted and the watch page
 * shows the description as a "Summary" instead. Never invent transcript text.
 */
export type SiteVideo = {
  slug: string;
  youtubeId: string;
  title: string;
  description: string;
  uploadDate: string; // YYYY-MM-DD
  durationISO: string; // ISO 8601, e.g. "PT33S"
  /** Host guide page path, e.g. "/michigan-closing-costs" */
  hostPage: string;
  /** On-screen text, one caption card per entry (lines separated by "\n"). */
  transcript?: string[];
};

export const videos: SiteVideo[] = [
  {
    "slug": "heirs-disagree-selling-inherited-house-michigan",
    "youtubeId": "fIPhFWUxlgo",
    "title": "Do All Heirs Have to Agree to Sell a House in Michigan? The New 2025 Law Explained",
    "description": "Do all heirs have to agree to sell an inherited house in Michigan? Since April 2, 2025, Michigan's Uniform Partition of Heirs Property Act sets the process: a court appraisal, a 45-day right for the heirs who want to keep the home to buy out the one who wants to sell, and an open-market sale through a licensed broker if no one does.",
    "uploadDate": "2026-12-11",
    "durationISO": "PT24S",
    "hostPage": "/heirs-disagree-selling-inherited-house-michigan",
    "transcript": [
      "Your sibling wants to sell Mom's house. You don't. Michigan changed the rules in 2025.",
      "New law: Michigan's Uniform Partition of Heirs Property Act (2024 Public Act 215), in effect since April 2, 2025.",
      "Step one: a court-ordered appraisal sets the price, unless every heir agrees on a value first.",
      "Step two: 45 days for the heirs who want to keep it to buy out the one who wants to sell. [MCL 600.3407]",
      "Step three: no buyout? It's listed with a broker. Open market, not a courthouse auction. [MCL 600.3410]",
      "The court clock: 145+ days minimum after the appraisal is filed. Settling it as a family is faster.",
      "So who gets Mom's house? Run the numbers before the fight. Free heir buyout calculator at marketcenterrealty.com."
    ]
  },
  {
    "slug": "buyers-or-sellers-market-metro-detroit",
    "youtubeId": "pf6AxCXR1No",
    "title": "Is Metro Detroit a Buyer's or Seller's Market? It Depends on Price (Dec 2026 MLS Data)",
    "description": "Is Metro Detroit a buyer's or seller's market? It depends on price. Homes over $2 million have 11.7 months of supply, a buyer's market, while homes from $300K to $500K have just 2.5 months (Realcomp MLS, 90 days to Dec 10, 2026).",
    "uploadDate": "2026-12-10",
    "durationISO": "PT32S",
    "hostPage": "/buyers-or-sellers-market-metro-detroit",
    "transcript": [
      "There's a buyer's market in Metro Detroit.\nJust not where you'd think.",
      "It starts at $2M+.\nHomes over two million dollars.",
      "Homes over $2 million: 11.7 months of supply.\nBalanced is 4 to 6. This is a buyer's market. [Realcomp MLS, 172 for sale, 44 sold, 90 days to Dec 10, 2026]",
      "Homes $300K to $500K: 2.5 months of supply.\nSame metro. Opposite market. [Realcomp MLS, 2,172 for sale, 2,637 sold]",
      "Where sellers hold the cards:\nLivonia 1.6 · Grosse Pointe 1.9 · Plymouth 2.2 · Northville 2.4 months",
      "The exception: Birmingham, 4.7 months.\nNear balanced, while its neighbors run under 4.",
      "Selling over $2M? Price it right on day one.\nBuying up there? You have leverage.",
      "Is your city a buyer's or seller's market?\n27 cities. Live MLS data. Free."
    ]
  },
  {
    "slug": "birmingham-vs-royal-oak",
    "youtubeId": "hat-FyDyoMc",
    "title": "Birmingham vs Royal Oak, MI (2026): Same Road, $418K Apart",
    "description": "Birmingham vs Royal Oak, Michigan: neighbors on Woodward with typical home values about $418K apart ($742K vs $324K, Zillow ZHVI Oct 2026). Price per square foot, home size and school rankings (18th vs 147th of 862 districts) compared.",
    "uploadDate": "2026-12-09",
    "durationISO": "PT33S",
    "hostPage": "/birmingham-vs-royal-oak"
  },
  {
    "slug": "most-exclusive-neighborhoods-oakland-county",
    "youtubeId": "IQCzFBVK55w",
    "title": "Most Exclusive Neighborhoods in Oakland County, MI (2026): It's Not Bloomfield Hills",
    "description": "The most exclusive neighborhoods in Oakland County, Michigan, ranked. Lake Angelus has the county's highest median home value at about $1.05M, ahead of the City of Bloomfield Hills at about $948K (U.S. Census ACS 2020-2024).",
    "uploadDate": "2026-12-08",
    "durationISO": "PT33S",
    "hostPage": "/most-exclusive-neighborhoods-oakland-county"
  },
  {
    "slug": "troy-vs-west-bloomfield",
    "youtubeId": "Vm2k7Xek9xg",
    "title": "Troy vs West Bloomfield, MI (2026): Same Price, Opposite Lives",
    "description": "Troy vs West Bloomfield, Michigan: typical home values only $5,836 apart (Zillow, June 2026), but Troy's school district ranks 3rd in Michigan vs West Bloomfield's 30th (Niche 2026), while West Bloomfield wins on lakes.",
    "uploadDate": "2026-12-07",
    "durationISO": "PT33S",
    "hostPage": "/troy-vs-west-bloomfield"
  },
  {
    "slug": "safest-luxury-communities-near-northville",
    "youtubeId": "vZIgPDUZ3zc",
    "title": "Safest Luxury Communities Near Northville, MI (2026): FBI-Based Data",
    "description": "The City of Northville recorded 1 violent crime in 2024 (about 0.17 per 1,000 residents, NeighborhoodScout). How Northville compares with Lyon Township, Milford and South Lyon, and why you should check the address, not just the city.",
    "uploadDate": "2026-12-04",
    "durationISO": "PT33S",
    "hostPage": "/safest-luxury-communities-near-northville"
  },
  {
    "slug": "selling-a-rental-property-in-michigan",
    "youtubeId": "yaqUTd7rgZg",
    "title": "Selling a Rental Property in Michigan (2026): Tenants, Taxes & the Cash Offer Trap",
    "description": "Before you take a cash offer on a Michigan rental: depreciation recapture at up to 25%, Michigan's 4.25% income tax, what happens to the lease and security deposit, and why two months of vacancy usually costs less than a cash discount.",
    "uploadDate": "2026-12-03",
    "durationISO": "PT33S",
    "hostPage": "/sell-rental-property-michigan",
    "transcript": [
      "Michigan landlords, 2026: Selling a rental house?\nRead this before you take a cash offer.",
      "Depreciation recapture, max rate: 25%\nEven on depreciation you never claimed. [IRS Publications 527 & 544]",
      "Michigan income tax on the gain: 4.25%\nOn top of federal capital gains. [Michigan Treasury, 2026 tax year]",
      "Est. tax on a $260K rental sale: $33.4K\nBought for $150K in 2014. Illustrative example. [Simplified, not tax advice]",
      "Selling with a tenant in Michigan: 01 The lease stays (buyer inherits it)\n02 Month-to-month (1 month notice)",
      "03 Security deposit (transfer + mail notice) · 04 Showings (your lease decides)\n[MCL 554.134 & 554.614, general info, not legal advice]",
      "Before you take a cash offer: 2 months empty beats $55K off.\nMost suburbs still sell in about two months.",
      "Real Estate Market Center: Sell your rental right.\nFull guide: marketcenterrealty.com/sell-rental-property-michigan · Call (248) 568-6081"
    ]
  },
  {
    "slug": "gated-communities-in-michigan",
    "youtubeId": "fRh9e9s_C0A",
    "title": "Gated Communities in Michigan (2026): The Verified Oakland County List",
    "description": "The verified list of guard-gated and gated communities in Oakland County, Michigan, including Turtle Lake and Bellagio, and why not every listing labeled gated actually is.",
    "uploadDate": "2026-12-02",
    "durationISO": "PT33S",
    "hostPage": "/gated-communities-oakland-county",
    "transcript": [
      "Oakland County, Michigan: Behind the gates.\nThe real gated communities, verified.",
      "Turtle Lake, Bloomfield Hills: 37 estate lots\nGuard-gated around a private lake. [On a former 311-acre private estate]",
      "Turtle Lake price range: $8M+\nHomes from about $2M to $8M and up. [Approximate, 2026]",
      "Bellagio, Novi / Northville: 55 estate sites\nHomes up to 10,000+ sq ft. 24-hour guardhouse. [About 73 acres, private roads]",
      "The verified list: 01 Turtle Lake (guard-gated, Bloomfield Hills)\n02 Heron Bay (guard-gated, Upper Long Lake) · 03 Bellagio (guard-gated, Novi / Northville)",
      "04 Rudgate (gated, Bloomfield Hills) · 05 Walnut Brook (gated, Rochester Hills)\n[Gate status verified, 2026]",
      "Insider tip: Not every 'gated' listing is.\nWe verify the gate before you offer.",
      "Real Estate Market Center: Find your gated estate.\nVerified guide: marketcenterrealty.com · Call (248) 568-6081"
    ]
  },
  {
    "slug": "property-tax-uncapping-michigan",
    "youtubeId": "5AzdH62VgsE",
    "title": "Property Tax Uncapping in Michigan (2026): The Seller's Tax Bill Isn't Yours",
    "description": "The year after you buy a Michigan home, taxable value uncaps to 50% of market value. On a $1.25M Bloomfield Hills home that's about $22,499 a year as a primary residence and about $8,362 more as a second home.",
    "uploadDate": "2026-12-01",
    "durationISO": "PT33S",
    "hostPage": "/michigan-property-tax-uncapping-calculator",
    "transcript": [
      "Buying a home in Michigan? The seller's tax bill is not yours.\nMichigan's hidden tax trap, explained.",
      "The year after you buy: 50% of market value becomes your taxable value.\n[It's called uncapping, MCL 211.27a]",
      "While the seller owned it: 2.7% max / yr\nTheir taxable value could only rise this much. [Michigan Treasury, 2026 inflation cap]",
      "Example, $1.25M home, Bloomfield Hills: $22,499 / yr, your uncapped tax as a primary home.\n[City of Bloomfield Hills 2025 millage, 35.9981 mills]",
      "Before you write an offer: 01 Ignore the seller's bill (price ÷ 2 × mills)\n02 Pull the exact millage (city + school district)",
      "03 File Form 2368 (homestead exemption) · 04 File Form 2766 (transfer affidavit)\n[Michigan Treasury, 2026]",
      "Second home or lake house? Add about $8,362 a year.\nNo homestead exemption. Same $1.25M home.",
      "Real Estate Market Center: Know your real tax bill before you offer.\nSend us any address, we'll pull it free. Call (248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "golf-course-homes-oakland-county",
    "youtubeId": "IAWqJjMnEMw",
    "title": "Golf Course Homes in Oakland County, MI (2026): Live on a Championship Course",
    "description": "Golf course homes in Oakland County, Michigan: Oakland Hills Country Club, championship-course communities, and what buyers should know before buying on a fairway.",
    "uploadDate": "2026-11-30",
    "durationISO": "PT33S",
    "hostPage": "/golf-course-homes-oakland-county",
    "transcript": [
      "Oakland County, Michigan: Live on a championship course\nGolf course homes, 2026.",
      "Oakland Hills Country Club: 6 U.S. Opens\nAnd it hosts again in 2034 & 2051. [USGA, announced 2022]",
      "Golf courses in Michigan: 868\nThe 3rd most in America. [National Golf Foundation, 2026]",
      "Fairway frontage premium, up to 28%\nFrom 5% to 28%, depending on the course. [Shultz & Schmitz, Omaha study, 2009]",
      "Where to live on the course: 01 Wabeek (Nicklaus, Bloomfield Twp)\n02 Twin Lakes (27 holes, Oakland Twp)",
      "03 Northville Hills (Arnold Palmer design) · 04 Oakland Hills (Donald Ross, 1916)\n[Nicklaus Design, Golf Digest, Toll Brothers]",
      "Before you buy: Home on the course? Membership is separate.\nAsk about initiation, dues & wait lists.",
      "Real Estate Market Center: Find your fairway home.\nFull guide at marketcenterrealty.com · Call (248) 568-6081"
    ]
  },
  {
    "slug": "richest-neighborhoods-in-detroit",
    "youtubeId": "Cw_E9uAj82o",
    "title": "Richest Neighborhoods in Detroit (2026): Palmer Woods, Boston-Edison & More",
    "description": "Detroit's richest neighborhoods ranked by U.S. Census income data, led by Palmer Woods, with Sherwood Forest, Indian Village and Boston-Edison.",
    "uploadDate": "2026-11-29",
    "durationISO": "PT33S",
    "hostPage": "/richest-neighborhoods-in-detroit",
    "transcript": [
      "Detroit, Michigan, census data: Detroit's richest neighborhoods\nRanked by household income.",
      "#1 Palmer Woods, median household income: $148,533\nTudor estates & a Frank Lloyd Wright house. [U.S. Census ACS 2020-2024]",
      "Palmer Woods area, median home value: $538K\nPricier than 90.7% of Michigan neighborhoods. [NeighborhoodScout, 2026]",
      "Boston-Edison East, median sale price: $630K\nDetroit's highest. Henry Ford once lived here. [Redfin, October 2025]",
      "Top 4 by household income: 01 Palmer Woods $148,533 · 02 Sherwood Forest $113,750\n03 Indian Village $103,506 · 04 Woodbridge $93,380 [U.S. Census ACS 2020-2024]",
      "Before you buy: Historic district? Get approval first.\nExterior changes need city sign-off.",
      "Real Estate Market Center: Find your historic estate.\nFull ranking at marketcenterrealty.com · Call (248) 568-6081"
    ]
  },
  {
    "slug": "birmingham-mi-condos",
    "youtubeId": "ODrkamS5skc",
    "title": "Birmingham MI Condos (2026): What a Downtown Luxury Condo Really Costs",
    "description": "What a downtown Birmingham, Michigan luxury condo really costs in 2026: listing counts, median price and price per square foot, and the buildings buyers ask about.",
    "uploadDate": "2026-11-28",
    "durationISO": "PT33S",
    "hostPage": "/birmingham-condos",
    "transcript": [
      "Birmingham, Michigan, November 2026: A $6 million condo?\nInside Birmingham's luxury condo market.",
      "For sale right now: 57 condos & townhomes in all of Birmingham.\n[Movoto, November 2026]",
      "Median list price: $899K\nPrices run from $129,900 to $6,000,000. [Movoto, November 2026]",
      "Median price per square foot: $365 / sq ft\nFull-service buildings run well above it. [Movoto, November 2026]",
      "The downtown luxury buildings: 01 Brookside Residences (newest, 2020)\n02 The Balmoral (2015, $4M+ penthouse)",
      "03 The Willits (2001, ~100 units) · 04 Birmingham Place (10 stories, 186 units)\n[Building & listing data, 2026]",
      "Insider tip: The 555 & The Pearl? Rentals.\nNot every downtown tower is for sale.",
      "Real Estate Market Center: Find your Birmingham condo.\nFull guide: marketcenterrealty.com/birmingham-condos · Call (248) 568-6081"
    ]
  },
  {
    "slug": "west-bloomfield-vs-bloomfield-hills",
    "youtubeId": "hkycNn-wRis",
    "title": "West Bloomfield vs Bloomfield Hills (2026): They're NOT the Same Place",
    "description": "West Bloomfield vs Bloomfield Hills, Michigan: home values, school districts, and why the two are so often confused. Sourced 2026 data.",
    "uploadDate": "2026-11-27",
    "durationISO": "PT33S",
    "hostPage": "/west-bloomfield-vs-bloomfield-hills",
    "transcript": [
      "Metro Detroit's most-confused suburbs: West Bloomfield vs. Bloomfield Hills\nThey're not the same place.",
      "Population: West Bloomfield 65,888 · Bloomfield Hills 4,460\nA lake township vs. a tiny estate city. [2020 U.S. Census]",
      "Typical home value: West Bloomfield $467K · Bloomfield Hills $691K\nAbout a $224K gap. [Zillow Home Value Index, June 2026]",
      "Median days on market: West Bloomfield 18 days · Bloomfield Hills 40 days\nEstates take longer to sell. [Redfin, 3 months ending May 2026]",
      "School district rank in Michigan: West Bloomfield #30 · Bloomfield Hills #7\nBoth strong. One is top ten. [Niche 2026, 538 Michigan districts]",
      "So which one? Want lakes? → West Bloomfield\nWant acreage? → Bloomfield Hills",
      "Real Estate Market Center: Lakes or estates? We sell both.\nFull sourced comparison at marketcenterrealty.com · Call (248) 568-6081"
    ]
  },
  {
    "slug": "best-suburbs-of-detroit-to-invest-in",
    "youtubeId": "za7EJpR8Zzg",
    "title": "Best Suburbs of Detroit to Invest In (2026), Ranked",
    "description": "Where to invest in Metro Detroit real estate in 2026: Macomb Township (growth), Pontiac (the region's only cash-flow market), Orion Township (GM's $4B plant), and Auburn Hills (student rentals) — plus the property-tax uncapping trap.",
    "uploadDate": "2026-11-24",
    "durationISO": "PT28S",
    "hostPage": "/best-metro-detroit-suburbs-to-invest",
    "transcript": [
      "Metro Detroit, 2026: Where to invest in real estate",
      "The growth play: +15% growth\nMacomb Township, fastest-growing [Census, 2010s]",
      "The cash-flow play: ~1% rule\nPontiac, ~$135K + downtown turnaround. The region's only cash-flow market.",
      "The jobs catalyst: $4B\nOrion Twp, GM plant reinvestment. ~2,350 new jobs.",
      "The student-rental play: Auburn Hills, rent by the room\nOakland University, 15,800 students",
      "Thinking of investing? Find your deal. Free investor strategy call.\nReal Estate Market Center · (248) 568-6081"
    ]
  },
  {
    "slug": "michigan-fha-loans",
    "youtubeId": "Pv_N9sNRd8E",
    "title": "Michigan FHA Loans 2026: You Don't Need 20% Down to Buy a Home",
    "description": "The 20%-down myth, busted: FHA 3.5% down, conventional as little as 3%, VA & USDA 0% if eligible, plus up to $10,000 in MSHDA down-payment assistance in Michigan.",
    "uploadDate": "2026-11-21",
    "durationISO": "PT28S",
    "hostPage": "/michigan-home-loans",
    "transcript": [
      "Metro Detroit, 2026: You don't need 20% down to buy a home",
      "FHA loan: 3.5% down\nCredit from 580 [Michigan, 2026]",
      "Conventional loan: 3% down\nWith stronger credit. PMI drops off later.",
      "VA & USDA loans: $0 down\nVeterans · eligible rural areas [If you qualify]",
      "Plus Michigan help: $10,000 toward your down payment (MSHDA)\n0% · deferred · 640 credit",
      "Stop renting: See what you qualify for. Free, no credit pull.\nReal Estate Market Center · (248) 568-6081"
    ]
  },
  {
    "slug": "safest-suburbs-of-detroit",
    "youtubeId": "qH-xZEBrIUA",
    "title": "Safest Suburbs of Detroit (2026), Ranked by FBI Data",
    "description": "The safest suburbs in Metro Detroit ranked by FBI-sourced crime data: Oakland Township (#2 safest in Michigan), Grosse Ile, Milford, South Lyon, Berkley, plus how Novi, Rochester Hills, and Troy rate.",
    "uploadDate": "2026-11-18",
    "durationISO": "PT28S",
    "hostPage": "/safest-suburbs-metro-detroit",
    "transcript": [
      "Metro Detroit, 2026: The safest suburbs, ranked",
      "#2 safest in Michigan: 0.3/1,000 violent crime, Oakland Township\n[SafeWise 2026, FBI data]",
      "Also among MI's safest: Milford · South Lyon · Berkley · Grosse Ile\n[Top-10 safest, SafeWise 2026]",
      "Novi: Safer than 69% of U.S. cities\n[NeighborhoodScout, 2024 FBI data]",
      "Rochester Hills · Troy: Among the safest big suburbs\n[NeighborhoodScout 2024, Niche]",
      "Moving to Metro Detroit? Find your safe suburb. Free relocation help.\nReal Estate Market Center · (248) 568-6081"
    ]
  },
  {
    "slug": "rent-vs-buy-metro-detroit",
    "youtubeId": "0fz6c6KoXfY",
    "title": "Rent vs Buy in Metro Detroit (2026): Is Renting Costing You $76,000?",
    "description": "The real 5-year math on renting vs. buying in Metro Detroit: renting ~$1,700/mo leaves $0 equity (~$110K paid), while buying a $280K home builds ~$76,000 in equity (10% down, 6.9% rate, ~4%/yr appreciation).",
    "uploadDate": "2026-11-16",
    "durationISO": "PT28S",
    "hostPage": "/rent-vs-buy-calculator",
    "transcript": [
      "Metro Detroit, 2026: Rent or buy? Here's the real math",
      "If you rent: $0 equity\n$1,700/mo builds nothing [Estimate, Metro Detroit 2-bed]",
      "5 years of renting: $110,000 paid to your landlord, gone\n[$1,700/mo + ~4%/yr increases]",
      "If you buy a $280K home: $76,000 in equity after 5 years\n[10% down, 6.9% rate, ~4%/yr appreciation]",
      "The 5-year difference: Buyers come out ~$76K ahead",
      "Run your own number: Rent vs. buy in 60 seconds. Free rent-vs-buy calculator.\nReal Estate Market Center · (248) 568-6081"
    ]
  },
  {
    "slug": "how-much-house-can-i-afford-michigan",
    "youtubeId": "R0uuX06X_bM",
    "title": "How Much House Can I Afford in Michigan? Salary Needed (2026)",
    "description": "The income you need to buy a home in Metro Detroit in 2026 by price tier — $250K home ~$73K/yr, $400K ~$115K, $500K ~$142K, $750K ~$211K (20% down, ~6.9% rate, ~28% of income).",
    "uploadDate": "2026-11-14",
    "durationISO": "PT28S",
    "hostPage": "/home-affordability-calculator",
    "transcript": [
      "Metro Detroit, 2026: What salary do you need to buy a home here?",
      "Income needed: $73,000/yr to buy a $250,000 home\n[20% down, 6.9% rate, 28% of income]",
      "Income needed: $115,000/yr to buy a $400,000 home\n[20% down, 6.9% rate, 28% of income]",
      "Income needed: $142,000/yr to buy a $500,000 home\n[20% down, 6.9% rate, 28% of income]",
      "Income needed: $211,000/yr to buy a $750,000 home\n[20% down, 6.9% rate, 28% of income]",
      "Your number is different: Find yours in 60 seconds. Free affordability calculator.\nReal Estate Market Center · (248) 568-6081"
    ]
  },
  {
    "slug": "best-lakes-near-detroit-to-buy-a-home-on",
    "youtubeId": "qfIei6K0OeE",
    "title": "Best Lakes Near Detroit to Buy a Home On (2026): Oakland County Lakefront",
    "description": "An insider shortlist of Oakland County's best lakes to buy a home on — Cass, Orchard, Pine, Walnut, and Lake Angelus — plus the all-sports vs. no-wake rule that drives lakefront prices.",
    "uploadDate": "2026-11-13",
    "durationISO": "PT58S",
    "hostPage": "/oakland-county-lakefront-homes",
    "transcript": [
      "Metro Detroit lakefront, 2026: The only lakes I'd buy on\nAn insider's shortlist near Detroit",
      "Oakland County has 400+ lakes. The one you pick changes everything —\nthe price, the lifestyle, and whether you can even put a boat on it.",
      "First rule: All-sports vs. no-wake. All-sports = no horsepower limit\n(powerboats, skiing, jet skis). It carries the biggest premium and the most demand.",
      "So here are the lakes I'd actually buy on",
      "The biggest & deepest: Cass Lake. 1,280 acres, 123 ft deep —\nthe county's largest, all-sports, with the widest range of high-end homes.",
      "The prestige address: Orchard Lake. 795 acres, all-sports, ringed by estates\nand the Orchard Lake Country Club. Typical home value near $1M.",
      "The private one: Pine Lake. Private, all-sports, West Bloomfield —\na century-old country club, tightly held, and often sold off-market.",
      "The quiet trophies: Walnut Lake & Lake Angelus. Walnut is prized for water clarity.\nLake Angelus is its own tiny city — the highest home values in Oakland County.",
      "What sets the price: Lake type (all-sports wins), depth & clarity,\nand true frontage vs. shared access.",
      "The best lakefront rarely hits Zillow — it sells off-market.",
      "Real Estate Market Center: Find your lake. Off-market lakefront access.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "michigan-closing-costs",
    "youtubeId": "09UaTH0re18",
    "title": "How Much Are Closing Costs in Michigan? Who Pays What (2026)",
    "description": "What closing costs really run in Michigan and who customarily pays — the 0.86% transfer tax ($8.60 per $1,000), ~4% seller totals, 2–5% buyer totals, and a transfer-tax refund tip for sellers.",
    "uploadDate": "2026-11-12",
    "durationISO": "PT58S",
    "hostPage": "/michigan-closing-costs",
    "transcript": [
      "Metro Detroit, 2026: Michigan closing costs\nWho pays what — and the real numbers",
      "Closing costs catch a lot of buyers and sellers off guard.\nHere's what they really run in Michigan — and who customarily pays.",
      "First, the big one: Transfer tax 0.86% of the sale price —\ncustomarily seller-paid",
      "$8.60 per $1,000. On a $400,000 sale, that's about $3,440 —\na state tax (0.75%) plus a county tax (0.11%).",
      "Sellers typically pay about 4% of the price. Transfer tax + owner's title insurance\n(~0.4%) + prorated property taxes — plus a negotiable commission.",
      "Buyers typically pay 2%–5% of the price. Lender/origination fees, appraisal,\ninspection, the lender's title policy, recording fees, and prepaid escrows.",
      "Common buyer line items: Appraisal $300–$600 · Inspection $300–$500 ·\nOrigination ~0.5%–1% of the loan",
      "Seller money-saver: Selling for less than you paid? You may be able to refund\nthe state portion of the transfer tax. Ask your title company.",
      "Want your exact bottom line before you list or buy?",
      "Real Estate Market Center: Know your real numbers. Free net-proceeds calculator.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "michigan-down-payment-assistance",
    "youtubeId": "PsJYIqm-LU0",
    "title": "Michigan Down Payment Assistance 2026: $10,000 for First-Time Buyers",
    "description": "Michigan first-time buyers can get up to $10,000 toward a down payment through MSHDA's MI 10K DPA — a 0% loan. Here are the four requirements and how to check if you qualify.",
    "uploadDate": "2026-11-11",
    "durationISO": "PT54S",
    "hostPage": "/michigan-down-payment-assistance",
    "transcript": [
      "Michigan first-time buyers, 2026: $10,000 toward your down payment",
      "Buying your first home in Michigan? You may need less cash than you think.\nMSHDA's MI 10K DPA helps with up to $10,000.",
      "The big question: Do you qualify?",
      "To qualify, 1 of 4: You're a first-time buyer\nYou haven't owned a home in the last 3 years",
      "To qualify, 2 of 4: Credit around 640+\nThe MSHDA MI Home Loan minimum",
      "To qualify, 3 of 4: Income within the limits\nUp to about $146,720, depending on household size & area",
      "To qualify, 4 of 4: Home price under $566,355\nThe 2026 purchase-price cap",
      "If that's you: $10,000 toward your down payment & closing costs",
      "0% interest. No monthly payment.\nYou repay it only when you sell, refinance, or pay off the home.",
      "Not sure? It's a free 60-second check — no signup, no credit pull.",
      "Real Estate Market Center: See if you qualify. Free eligibility check.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "michigan-seller-disclosure-form",
    "youtubeId": "yk090_Ls3VY",
    "title": "Michigan Seller Disclosure Form: What You MUST Disclose (2026)",
    "description": "Michigan requires a Seller's Disclosure Statement on almost every home sale. Here's what you legally have to tell buyers — systems, structure, environmental issues, and lead paint.",
    "uploadDate": "2026-11-10",
    "durationISO": "PT58S",
    "hostPage": "/michigan-seller-disclosure-requirements",
    "transcript": [
      "Selling in Michigan, 2026: What you must disclose",
      "Michigan law requires a Seller's Disclosure Statement on almost every home sale.\nHere's what you legally have to tell buyers.",
      "You must disclose: Systems & appliances\nHeating, cooling, plumbing, electrical, well & septic",
      "You must disclose: The structure\nRoof, foundation, basement leaks & past repairs",
      "You must disclose: Environmental\nFlooding, water in the basement, radon, asbestos",
      "You must disclose: Legal & boundary\nEasements, encroachments, assessments, zoning",
      "You must disclose: Lead-based paint\nRequired on every home built before 1978",
      "You disclose what you know — in good faith.\nYou can't choose not to know.",
      "Common myth: Selling \"as-is\" does not remove the disclosure requirement in Michigan.",
      "Knowingly hiding a defect = lawsuits after closing.\nDisclosing honestly protects you.",
      "Real Estate Market Center: Selling in Metro Detroit? We'll help you sell right.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "richest-most-expensive-suburbs-of-detroit",
    "youtubeId": "ThbHeBSPGrY",
    "title": "Richest & Most Expensive Suburbs of Detroit (2026), Ranked",
    "description": "A ranked look at Metro Detroit's most expensive and prestigious communities for 2026 — Bloomfield Hills, Franklin, Birmingham, Orchard Lake, Grosse Pointe and more.",
    "uploadDate": "2026-11-09",
    "durationISO": "PT1M1S",
    "hostPage": "/most-expensive-neighborhoods-metro-detroit",
    "transcript": [
      "Metro Detroit, 2026: The Most Expensive Communities",
      "Where the region's wealth actually lives — ranked by prestige and price.",
      "Most expensive, Metro Detroit: #8 Northville\nHistoric walkable downtown, ringed by luxury subdivisions",
      "Most expensive, Metro Detroit: #7 Huntington Woods\nThe \"city of homes\" — compact, affluent, architectural",
      "Most expensive, Metro Detroit: #6 Rochester & Oakland Twp.\nEstate subdivisions and rolling land near Stony Creek",
      "Most expensive, Metro Detroit: #5 Grosse Pointe Shores & Farms\nHistoric old-money estates along Lake St. Clair",
      "Most expensive, Metro Detroit: #4 Orchard Lake Village\nA tiny lakefront enclave wrapped around a country club",
      "Most expensive, Metro Detroit: #3 Birmingham\nThe walkable luxury capital — Quarton Lake, Old Woodward",
      "Most expensive, Metro Detroit: #2 Franklin Village\nA rural-luxury estate enclave minutes from Birmingham",
      "Most expensive, Metro Detroit: #1 Bloomfield Hills\nMichigan's most expensive city — gated estates, Cranbrook",
      "The method: Ranked by prestige and price.\nTypical values: Zillow Home Value Index, 2026.",
      "Real Estate Market Center: Buying or selling at the top? Talk to a Luxury Specialist.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "best-suburbs-of-detroit",
    "youtubeId": "6NQJ6a5-6sg",
    "title": "Best Suburbs of Detroit (2026): Detroit Suburbs Ranked",
    "description": "A ranked guide to Metro Detroit's best suburbs for 2026 — Troy, Rochester Hills, Birmingham, Sterling Heights, West Bloomfield, Bloomfield Hills and Warren — with typical home values and growth.",
    "uploadDate": "2026-11-07",
    "durationISO": "PT58S",
    "hostPage": "/best-metro-detroit-suburbs",
    "transcript": [
      "Metro Detroit, 2026: Best suburbs",
      "Ranked on home values, growth and lifestyle —\nhere are Metro Detroit's top 7 suburbs for 2026.",
      "Ranked, 2026: #7 Warren\n$204,491 typical home · +1.7%/yr · Macomb",
      "Ranked, 2026: #6 Bloomfield Hills\n$690,654 typical home · +4.9%/yr · Oakland",
      "Ranked, 2026: #5 West Bloomfield\n$466,635 typical home · +3.0%/yr · Oakland",
      "Ranked, 2026: #4 Sterling Heights\n$315,750 typical home · +2.4%/yr · Macomb",
      "Ranked, 2026: #3 Birmingham\n$757,616 typical home · +6.4%/yr · Oakland",
      "Ranked, 2026: #2 Rochester Hills\n$480,334 typical home · +3.6%/yr · Oakland",
      "Ranked, 2026: #1 Troy\n$472,471 typical home · +2.6%/yr · Oakland",
      "The data: Home values: Zillow Home Value Index, June 2026.\nFull ranking & the numbers at marketcenterrealty.com",
      "Real Estate Market Center: Thinking of a move to the suburbs? Free valuation.\n(248) 568-6081 · marketcenterrealty.com"
    ]
  },
  {
    "slug": "how-much-is-my-home-worth-metro-detroit",
    "youtubeId": "LFyQ7gqrmFU",
    "title": "How Much Is My Home Worth in Metro Detroit? (2026 Pricing Guide)",
    "description": "How to price a home in Metro Detroit in 2026: comparable sales, condition, and the mistakes that leave money on the table.",
    "uploadDate": "2026-11-06",
    "durationISO": "PT1M30S",
    "hostPage": "/sell-your-home-metro-detroit"
  },
  {
    "slug": "best-school-districts-metro-detroit",
    "youtubeId": "jSdJChx-0g4",
    "title": "Best School Districts in Metro Detroit (2026), Ranked",
    "description": "The top-ranked Metro Detroit school districts for 2026 (Niche) — Troy, Rochester, Bloomfield Hills, Birmingham and more — and what they mean if you're buying a home.",
    "uploadDate": "2026-11-06",
    "durationISO": "PT1M15S",
    "hostPage": "/best-school-districts-metro-detroit"
  }
];

export function getVideo(slug: string): SiteVideo | undefined {
  return videos.find((v) => v.slug === slug);
}

export function getVideoByYoutubeId(id: string): SiteVideo | undefined {
  return videos.find((v) => v.youtubeId === id);
}

/** ISO 8601 duration (PT#H#M#S) to whole seconds, for the video sitemap. */
export function durationSeconds(iso: string): number {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

/** Pad a date-only value to noon Eastern so Google gets a timezone. */
export function videoDateTime(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00-05:00` : value;
}
