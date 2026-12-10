"use client";

import { useMemo, useState } from "react";
import ToolLeadForm from "@/components/site/ToolLeadForm";
import { verdictFor, VERDICT_LABEL, type MarketMeterData, type Verdict } from "@/lib/market-meter";

/* Interactive "buyer's or seller's market" meter. All numbers arrive from the
   server (live Realcomp aggregates, or the dated snapshot), so this component
   only selects, draws and explains them. Gauge runs 0 to 12 months of supply;
   bands are labeled in text so the verdict never depends on color alone. */

const MAX = 12;
// Diverging: warm (sellers) / neutral (balanced) / cool (buyers). Validated on
// the #10141b panel: rust vs blue ΔE 31.9, gray vs each ≥ 15.8 normal vision.
const BAND: Record<Verdict, string> = { seller: "#E4501E", balanced: "#8F8A80", buyer: "#4A90E2" };

const PANEL = "#10141b";
const CREAM = "#F4EFE7";
const MUTED = "rgba(244,239,231,0.68)";
const HAIR = "rgba(244,239,231,0.14)";

const usd = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : `$${Math.round(n / 1000).toLocaleString()}K`;
const nf = (n: number) => n.toLocaleString();

function fmtDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

/* Point on the gauge arc for a months value (0 = left, MAX = right). */
function pt(v: number, r: number) {
  const a = Math.PI * (1 - Math.min(Math.max(v, 0), MAX) / MAX);
  // Rounded so server and client render identical attribute strings.
  return { x: Math.round((160 + r * Math.cos(a)) * 100) / 100, y: Math.round((160 - r * Math.sin(a)) * 100) / 100 };
}
function arc(from: number, to: number, r: number) {
  const a = pt(from, r);
  const b = pt(to, r);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

function Gauge({ mos }: { mos: number }) {
  const v = verdictFor(mos);
  const tip = pt(mos, 104);
  return (
    <svg viewBox="0 0 320 186" role="img" aria-label={`${mos} months of supply: ${VERDICT_LABEL[v]}`} style={{ width: "100%", maxWidth: 380, display: "block", margin: "0 auto" }}>
      {/* 2px panel-colored gaps between bands come from the small offsets */}
      <path d={arc(0, 3.94, 128)} stroke={BAND.seller} strokeWidth={18} fill="none" />
      <path d={arc(4.06, 5.94, 128)} stroke={BAND.balanced} strokeWidth={18} fill="none" />
      <path d={arc(6.06, MAX, 128)} stroke={BAND.buyer} strokeWidth={18} fill="none" />
      {[0, 4, 6, 12].map((t) => {
        const p = pt(t, 150);
        return (
          <text key={t} x={p.x} y={p.y + 4} fill={MUTED} fontSize="11" textAnchor="middle" fontFamily="inherit">
            {t === 12 ? "12+" : t}
          </text>
        );
      })}
      <text x={pt(2, 100).x} y={pt(2, 100).y} fill={MUTED} fontSize="9.5" letterSpacing="1.2" textAnchor="middle">SELLERS</text>
      <text x={pt(9, 100).x} y={pt(9, 100).y} fill={MUTED} fontSize="9.5" letterSpacing="1.2" textAnchor="middle">BUYERS</text>
      <line
        x1={160}
        y1={160}
        x2={tip.x}
        y2={tip.y}
        stroke={CREAM}
        strokeWidth={3}
        strokeLinecap="round"
        style={{ transition: "all 700ms cubic-bezier(.2,.8,.2,1)" }}
      />
      <circle cx={160} cy={160} r={7} fill={CREAM} />
      <circle cx={160} cy={160} r={3} fill={PANEL} />
    </svg>
  );
}

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div style={{ borderTop: `1px solid ${HAIR}`, paddingTop: 12 }}>
      <div style={{ fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: MUTED }}>{label}</div>
      <div style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: 28, lineHeight: 1.15, color: CREAM, marginTop: 4 }}>{value}</div>
      {note && <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{note}</div>}
    </div>
  );
}

const ADVICE: Record<Verdict, { sell: string; buy: string }> = {
  seller: {
    sell: "You have leverage. Homes here are selling in weeks, close to list price. Price it right on day one and you should not need to give much away; overpricing is the main way sellers lose it.",
    buy: "Expect competition for the good ones. Get fully pre-approved, see new listings in the first few days, and know your walk-away number before you write an offer.",
  },
  balanced: {
    sell: "Pricing and condition decide the outcome. Well-priced, well-presented homes still sell; overpriced ones sit and end up negotiating harder later.",
    buy: "You have room to negotiate on homes that have sat for a few weeks: price, inspection repairs or seller-paid closing costs.",
  },
  buyer: {
    sell: "Buyers have choices. Sharp pricing from the first day matters more than anything, because a listing that sits picks up price cuts and gets discounted again by buyers.",
    buy: "This is your leverage. Ask for concessions, ask for repairs, and look closely at homes with longer market time, where sellers are most flexible.",
  },
};

export default function MarketMeter({ data }: { data: MarketMeterData }) {
  const [sel, setSel] = useState<string>("__metro");
  const [sort, setSort] = useState<"mos" | "city" | "avgSold">("mos");

  const row = useMemo(() => {
    if (sel === "__metro") return { city: "Metro Detroit", pending: undefined as number | undefined, ...data.metro };
    const r = data.cities.find((c) => c.city === sel)!;
    return r;
  }, [sel, data]);

  const v = verdictFor(row.mos);
  const tiersMax = Math.max(MAX, ...data.tiers.map((t) => t.mos));
  const sorted = useMemo(() => {
    const c = [...data.cities];
    if (sort === "city") c.sort((a, b) => a.city.localeCompare(b.city));
    else if (sort === "avgSold") c.sort((a, b) => b.avgSold - a.avgSold);
    else c.sort((a, b) => a.mos - b.mos);
    return c;
  }, [data, sort]);

  const context = `Market meter: ${row.city}, ${row.mos} months of supply (${VERDICT_LABEL[v]}), ${row.stl}% sale-to-list, ${row.dom} days on market, data as of ${data.asOf}.`;
  const cityName = sel === "__metro" ? "your city" : sel;

  const th: React.CSSProperties = { textAlign: "left", padding: "10px 10px", borderBottom: "1px solid var(--line)", fontSize: 12.5, color: "var(--s-ink)", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "9px 10px", borderBottom: "1px solid var(--line)", fontSize: 14, color: "var(--s-muted)", whiteSpace: "nowrap" };
  const sortBtn = (k: typeof sort, label: string) => (
    <button
      type="button"
      onClick={() => setSort(k)}
      aria-pressed={sort === k}
      style={{
        padding: "6px 12px",
        borderRadius: 999,
        border: "1px solid var(--line)",
        background: sort === k ? "var(--navy, #10141b)" : "#fff",
        color: sort === k ? CREAM : "var(--s-ink)",
        fontSize: 12.5,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 28 }}>
      {/* ---------- The meter ---------- */}
      <div style={{ background: PANEL, color: CREAM, borderRadius: 22, padding: "clamp(20px, 4vw, 36px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: MUTED }}>
            {data.live ? "Live" : "Snapshot"} · Realcomp MLS · {fmtDate(data.asOf)}
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: MUTED }}>
            <span>Your city</span>
            <select
              aria-label="Choose a city"
              value={sel}
              onChange={(e) => setSel(e.target.value)}
              style={{ padding: "10px 14px", borderRadius: 10, border: `1px solid ${HAIR}`, background: "#1a2029", color: CREAM, fontFamily: "inherit", fontSize: 14.5 }}
            >
              <option value="__metro">All of Metro Detroit</option>
              {[...data.cities].sort((a, b) => a.city.localeCompare(b.city)).map((c) => (
                <option key={c.city} value={c.city}>
                  {c.city}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 28, alignItems: "center" }}>
          <div>
            <Gauge mos={row.mos} />
            <div style={{ textAlign: "center", marginTop: 6 }} aria-live="polite">
              <div style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "clamp(40px, 7vw, 56px)", lineHeight: 1 }}>
                {row.mos.toFixed(1)}
                <span style={{ fontSize: 18, color: MUTED, marginLeft: 8 }}>months of supply</span>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 12, padding: "6px 14px", borderRadius: 999, border: `1px solid ${BAND[v]}`, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                <span aria-hidden style={{ width: 8, height: 8, borderRadius: 99, background: BAND[v] }} />
                {VERDICT_LABEL[v]} · {row.city}
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "18px 20px" }}>
            <Tile label="For sale now" value={nf(row.active)} note="Active listings" />
            <Tile label="Sold, last 90 days" value={nf(row.sold90)} note={`About ${nf(Math.round(row.sold90 / 3))} a month`} />
            <Tile label="Sale-to-list" value={`${row.stl}%`} note="Avg sold vs. final list price" />
            <Tile label="Days on market" value={`${row.dom}`} note="Avg, homes that sold" />
            <Tile label="Avg sold price" value={usd(row.avgSold)} note="Average, not median" />
            {row.pending !== undefined && <Tile label="Pending now" value={nf(row.pending)} note="Under contract" />}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 16, marginTop: 28 }}>
          <div style={{ border: `1px solid ${HAIR}`, borderRadius: 14, padding: 18 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: MUTED, marginBottom: 8 }}>If you&rsquo;re selling</div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: CREAM, margin: 0 }}>{ADVICE[v].sell}</p>
          </div>
          <div style={{ border: `1px solid ${HAIR}`, borderRadius: 14, padding: 18 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: MUTED, marginBottom: 8 }}>If you&rsquo;re buying</div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: CREAM, margin: 0 }}>{ADVICE[v].buy}</p>
          </div>
        </div>
        <p style={{ fontSize: 11.5, color: MUTED, marginTop: 18, marginBottom: 0, lineHeight: 1.6 }}>
          Months of supply = homes for sale now &divide; average monthly sales over the last 90 days (since {fmtDate(data.windowStart)}). Economists put the balanced range at roughly 4 to 6 months (Redfin; NAHB).
          City = Realcomp mailing city, which can include parts of a neighboring township. Compiled by Real Estate Market Center from Realcomp II Ltd. data; deemed reliable, not guaranteed.
        </p>
      </div>

      {/* ---------- Lead capture ---------- */}
      <ToolLeadForm
        source="tool-market-meter"
        intent="sell"
        heading={`What does this market mean for your home in ${cityName}?`}
        subhead="The meter shows the whole city. Your street, price range and condition can tell a different story. A broker will pull the sold and active homes around your address and send you a one-page read on your home's value and timing, free."
        cta="Send my market read →"
        context={context}
        successNote="Got it. A broker will pull the comps around your address and send your market read, usually within a day."
      />

      {/* ---------- By price tier ---------- */}
      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <h2 style={{ fontSize: "clamp(20px, 2.6vw, 26px)", marginBottom: 6 }}>Same metro, opposite markets: months of supply by price</h2>
        <p style={{ fontSize: 14, color: "var(--s-muted)", marginBottom: 20 }}>
          Oakland, Macomb and Wayne counties combined. The dashed line marks 6 months, the top of the balanced range.
        </p>
        <div role="img" aria-label="Months of supply by price tier" style={{ position: "relative", display: "grid", gap: 12 }}>
          {data.tiers.map((t) => {
            const tv = verdictFor(t.mos);
            const w = (Math.min(t.mos, tiersMax) / tiersMax) * 100;
            return (
              <div key={t.label} title={`${t.label}: ${t.mos} months · ${nf(t.active)} for sale · ${nf(t.sold90)} sold in 90 days · ${t.stl}% of list · ${t.dom} days`} style={{ display: "grid", gridTemplateColumns: "minmax(86px, 110px) 1fr", gap: 10, alignItems: "center" }}>
                <div style={{ fontSize: 13.5, color: "var(--s-ink)", fontWeight: 600 }}>{t.label}</div>
                <div style={{ position: "relative", height: 30 }}>
                  <div style={{ position: "absolute", left: `${(6 / tiersMax) * 100}%`, top: -4, bottom: -4, borderLeft: "2px dashed rgba(16,20,27,0.35)" }} aria-hidden />
                  <div
                    style={{
                      height: "100%",
                      width: `${w}%`,
                      minWidth: 4,
                      background: tv === "seller" ? "#B23810" : tv === "buyer" ? "#2F6FB8" : "#77726A",
                      borderRadius: "0 4px 4px 0",
                    }}
                  />
                  {/* Wide bars carry their label inside so it never runs off the card. */}
                  <div
                    style={
                      w > 55
                        ? { position: "absolute", right: `calc(${100 - w}% + 10px)`, top: 6, fontSize: 12.5, color: "#fff", whiteSpace: "nowrap" }
                        : { position: "absolute", left: `calc(${w}% + 4px)`, top: 4, padding: "2px 4px", background: "#fff", fontSize: 12.5, color: "var(--s-ink)", whiteSpace: "nowrap" }
                    }
                  >
                    <strong>{t.mos}</strong>{" "}mo · {VERDICT_LABEL[tv]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ overflowX: "auto", marginTop: 22 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", fontSize: 12.5, color: "var(--s-muted)", paddingBottom: 8 }}>Table view: price tiers</caption>
            <thead>
              <tr>
                <th style={th}>Price</th>
                <th style={th}>For sale</th>
                <th style={th}>Sold (90 days)</th>
                <th style={th}>Months of supply</th>
                <th style={th}>Sale-to-list</th>
                <th style={th}>Days on market</th>
              </tr>
            </thead>
            <tbody>
              {data.tiers.map((t) => (
                <tr key={t.label}>
                  <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>{t.label}</td>
                  <td style={td}>{nf(t.active)}</td>
                  <td style={td}>{nf(t.sold90)}</td>
                  <td style={td}>{t.mos}</td>
                  <td style={td}>{t.stl}%</td>
                  <td style={td}>{t.dom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------- Every city ---------- */}
      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <h2 style={{ fontSize: "clamp(20px, 2.6vw, 26px)", margin: 0 }}>All {data.cities.length} cities, ranked</h2>
          <div style={{ display: "flex", gap: 8 }} role="group" aria-label="Sort cities">
            {sortBtn("mos", "Tightest first")}
            {sortBtn("avgSold", "Highest price")}
            {sortBtn("city", "A to Z")}
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>City</th>
                <th style={th}>Months of supply</th>
                <th style={th}>Market</th>
                <th style={th}>For sale</th>
                <th style={th}>Sold (90 days)</th>
                <th style={th}>Avg sold</th>
                <th style={th}>Sale-to-list</th>
                <th style={th}>Days</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((c) => (
                <tr key={c.city} id={`city-${c.city.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                  <td style={{ ...td, color: "var(--s-ink)", fontWeight: 600 }}>
                    <button
                      type="button"
                      onClick={() => {
                        setSel(c.city);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      style={{ background: "none", border: 0, padding: 0, font: "inherit", color: "var(--s-gold-ink)", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }}
                    >
                      {c.city}
                    </button>
                  </td>
                  <td style={td}>{c.mos}</td>
                  <td style={td}>{VERDICT_LABEL[verdictFor(c.mos)]}</td>
                  <td style={td}>{nf(c.active)}</td>
                  <td style={td}>{nf(c.sold90)}</td>
                  <td style={td}>{usd(c.avgSold)}</td>
                  <td style={td}>{c.stl}%</td>
                  <td style={td}>{c.dom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
