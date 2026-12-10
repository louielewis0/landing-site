/**
 * Metro Detroit "buyer's or seller's market" meter: shared types, verdict
 * logic, and a dated snapshot used whenever the live Realcomp aggregates are
 * unavailable (local builds without credentials, or an API hiccup).
 *
 * Months of supply = homes for sale now / (homes sold in the last 90 days / 3).
 * Economists put a balanced market at roughly 4 to 6 months (Redfin cites
 * 4-5 and ~6; NAHB says 5-6), so under 4 reads as a seller's market, 4 to 6
 * as near balanced, over 6 as a buyer's market. Prices are AVERAGES (Realcomp aggregates), not medians.
 *
 * "City" means the Realcomp mailing city (PostalCity), which can cover more
 * than the municipality (e.g. Bloomfield Hills includes much of Bloomfield
 * Township). Shared with the client meter, so no server-only imports here.
 */

export type MeterRow = {
  city: string;
  active: number; // active residential listings now
  pending: number; // pending sales now
  sold90: number; // closed sales, last 90 days
  mos: number; // months of supply
  avgSold: number; // average close price, last 90 days
  stl: number; // average close price / average final list price, %
  dom: number; // average days on market of the homes that sold
};

export type TierRow = {
  label: string;
  lo: number;
  active: number;
  sold90: number;
  mos: number;
  stl: number;
  dom: number;
};

export type MarketMeterData = {
  asOf: string; // ISO date computed
  windowStart: string; // ISO date the 90-day sold window starts
  live: boolean; // true = computed from the live feed this cycle
  metro: Omit<MeterRow, "city" | "pending">;
  cities: MeterRow[]; // sorted tightest (lowest months of supply) first
  tiers: TierRow[];
};

export type Verdict = "seller" | "balanced" | "buyer";

export function verdictFor(mos: number): Verdict {
  if (mos < 4) return "seller";
  if (mos <= 6) return "balanced";
  return "buyer";
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  seller: "Seller\u2019s market",
  balanced: "Near balanced",
  buyer: "Buyer\u2019s market",
};

/** Realcomp-computed snapshot, Dec 10 2026 (sold window Sep 11 to Dec 10). */
export const MARKET_METER_SNAPSHOT: MarketMeterData = {
  "asOf": "2026-12-10",
  "windowStart": "2026-09-11",
  "live": false,
  "metro": {
    "active": 10817,
    "sold90": 9684,
    "mos": 3.4,
    "stl": 98.2,
    "dom": 30,
    "avgSold": 342857
  },
  "cities": [
    {
      "city": "Livonia",
      "active": 153,
      "pending": 92,
      "sold90": 294,
      "mos": 1.6,
      "avgSold": 321456,
      "stl": 99.7,
      "dom": 21
    },
    {
      "city": "Grosse Pointe",
      "active": 67,
      "pending": 37,
      "sold90": 106,
      "mos": 1.9,
      "avgSold": 535621,
      "stl": 98.9,
      "dom": 25
    },
    {
      "city": "Plymouth",
      "active": 84,
      "pending": 30,
      "sold90": 115,
      "mos": 2.2,
      "avgSold": 543502,
      "stl": 100,
      "dom": 27
    },
    {
      "city": "Rochester",
      "active": 59,
      "pending": 22,
      "sold90": 78,
      "mos": 2.3,
      "avgSold": 655433,
      "stl": 97.6,
      "dom": 30
    },
    {
      "city": "Northville",
      "active": 133,
      "pending": 39,
      "sold90": 164,
      "mos": 2.4,
      "avgSold": 714292,
      "stl": 97.2,
      "dom": 37
    },
    {
      "city": "Sterling Heights",
      "active": 238,
      "pending": 82,
      "sold90": 299,
      "mos": 2.4,
      "avgSold": 320172,
      "stl": 99,
      "dom": 22
    },
    {
      "city": "Canton",
      "active": 178,
      "pending": 51,
      "sold90": 216,
      "mos": 2.5,
      "avgSold": 437811,
      "stl": 99.3,
      "dom": 29
    },
    {
      "city": "Madison Heights",
      "active": 66,
      "pending": 20,
      "sold90": 76,
      "mos": 2.6,
      "avgSold": 214967,
      "stl": 97.9,
      "dom": 38
    },
    {
      "city": "Novi",
      "active": 111,
      "pending": 29,
      "sold90": 123,
      "mos": 2.7,
      "avgSold": 533221,
      "stl": 98.6,
      "dom": 27
    },
    {
      "city": "Clarkston",
      "active": 117,
      "pending": 32,
      "sold90": 132,
      "mos": 2.7,
      "avgSold": 462475,
      "stl": 98.7,
      "dom": 25
    },
    {
      "city": "Troy",
      "active": 175,
      "pending": 55,
      "sold90": 183,
      "mos": 2.9,
      "avgSold": 483607,
      "stl": 98.3,
      "dom": 27
    },
    {
      "city": "Shelby Township",
      "active": 175,
      "pending": 61,
      "sold90": 183,
      "mos": 2.9,
      "avgSold": 446808,
      "stl": 99.1,
      "dom": 31
    },
    {
      "city": "Auburn Hills",
      "active": 41,
      "pending": 10,
      "sold90": 42,
      "mos": 2.9,
      "avgSold": 336232,
      "stl": 98.3,
      "dom": 26
    },
    {
      "city": "Rochester Hills",
      "active": 165,
      "pending": 39,
      "sold90": 166,
      "mos": 3,
      "avgSold": 485073,
      "stl": 98.1,
      "dom": 32
    },
    {
      "city": "West Bloomfield",
      "active": 186,
      "pending": 53,
      "sold90": 183,
      "mos": 3,
      "avgSold": 505560,
      "stl": 96.9,
      "dom": 31
    },
    {
      "city": "Farmington Hills",
      "active": 142,
      "pending": 56,
      "sold90": 142,
      "mos": 3,
      "avgSold": 387911,
      "stl": 98.9,
      "dom": 23
    },
    {
      "city": "Clinton Township",
      "active": 247,
      "pending": 81,
      "sold90": 250,
      "mos": 3,
      "avgSold": 267869,
      "stl": 99,
      "dom": 26
    },
    {
      "city": "Royal Oak",
      "active": 250,
      "pending": 54,
      "sold90": 231,
      "mos": 3.2,
      "avgSold": 382499,
      "stl": 98.3,
      "dom": 28
    },
    {
      "city": "Lake Orion",
      "active": 112,
      "pending": 33,
      "sold90": 105,
      "mos": 3.2,
      "avgSold": 413111,
      "stl": 99.1,
      "dom": 27
    },
    {
      "city": "Bloomfield Hills",
      "active": 182,
      "pending": 35,
      "sold90": 165,
      "mos": 3.3,
      "avgSold": 848297,
      "stl": 95.9,
      "dom": 33
    },
    {
      "city": "Macomb",
      "active": 249,
      "pending": 94,
      "sold90": 224,
      "mos": 3.3,
      "avgSold": 464749,
      "stl": 98.5,
      "dom": 29
    },
    {
      "city": "Commerce Township",
      "active": 94,
      "pending": 30,
      "sold90": 86,
      "mos": 3.3,
      "avgSold": 513209,
      "stl": 98.4,
      "dom": 26
    },
    {
      "city": "Warren",
      "active": 441,
      "pending": 124,
      "sold90": 373,
      "mos": 3.5,
      "avgSold": 206222,
      "stl": 98.1,
      "dom": 26
    },
    {
      "city": "Ferndale",
      "active": 104,
      "pending": 19,
      "sold90": 88,
      "mos": 3.5,
      "avgSold": 272662,
      "stl": 98.2,
      "dom": 31
    },
    {
      "city": "Birmingham",
      "active": 146,
      "pending": 20,
      "sold90": 93,
      "mos": 4.7,
      "avgSold": 1141735,
      "stl": 96.6,
      "dom": 38
    },
    {
      "city": "Southfield",
      "active": 206,
      "pending": 53,
      "sold90": 120,
      "mos": 5.2,
      "avgSold": 270842,
      "stl": 98.9,
      "dom": 29
    },
    {
      "city": "Detroit",
      "active": 2620,
      "pending": 680,
      "sold90": 1065,
      "mos": 7.4,
      "avgSold": 137404,
      "stl": 96.4,
      "dom": 49
    }
  ],
  "tiers": [
    {
      "label": "Under $300K",
      "lo": 0,
      "active": 6645,
      "sold90": 5329,
      "mos": 3.7,
      "stl": 97.8,
      "dom": 33
    },
    {
      "label": "$300K\u2013$500K",
      "lo": 300000,
      "active": 2173,
      "sold90": 2636,
      "mos": 2.5,
      "stl": 99,
      "dom": 25
    },
    {
      "label": "$500K\u2013$750K",
      "lo": 500000,
      "active": 1100,
      "sold90": 1138,
      "mos": 2.9,
      "stl": 98.9,
      "dom": 28
    },
    {
      "label": "$750K\u2013$1M",
      "lo": 750000,
      "active": 408,
      "sold90": 332,
      "mos": 3.7,
      "stl": 98,
      "dom": 34
    },
    {
      "label": "$1M\u2013$2M",
      "lo": 1000000,
      "active": 319,
      "sold90": 205,
      "mos": 4.7,
      "stl": 96.7,
      "dom": 45
    },
    {
      "label": "$2M+",
      "lo": 2000000,
      "active": 172,
      "sold90": 44,
      "mos": 11.7,
      "stl": 95.2,
      "dom": 57
    }
  ]
};
