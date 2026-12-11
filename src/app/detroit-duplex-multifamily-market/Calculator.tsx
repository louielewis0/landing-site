"use client";

import { useMemo, useState } from "react";
import { Field, Row, Stat, fmtUSD, fmtPct, num, monthlyPI } from "@/components/site/calc-ui";
import ToolLeadForm from "@/components/site/ToolLeadForm";
import { DETROIT_DUPLEX_ZIPS } from "@/lib/detroit-multifamily";

/* Detroit duplex deal check.
   Picking a ZIP loads that ZIP's 12-month average duplex SOLD price (Realcomp)
   and HUD's FY2026 Small Area Fair Market Rent for the ZIP. Everything is
   editable. Gross rent = units x rent x 12. NOI = gross - vacancy - repairs/
   capex - management - property tax - insurance. Property tax default is an
   estimate for a Detroit rental: taxable value ~ half of price after the sale
   uncaps it, times roughly 88 mills (the assessor's commercial-rate figure;
   rentals don't get the 18-mill homestead exemption). Always check the bill. */

export default function Calculator() {
  const [zip, setZip] = useState(DETROIT_DUPLEX_ZIPS[0].zip);
  const z = DETROIT_DUPLEX_ZIPS.find((r) => r.zip === zip)!;

  const [price, setPrice] = useState(String(z.avgSold));
  const [units, setUnits] = useState("2");
  const [rent, setRent] = useState(String(z.fmr2));
  const [rehab, setRehab] = useState("15000");
  const [vac, setVac] = useState("8");
  const [repairs, setRepairs] = useState("12");
  const [mgmt, setMgmt] = useState("8");
  const [taxPct, setTaxPct] = useState("4.4");
  const [ins, setIns] = useState("2400");
  const [down, setDown] = useState("25");
  const [rate, setRate] = useState("7.5");

  function pickZip(next: string) {
    const r = DETROIT_DUPLEX_ZIPS.find((x) => x.zip === next)!;
    setZip(next);
    setPrice(String(r.avgSold));
    setRent(String(r.fmr2));
  }

  const r = useMemo(() => {
    const P = num(price);
    const U = Math.max(1, Math.round(num(units)));
    const gross = U * num(rent) * 12;
    const vacancy = gross * (num(vac) / 100);
    const effective = gross - vacancy;
    const repairsAmt = effective * (num(repairs) / 100);
    const mgmtAmt = effective * (num(mgmt) / 100);
    const tax = P * (num(taxPct) / 100);
    const insurance = num(ins);
    const noi = effective - repairsAmt - mgmtAmt - tax - insurance;
    const allIn = P + num(rehab);
    const cap = allIn > 0 ? (noi / allIn) * 100 : 0;
    const grm = gross > 0 ? P / gross : 0;
    const loan = P * (1 - num(down) / 100);
    const debt = monthlyPI(loan, num(rate), 30) * 12;
    const cash = P - loan + num(rehab) + P * 0.03; // ~3% buyer closing costs
    const cashFlow = noi - debt;
    const coc = cash > 0 ? (cashFlow / cash) * 100 : 0;
    return { P, U, gross, vacancy, repairsAmt, mgmtAmt, tax, insurance, noi, cap, grm, debt, cash, cashFlow, coc };
  }, [price, units, rent, rehab, vac, repairs, mgmt, taxPct, ins, down, rate]);

  const context = `Detroit duplex check: ZIP ${zip}, price ${fmtUSD(r.P)}, ${r.U} units at ${fmtUSD(num(rent))}/mo, NOI ${fmtUSD(r.noi)}/yr, cap ${fmtPct(r.cap)}, cash flow ${fmtUSD(r.cashFlow / 12)}/mo.`;
  const tone = (n: number) => (n > 0 ? "good" : n < 0 ? "bad" : "neutral") as "good" | "bad" | "neutral";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24 }}>
      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <label style={{ display: "block", marginBottom: 18 }}>
          <span style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--s-ink)", marginBottom: 6 }}>Detroit ZIP code</span>
          <select
            aria-label="Detroit ZIP code"
            value={zip}
            onChange={(e) => pickZip(e.target.value)}
            style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1px solid var(--line)", background: "#fff", fontSize: 15, fontFamily: "inherit", color: "var(--s-ink)" }}
          >
            {DETROIT_DUPLEX_ZIPS.map((x) => (
              <option key={x.zip} value={x.zip}>
                {x.zip} · {x.area} · {x.sold} duplex sales
              </option>
            ))}
          </select>
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: 10, marginBottom: 22 }}>
          <Stat label="Avg sold (12 mo)" value={fmtUSD(z.avgSold)} />
          <Stat label="Avg asking now" value={z.avgAsk ? fmtUSD(z.avgAsk) : "—"} />
          <Stat label="Sold vs. list" value={fmtPct(z.stl)} />
          <Stat label="HUD rent, 2 BR" value={fmtUSD(z.fmr2)} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 14 }}>
          <Field label="Purchase price" value={price} onChange={setPrice} prefix="$" hint="Defaults to this ZIP's average sold duplex price" />
          <Field label="Units" value={units} onChange={setUnits} />
          <Field label="Rent per unit (monthly)" value={rent} onChange={setRent} prefix="$" hint={`HUD FY2026 for ${zip}: ${fmtUSD(z.fmr2)} (2 BR), ${fmtUSD(z.fmr3)} (3 BR). A voucher ceiling, not a promise.`} />
          <Field label="Rehab budget" value={rehab} onChange={setRehab} prefix="$" hint="Many sub-$100K duplexes need far more. Get bids." />
          <Field label="Vacancy" value={vac} onChange={setVac} suffix="%" />
          <Field label="Repairs & capital reserve" value={repairs} onChange={setRepairs} suffix="%" hint="Of collected rent. Older Detroit stock runs high." />
          <Field label="Management" value={mgmt} onChange={setMgmt} suffix="%" hint="0 if you self-manage" />
          <Field label="Property tax (% of price / yr)" value={taxPct} onChange={setTaxPct} suffix="%" hint="Estimate for a Detroit rental after the sale uncaps it. Check the real bill." />
          <Field label="Insurance (per year)" value={ins} onChange={setIns} prefix="$" hint="Placeholder. Use a real landlord-policy quote." />
          <Field label="Down payment" value={down} onChange={setDown} suffix="%" />
          <Field label="Interest rate" value={rate} onChange={setRate} suffix="%" hint="30-year. Use your lender's investor quote." />
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: 10, marginBottom: 18 }}>
          <Stat label="Cash flow / month" value={fmtUSD(r.cashFlow / 12)} tone={tone(r.cashFlow)} />
          <Stat label="Cap rate (all-in)" value={fmtPct(r.cap)} tone={tone(r.cap)} />
          <Stat label="Cash-on-cash" value={fmtPct(r.coc)} tone={tone(r.coc)} />
          <Stat label="Gross rent multiplier" value={r.grm ? r.grm.toFixed(1) : "—"} />
        </div>
        <Row label="Gross rent (year)" value={fmtUSD(r.gross)} />
        <Row label="Vacancy" value={fmtUSD(r.vacancy)} negative />
        <Row label="Repairs & capital reserve" value={fmtUSD(r.repairsAmt)} negative />
        <Row label="Management" value={fmtUSD(r.mgmtAmt)} negative />
        <Row label="Property tax (estimate)" value={fmtUSD(r.tax)} negative />
        <Row label="Insurance" value={fmtUSD(r.insurance)} negative />
        <Row label="Net operating income" value={fmtUSD(r.noi)} strong />
        <Row label="Mortgage payments (year)" value={fmtUSD(r.debt)} negative />
        <Row label="Cash flow after the mortgage (year)" value={fmtUSD(r.cashFlow)} strong />
        <Row label="Cash needed (down + rehab + ~3% closing)" value={fmtUSD(r.cash)} />
        <p style={{ fontSize: 11, color: "var(--s-muted)", marginTop: 12, lineHeight: 1.6 }}>
          Estimate only, not financial or tax advice. HUD Fair Market Rents are what voucher programs will generally pay up to in each
          ZIP; a unit must pass inspection and rent must be reasonable for the area. Taxes, insurance and rehab vary widely by
          property. Detroit rentals also need city registration and a certificate of compliance before they can be rented.
        </p>
      </div>

      <ToolLeadForm
        source="tool-detroit-duplex"
        intent="invest"
        heading="Want real comps on a specific duplex?"
        subhead="Send us the address. A broker will pull the sold duplexes and active rents around it, check the tax bill, and tell you what it should actually sell for, free."
        cta="Check my duplex →"
        context={context}
        successNote="Got it. A broker will pull the comps and tax history for that duplex and get back to you, usually within a day."
      />
    </div>
  );
}
