"use client";

import { useState } from "react";
import { Field, Row, fmtUSD, fmtPct, num, monthlyPI } from "@/components/site/calc-ui";
import ToolLeadForm from "@/components/site/ToolLeadForm";

/* Keep or sell a rental property (Michigan).
   Sell now: price minus commission, other closing costs and Michigan transfer
   tax (0.75% state + 0.11% county = 0.86%), minus mortgage payoff, minus
   estimated tax on the gain. Tax mirrors /sell-rental-property-michigan:
   depreciation (27.5-yr straight line, IRS Pub 527) taxed as unrecaptured
   section 1250 gain at your ordinary rate capped at 25% (Pub 544), the rest at
   0/15/20% long-term rates, optional 3.8% NIIT (Topic 559), plus Michigan 4.25%
   (2026) on the full gain.
   Keep: monthly cash flow after vacancy + repair reserves for N years, then
   sell at the appreciated value with the same tax math (more depreciation by
   then). Sell-now cash is compounded at an alternative return so the two paths
   are compared on the same date. */

const TRANSFER_TAX = 0.0086;
const RECAPTURE_CAP = 25;
const MI_RATE = 4.25;
const NIIT = 3.8;
const RECOVERY_YEARS = 27.5;

type Tax = { gain: number; recapture: number; total: number };

function saleTax(o: {
  price: number;
  sellCostPct: number;
  basis: number;
  depreciation: number;
  ordinaryPct: number;
  ltcgPct: number;
  niit: boolean;
}): Tax {
  const realized = o.price * (1 - o.sellCostPct);
  const gain = Math.max(0, realized - (o.basis - o.depreciation));
  const recapture = Math.min(o.depreciation, gain);
  const rest = gain - recapture;
  const recapRate = Math.min(o.ordinaryPct, RECAPTURE_CAP) / 100;
  const total =
    recapture * recapRate + rest * (o.ltcgPct / 100) + gain * (MI_RATE / 100) + (o.niit ? gain * (NIIT / 100) : 0);
  return { gain, recapture, total };
}

export default function Calculator() {
  // The property today
  const [value, setValue] = useState("260000");
  const [balance, setBalance] = useState("90000");
  const [rate, setRate] = useState("4.0");
  const [yearsLeft, setYearsLeft] = useState("18");
  // Renting it
  const [rent, setRent] = useState("1850");
  const [rentGrowth, setRentGrowth] = useState("3");
  const [taxes, setTaxes] = useState("4800");
  const [insurance, setInsurance] = useState("1500");
  const [maintPct, setMaintPct] = useState("10");
  const [vacancy, setVacancy] = useState("8");
  const [mgmt, setMgmt] = useState("0");
  // Tax history
  const [purchase, setPurchase] = useState("150000");
  const [improvements, setImprovements] = useState("0");
  const [buildingPct, setBuildingPct] = useState("80");
  const [yearsOwned, setYearsOwned] = useState("12");
  const [deprOverride, setDeprOverride] = useState("");
  const [ordinary, setOrdinary] = useState("22");
  const [ltcg, setLtcg] = useState(15);
  const [niit, setNiit] = useState(false);
  // Selling + the future
  const [commission, setCommission] = useState("5");
  const [otherCosts, setOtherCosts] = useState("0.5");
  const [appreciation, setAppreciation] = useState("3");
  const [hold, setHold] = useState("5");
  const [altReturn, setAltReturn] = useState("4");

  const V = num(value);
  const N = Math.max(1, Math.min(30, Math.round(num(hold))));
  const sellCostPct = (num(commission) + num(otherCosts)) / 100 + TRANSFER_TAX;
  const basis = num(purchase) + num(improvements);
  const buildingBasis = (num(purchase) * num(buildingPct)) / 100 + num(improvements);
  const annualDepr = buildingBasis / RECOVERY_YEARS;
  const deprEstimate = Math.min(buildingBasis, annualDepr * Math.max(0, num(yearsOwned)));
  const deprNow = deprOverride.trim() !== "" ? num(deprOverride) : deprEstimate;
  const taxArgs = { sellCostPct, basis, ordinaryPct: num(ordinary), ltcgPct: ltcg, niit };

  // Path A: sell now.
  const costsNow = V * sellCostPct;
  const taxNow = saleTax({ ...taxArgs, price: V, depreciation: deprNow });
  const sellNowNet = V - costsNow - num(balance) - taxNow.total;
  const sellNowGrown = sellNowNet * Math.pow(1 + num(altReturn) / 100, N);

  // Path B: keep N years, then sell. Pure so we can solve for break-even appreciation.
  const pmt = monthlyPI(num(balance), num(rate), Math.max(1, num(yearsLeft)));
  function keep(apprPct: number) {
    let bal = num(balance);
    const rMo = num(rate) / 100 / 12;
    let cum = 0;
    let firstYear = 0;
    for (let m = 1; m <= N * 12; m++) {
      const yr = Math.floor((m - 1) / 12);
      const rentM = num(rent) * Math.pow(1 + num(rentGrowth) / 100, yr);
      const collected = rentM * (1 - num(vacancy) / 100);
      const reserves = rentM * (num(maintPct) / 100) + collected * (num(mgmt) / 100);
      let mort = 0;
      if (bal > 0) {
        const interest = bal * rMo;
        const principal = Math.min(bal, Math.max(0, pmt - interest));
        bal -= principal;
        mort = interest + principal;
      }
      const cash = collected - reserves - num(taxes) / 12 - num(insurance) / 12 - mort;
      cum += cash;
      if (m <= 12) firstYear += cash;
    }
    const futureValue = V * Math.pow(1 + apprPct / 100, N);
    const deprLater = Math.min(buildingBasis, deprNow + annualDepr * N);
    const taxLater = saleTax({ ...taxArgs, price: futureValue, depreciation: deprLater });
    const netLater = futureValue * (1 - sellCostPct) - bal - taxLater.total;
    return { cum, firstYear, futureValue, bal, taxLater, netLater, total: cum + netLater };
  }

  const k = keep(num(appreciation));
  const diff = k.total - sellNowGrown;
  const keepWins = diff > 0;

  // Break-even appreciation: the yearly growth where keeping ties selling.
  let breakEven: number | null = null;
  {
    let lo = -10;
    let hi = 25;
    const f = (a: number) => keep(a).total - sellNowGrown;
    if (f(lo) <= 0 && f(hi) >= 0) {
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        if (f(mid) > 0) hi = mid;
        else lo = mid;
      }
      breakEven = (lo + hi) / 2;
    }
  }

  const equityToday = V - num(balance);
  const equityReturn = equityToday > 0 ? ((k.firstYear) / equityToday) * 100 : NaN;

  const context = `Keep or sell rental: value ${fmtUSD(V)}, owes ${fmtUSD(num(balance))}, rent ${fmtUSD(num(rent))}/mo. Sell now nets ${fmtUSD(
    sellNowNet,
  )} after est. tax ${fmtUSD(taxNow.total)}. Keep ${N} yrs then sell totals ${fmtUSD(k.total)} vs ${fmtUSD(sellNowGrown)} if sold now and invested at ${num(
    altReturn,
  )}%. ${keepWins ? "Keeping" : "Selling"} ahead by ${fmtUSD(Math.abs(diff))}.`;

  const pill = (active: boolean) => ({
    flex: 1,
    padding: "10px 10px",
    borderRadius: 12,
    border: active ? "1.5px solid var(--navy)" : "1px solid var(--line)",
    background: active ? "var(--navy)" : "#fff",
    color: active ? "#fff" : "var(--s-ink)",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  });
  const groupLabel = { display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--s-ink)", marginBottom: 6 } as const;
  const two = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 } as const;
  const three = { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 } as const;

  return (
    <div className="calc-grid">
      {/* Inputs */}
      <div style={{ borderRadius: "var(--s-radius)", border: "1px solid var(--line)", background: "var(--cream-2)", padding: 24 }}>
        <div className="s-eyebrow" style={{ marginBottom: 16 }}>The rental today</div>
        <div style={{ display: "grid", gap: 14 }}>
          <Field label="What it would sell for today" value={value} onChange={setValue} prefix="$" />
          <div style={three}>
            <Field label="Mortgage balance" value={balance} onChange={setBalance} prefix="$" hint="0 if paid off" />
            <Field label="Rate" value={rate} onChange={setRate} suffix="%" />
            <Field label="Years left" value={yearsLeft} onChange={setYearsLeft} suffix="yrs" />
          </div>

          <div className="s-eyebrow" style={{ margin: "6px 0 0" }}>If you keep it</div>
          <div style={two}>
            <Field label="Monthly rent" value={rent} onChange={setRent} prefix="$" />
            <Field label="Rent growth / yr" value={rentGrowth} onChange={setRentGrowth} suffix="%" />
          </div>
          <div style={two}>
            <Field label="Property tax / yr" value={taxes} onChange={setTaxes} prefix="$" hint="Non-homestead bill" />
            <Field label="Insurance / yr" value={insurance} onChange={setInsurance} prefix="$" />
          </div>
          <div style={three}>
            <Field label="Repairs" value={maintPct} onChange={setMaintPct} suffix="%" hint="of rent" />
            <Field label="Vacancy" value={vacancy} onChange={setVacancy} suffix="%" />
            <Field label="Mgmt" value={mgmt} onChange={setMgmt} suffix="%" hint="0 if self-managed" />
          </div>
          <div style={three}>
            <Field label="Appreciation / yr" value={appreciation} onChange={setAppreciation} suffix="%" />
            <Field label="Years to keep" value={hold} onChange={setHold} suffix="yrs" />
            <Field label="Return on sale cash" value={altReturn} onChange={setAltReturn} suffix="%" hint="If you sold and invested it" />
          </div>

          <div className="s-eyebrow" style={{ margin: "6px 0 0" }}>Your tax picture</div>
          <div style={two}>
            <Field label="Original purchase price" value={purchase} onChange={setPurchase} prefix="$" />
            <Field label="Capital improvements" value={improvements} onChange={setImprovements} prefix="$" hint="Roof, furnace, additions" />
          </div>
          <div style={two}>
            <Field label="Years rented so far" value={yearsOwned} onChange={setYearsOwned} suffix="yrs" />
            <Field label="Building share of price" value={buildingPct} onChange={setBuildingPct} suffix="%" hint="Land isn't depreciated" />
          </div>
          <Field
            label="Depreciation taken so far (optional)"
            value={deprOverride}
            onChange={setDeprOverride}
            prefix="$"
            placeholder={`Estimated: ${fmtUSD(deprEstimate)}`}
            hint="From your tax returns (Form 4562). Leave blank to use the 27.5-year estimate."
          />
          <Field label="Federal income tax bracket" value={ordinary} onChange={setOrdinary} suffix="%" hint="Recapture is taxed at this rate, capped at 25%" />
          <div>
            <span style={groupLabel}>Long-term capital gains rate</span>
            <div style={{ display: "flex", gap: 8 }} role="group" aria-label="Long-term capital gains rate">
              {[0, 15, 20].map((r) => (
                <button key={r} type="button" aria-pressed={ltcg === r} onClick={() => setLtcg(r)} style={pill(ltcg === r)}>
                  {r}%
                </button>
              ))}
            </div>
          </div>
          <div>
            <span style={groupLabel}>Owe the 3.8% net investment income tax?</span>
            <div style={{ display: "flex", gap: 8 }} role="group" aria-label="Net investment income tax">
              <button type="button" aria-pressed={!niit} onClick={() => setNiit(false)} style={pill(!niit)}>No</button>
              <button type="button" aria-pressed={niit} onClick={() => setNiit(true)} style={pill(niit)}>Yes</button>
            </div>
            <span style={{ display: "block", fontSize: 11.5, color: "var(--s-muted)", marginTop: 5, lineHeight: 1.5 }}>
              Applies above $200,000 modified AGI single or $250,000 married filing jointly.
            </span>
          </div>

          <div className="s-eyebrow" style={{ margin: "6px 0 0" }}>Selling costs</div>
          <div style={two}>
            <Field label="Commission" value={commission} onChange={setCommission} suffix="%" />
            <Field label="Other closing costs" value={otherCosts} onChange={setOtherCosts} suffix="%" hint="Title, prorations" />
          </div>
          <span style={{ fontSize: 11.5, color: "var(--s-muted)" }}>Plus Michigan transfer tax, 0.86% (0.75% state + 0.11% county), added automatically.</span>
        </div>
      </div>

      {/* Results */}
      <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
        <div style={{ borderRadius: "var(--s-radius)", border: "1px solid rgba(217,118,47,0.35)", background: "#fff", padding: 24 }} aria-live="polite">
          <div className="s-eyebrow" style={{ marginBottom: 10 }}>The verdict</div>
          <div style={{ fontSize: "clamp(22px, 3.6vw, 30px)", fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>
            {keepWins ? "Keeping it" : "Selling now"} comes out ahead by {fmtUSD(Math.abs(diff))}
          </div>
          <p style={{ fontSize: 13, color: "var(--s-muted)", marginTop: 8 }}>
            measured {N} years from now, after estimated sale taxes on both paths.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
            <div style={{ borderRadius: 14, border: "1px solid var(--line)", background: "var(--cream-2)", padding: "14px 16px" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--s-muted)" }}>Sell now</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", fontVariantNumeric: "tabular-nums" }}>{fmtUSD(sellNowGrown)}</div>
              <div style={{ fontSize: 11.5, color: "var(--s-muted)" }}>
                {fmtUSD(sellNowNet)} today, grown at {fmtPct(num(altReturn))} for {N} yrs
              </div>
            </div>
            <div style={{ borderRadius: 14, border: "1px solid var(--line)", background: "var(--cream-2)", padding: "14px 16px" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--s-muted)" }}>Keep {N} yrs, then sell</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", fontVariantNumeric: "tabular-nums" }}>{fmtUSD(k.total)}</div>
              <div style={{ fontSize: 11.5, color: "var(--s-muted)" }}>cash flow + after-tax sale</div>
            </div>
          </div>

          <div className="s-eyebrow" style={{ margin: "20px 0 4px" }}>If you sell now</div>
          <Row label="Sale price" value={fmtUSD(V)} />
          <Row label="Commission, closing costs, transfer tax" value={fmtUSD(costsNow)} negative />
          <Row label="Mortgage payoff" value={fmtUSD(num(balance))} negative />
          <Row label={`Est. tax on a ${fmtUSD(taxNow.gain)} gain`} value={fmtUSD(taxNow.total)} negative />
          <Row label="Net in your pocket today" value={fmtUSD(sellNowNet)} strong />

          <div className="s-eyebrow" style={{ margin: "20px 0 4px" }}>If you keep it</div>
          <Row label="First-year cash flow (monthly)" value={fmtUSD(k.firstYear / 12)} />
          <Row label="First-year cash return on your equity" value={fmtPct(equityReturn)} />
          <Row label={`Cash flow over ${N} yrs`} value={fmtUSD(k.cum)} />
          <Row label={`Value in ${N} yrs`} value={fmtUSD(k.futureValue)} />
          <Row label="Mortgage left then" value={fmtUSD(k.bal)} />
          <Row label="Est. tax when you sell then" value={fmtUSD(k.taxLater.total)} negative />
          <Row label="Net from that sale" value={fmtUSD(k.netLater)} strong />

          <div style={{ marginTop: 16, padding: "14px 16px", borderRadius: 14, background: "var(--cream-2)", fontSize: 13.5, lineHeight: 1.6, color: "var(--s-ink)" }}>
            <strong>Break-even:</strong>{" "}
            {breakEven === null
              ? "no realistic appreciation rate makes the two paths tie with these inputs."
              : `keeping wins if the home appreciates faster than about ${fmtPct(breakEven)} a year.`}
            <br />
            <strong>1031 option:</strong>{" "}
            selling and buying another rental through a 1031 exchange would defer roughly {fmtUSD(taxNow.total)} of tax today
            (identify within 45 days, close within 180).
          </div>

          <p style={{ fontSize: 11, color: "var(--s-muted)", marginTop: 12 }}>
            Estimate only, not tax or financial advice. Depreciation uses 27.5-year straight line. It doesn&rsquo;t model
            income tax on the rent itself, suspended passive losses, state tax credits, or the home-sale exclusion if you
            once lived there. Have a CPA confirm your numbers before you decide.
          </p>
        </div>

        <ToolLeadForm
          source="tool-keep-or-sell"
          intent="sell"
          heading="Get a broker's keep-or-sell review"
          subhead="Your real sale price and rent are the two numbers that swing this most. A broker will pull sold and leased comps for your address and run the math with you, free."
          cta="Get my free review →"
          context={context}
          successNote="Got it. A broker will pull comps for your rental and walk through the keep-or-sell numbers with you."
        />
      </div>
    </div>
  );
}
