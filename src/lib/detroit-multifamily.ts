/**
 * Detroit-area duplex & small multifamily snapshot (Realcomp MLS "ResidentialIncome"
 * aggregates), pulled 2026-12-11. Sold window = the 12 months to Dec 11, 2026.
 * Prices are AVERAGES. "Sale-to-list" = sum of sold prices / sum of final list
 * prices of the homes that sold. Months of supply = active / (12-mo sales / 12).
 * HUD columns are FY2026 Small Area Fair Market Rents (Detroit-Warren-Livonia
 * HUD Metro FMR Area), which every voucher program in the area uses by ZIP.
 * Neighborhood labels are approximate (ZIPs cross neighborhood lines).
 */

export type MfCity = {
  city: string; active: number; sold12: number; sold90: number; soldAvg: number; soldPerUnit: number;
  askAvg: number; askPerUnit: number; stl: number; dom: number; mos: number | null;
  duplexSold12: number; duplexSoldAvg: number; duplexActive: number; duplexAskAvg: number;
};
export type MfZip = {
  zip: string; area: string; sold: number; avgSold: number; stl: number; dom: number;
  active: number; avgAsk: number; fmr2: number; fmr3: number;
};

export const MF_AS_OF = "2026-12-11";
export const MF_CITIES: MfCity[] = [
 {
  "city": "Detroit",
  "active": 488,
  "sold12": 526,
  "sold90": 94,
  "soldAvg": 150943,
  "soldPerUnit": 54122,
  "askAvg": 283231,
  "askPerUnit": 69595,
  "stl": 91.7,
  "dom": 66,
  "mos": 11.1,
  "duplexSold12": 443,
  "duplexSoldAvg": 128628,
  "duplexActive": 366,
  "duplexAskAvg": 150906
 },
 {
  "city": "Hamtramck",
  "active": 12,
  "sold12": 32,
  "sold90": 7,
  "soldAvg": 244394,
  "soldPerUnit": 107132,
  "askAvg": 291467,
  "askPerUnit": 105988,
  "stl": 95.5,
  "dom": 29,
  "mos": 4.5,
  "duplexSold12": 24,
  "duplexSoldAvg": 220296,
  "duplexActive": 7,
  "duplexAskAvg": 248414
 },
 {
  "city": "Dearborn",
  "active": 4,
  "sold12": 23,
  "sold90": 4,
  "soldAvg": 301604,
  "soldPerUnit": 136018,
  "askAvg": 347400,
  "askPerUnit": 173700,
  "stl": 97.7,
  "dom": 31,
  "mos": 2.1,
  "duplexSold12": 21,
  "duplexSoldAvg": 291281,
  "duplexActive": 4,
  "duplexAskAvg": 347400
 },
 {
  "city": "Grosse Pointe Park",
  "active": 9,
  "sold12": 13,
  "sold90": 1,
  "soldAvg": 442915,
  "soldPerUnit": 213256,
  "askAvg": 456311,
  "askPerUnit": 157954,
  "stl": 96.7,
  "dom": 27,
  "mos": 8.3,
  "duplexSold12": 12,
  "duplexSoldAvg": 429408,
  "duplexActive": 5,
  "duplexAskAvg": 387960
 },
 {
  "city": "Grosse Pointe (city)",
  "active": 1,
  "sold12": 23,
  "sold90": 4,
  "soldAvg": 573822,
  "soldPerUnit": 196984,
  "askAvg": 399900,
  "askPerUnit": 199950,
  "stl": 98,
  "dom": 47,
  "mos": 0.5,
  "duplexSold12": 20,
  "duplexSoldAvg": 396820,
  "duplexActive": 1,
  "duplexAskAvg": 399900
 },
 {
  "city": "Royal Oak",
  "active": 11,
  "sold12": 20,
  "sold90": 6,
  "soldAvg": 548990,
  "soldPerUnit": 186098,
  "askAvg": 508309,
  "askPerUnit": 207089,
  "stl": 95.3,
  "dom": 33,
  "mos": 6.6,
  "duplexSold12": 12,
  "duplexSoldAvg": 366150,
  "duplexActive": 7,
  "duplexAskAvg": 419229
 },
 {
  "city": "Pontiac",
  "active": 9,
  "sold12": 19,
  "sold90": 3,
  "soldAvg": 204978,
  "soldPerUnit": 62816,
  "askAvg": 627200,
  "askPerUnit": 91045,
  "stl": 89.2,
  "dom": 40,
  "mos": 5.7,
  "duplexSold12": 6,
  "duplexSoldAvg": 179483,
  "duplexActive": 4,
  "duplexAskAvg": 198725
 },
 {
  "city": "Wyandotte",
  "active": 1,
  "sold12": 18,
  "sold90": 6,
  "soldAvg": 202248,
  "soldPerUnit": 88792,
  "askAvg": 697900,
  "askPerUnit": 63445,
  "stl": 89,
  "dom": 32,
  "mos": 0.7,
  "duplexSold12": 16,
  "duplexSoldAvg": 185716,
  "duplexActive": 0,
  "duplexAskAvg": 0
 },
 {
  "city": "Ferndale",
  "active": 6,
  "sold12": 15,
  "sold90": 3,
  "soldAvg": 389133,
  "soldPerUnit": 142366,
  "askAvg": 393075,
  "askPerUnit": 157230,
  "stl": 95.2,
  "dom": 38,
  "mos": 4.8,
  "duplexSold12": 10,
  "duplexSoldAvg": 305150,
  "duplexActive": 4,
  "duplexAskAvg": 222613
 },
 {
  "city": "Lincoln Park",
  "active": 10,
  "sold12": 14,
  "sold90": 4,
  "soldAvg": 197847,
  "soldPerUnit": 76940,
  "askAvg": 368130,
  "askPerUnit": 92033,
  "stl": 98.9,
  "dom": 23,
  "mos": 8.6,
  "duplexSold12": 7,
  "duplexSoldAvg": 154450,
  "duplexActive": 6,
  "duplexAskAvg": 204450
 },
 {
  "city": "Highland Park",
  "active": 11,
  "sold12": 8,
  "sold90": 3,
  "soldAvg": 145413,
  "soldPerUnit": 58165,
  "askAvg": 107954,
  "askPerUnit": 49479,
  "stl": 98.9,
  "dom": 71,
  "mos": 16.5,
  "duplexSold12": 6,
  "duplexSoldAvg": 144717,
  "duplexActive": 10,
  "duplexAskAvg": 104750
 },
 {
  "city": "Mount Clemens",
  "active": 4,
  "sold12": 9,
  "sold90": 4,
  "soldAvg": 238278,
  "soldPerUnit": 93239,
  "askAvg": 222825,
  "askPerUnit": 74275,
  "stl": 97.2,
  "dom": 87,
  "mos": 5.3,
  "duplexSold12": 5,
  "duplexSoldAvg": 244100,
  "duplexActive": 2,
  "duplexAskAvg": 223250
 },
 {
  "city": "Westland",
  "active": 2,
  "sold12": 9,
  "sold90": 4,
  "soldAvg": 190222,
  "soldPerUnit": 85600,
  "askAvg": 264500,
  "askPerUnit": 88167,
  "stl": 98.4,
  "dom": 8,
  "mos": 2.7,
  "duplexSold12": 8,
  "duplexSoldAvg": 174000,
  "duplexActive": 1,
  "duplexAskAvg": 210000
 },
 {
  "city": "Warren",
  "active": 6,
  "sold12": 7,
  "sold90": 2,
  "soldAvg": 135571,
  "soldPerUnit": 67786,
  "askAvg": 656596,
  "askPerUnit": 106475,
  "stl": 91.7,
  "dom": 19,
  "mos": 10.3,
  "duplexSold12": 7,
  "duplexSoldAvg": 135571,
  "duplexActive": 3,
  "duplexAskAvg": 306592
 }
];
export const DETROIT_DUPLEX_ZIPS: MfZip[] = [
 {
  "zip": "48238",
  "area": "Northwest side",
  "sold": 70,
  "avgSold": 102899,
  "stl": 95.3,
  "dom": 58,
  "active": 59,
  "avgAsk": 115842,
  "fmr2": 1160,
  "fmr3": 1420
 },
 {
  "zip": "48206",
  "area": "Boston-Edison / Virginia Park area",
  "sold": 62,
  "avgSold": 112877,
  "stl": 90.4,
  "dom": 74,
  "active": 56,
  "avgAsk": 164659,
  "fmr2": 1110,
  "fmr3": 1360
 },
 {
  "zip": "48204",
  "area": "West side",
  "sold": 37,
  "avgSold": 94951,
  "stl": 90.5,
  "dom": 71,
  "active": 46,
  "avgAsk": 118296,
  "fmr2": 1200,
  "fmr3": 1470
 },
 {
  "zip": "48224",
  "area": "East English Village / Morningside",
  "sold": 36,
  "avgSold": 126817,
  "stl": 96.4,
  "dom": 50,
  "active": 25,
  "avgAsk": 155296,
  "fmr2": 1360,
  "fmr3": 1660
 },
 {
  "zip": "48227",
  "area": "Grandmont-Rosedale area",
  "sold": 36,
  "avgSold": 98944,
  "stl": 91.2,
  "dom": 62,
  "active": 27,
  "avgAsk": 111200,
  "fmr2": 1220,
  "fmr3": 1490
 },
 {
  "zip": "48221",
  "area": "University District / Bagley",
  "sold": 32,
  "avgSold": 178233,
  "stl": 96.8,
  "dom": 50,
  "active": 21,
  "avgAsk": 187371,
  "fmr2": 1380,
  "fmr3": 1690
 },
 {
  "zip": "48209",
  "area": "Southwest / Mexicantown",
  "sold": 19,
  "avgSold": 199074,
  "stl": 93.3,
  "dom": 58,
  "active": 7,
  "avgAsk": 126943,
  "fmr2": 1060,
  "fmr3": 1300
 },
 {
  "zip": "48210",
  "area": "Southwest (west of Michigan Ave)",
  "sold": 18,
  "avgSold": 120689,
  "stl": 95.4,
  "dom": 39,
  "active": 11,
  "avgAsk": 188791,
  "fmr2": 1160,
  "fmr3": 1420
 },
 {
  "zip": "48213",
  "area": "East side",
  "sold": 18,
  "avgSold": 112944,
  "stl": 98,
  "dom": 30,
  "active": 14,
  "avgAsk": 84043,
  "fmr2": 1090,
  "fmr3": 1330
 },
 {
  "zip": "48214",
  "area": "Indian Village / West Village",
  "sold": 18,
  "avgSold": 174766,
  "stl": 96.1,
  "dom": 73,
  "active": 13,
  "avgAsk": 124515,
  "fmr2": 1070,
  "fmr3": 1310
 },
 {
  "zip": "48207",
  "area": "Lafayette Park / Islandview",
  "sold": 14,
  "avgSold": 139511,
  "stl": 95.4,
  "dom": 164,
  "active": 12,
  "avgAsk": 212816,
  "fmr2": 1330,
  "fmr3": 1620
 },
 {
  "zip": "48202",
  "area": "New Center / North End",
  "sold": 13,
  "avgSold": 195335,
  "stl": 92.5,
  "dom": 140,
  "active": 15,
  "avgAsk": 267503,
  "fmr2": 1290,
  "fmr3": 1580
 },
 {
  "zip": "48215",
  "area": "Jefferson-Chalmers (east)",
  "sold": 11,
  "avgSold": 109132,
  "stl": 98.7,
  "dom": 63,
  "active": 13,
  "avgAsk": 138000,
  "fmr2": 1190,
  "fmr3": 1450
 },
 {
  "zip": "48205",
  "area": "Far east side",
  "sold": 10,
  "avgSold": 75750,
  "stl": 86.6,
  "dom": 90,
  "active": 12,
  "avgAsk": 102975,
  "fmr2": 1300,
  "fmr3": 1590
 },
 {
  "zip": "48208",
  "area": "Woodbridge area",
  "sold": 9,
  "avgSold": 280500,
  "stl": 99.3,
  "dom": 75,
  "active": 1,
  "avgAsk": 559500,
  "fmr2": 1110,
  "fmr3": 1360
 },
 {
  "zip": "48234",
  "area": "Northeast (Conant Gardens area)",
  "sold": 9,
  "avgSold": 86322,
  "stl": 98.5,
  "dom": 42,
  "active": 3,
  "avgAsk": 140500,
  "fmr2": 1170,
  "fmr3": 1430
 }
];
/** Detroit duplex sales by price, 12 months to Dec 11, 2026 (count of closed sales). */
export const DETROIT_DUPLEX_BANDS = [
 {
  "label": "Under $50K",
  "n": 58
 },
 {
  "label": "$50K\u2013$100K",
  "n": 131
 },
 {
  "label": "$100K\u2013$150K",
  "n": 113
 },
 {
  "label": "$150K\u2013$200K",
  "n": 66
 },
 {
  "label": "$200K\u2013$300K",
  "n": 54
 },
 {
  "label": "$300K+",
  "n": 21
 }
];
