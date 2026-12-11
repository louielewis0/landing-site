"use client";

import { useMemo, useState } from "react";
import { Field, Row, Stat, fmtUSD, num } from "@/components/site/calc-ui";
import ToolLeadForm from "@/components/site/ToolLeadForm";

/* Heir buyout calculator (Michigan).
   Court buyout under the Uniform Partition of Heirs Property Act, MCL 600.3407(3):
   price for a share = court-determined value of the ENTIRE parcel x that
   cotenant's fractional ownership. How a mortgage or lien is handled is up to
   the court, so we show the statutory figure and a net-equity view side by side.
   Open-market sale: price - commission - transfer tax (0.75% state + 0.11% county)
   - other closing costs - mortgage, split by share. Minimum statutory clock from
   appraisal filing to buyout payment: 10 + 30 + 45 + 60 = 145 days (3406(5),
   3406(6), 3407(2), 3407(5)). */

const TRANSFER_TAX = 0.86;

export default function Calculator() {
  const [value, setValue] = useState("320000");
  const [mortgage, setMortgage] = useState("0");
  const [owners, setOwners] = useState("3");
  const [sellers, setSellers] = useState("1");
  const [commission, setCommission] = useState("5.5");
  const [closing, setClosing] = useState("1");

  const r = useMemo(() => {
    const V = num(value);
    const M = num(mortgage);
    const N = Math.max(1, Math.round(num(owners)));
    const S = Math.min(N, Math.max(1, Math.round(num(sellers))));
    const share = S / N;
    const courtPrice = V * share; // 3407(3)
    const equityShare = Math.max(0, V - M) * share;
    const costs = V * ((num(commission) + TRANSFER_TAX + num(closing)) / 100);
    const saleNetTotal = V - costs - M;
    const saleNetShare = saleNetTotal * share;
    const perOwnerSale = saleNetTotal / N;
    return { V, M, N, S, share, courtPrice, equityShare, costs, saleNetTotal, saleNetShare, perOwnerSale };
  }, [value, mortgage, owners, sellers, commission, closing]);

  const context = `Heir buyout: value ${fmtUSD(r.V)}, ${r.N} equal owners, ${r.S} want to sell. Court buyout ${fmtUSD(r.courtPrice)}; open-market net to them ${fmtUSD(r.saleNetShare)}.`;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24 }}>
      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 14 }}>
          <Field label="Home value" value={value} onChange={setValue} prefix="$" hint="Agreed value or a recent appraisal / broker opinion" />
          <Field label="Mortgage, liens & unpaid taxes" value={mortgage} onChange={setMortgage} prefix="$" />
          <Field label="Number of equal owners (heirs)" value={owners} onChange={setOwners} />
          <Field label="How many of them want to sell?" value={sellers} onChange={setSellers} hint="The rest are the ones who could buy them out" />
          <Field label="Commission if sold" value={commission} onChange={setCommission} suffix="%" hint="Use the rate you'd actually agree to" />
          <Field label="Other closing costs" value={closing} onChange={setClosing} suffix="%" hint={`Title, prorations, etc. Michigan transfer tax (${TRANSFER_TAX}%) is added automatically.`} />
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 22, padding: "clamp(18px, 3.5vw, 30px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))", gap: 10, marginBottom: 18 }}>
          <Stat label="Court buyout price" value={fmtUSD(r.courtPrice)} />
          <Stat label="Their share if sold" value={fmtUSD(r.saleNetShare)} />
          <Stat label="Minimum court clock" value="145+ days" />
        </div>

        <div className="s-eyebrow" style={{ margin: "4px 0 4px" }}>If the family settles it by a court buyout</div>
        <Row label={`Value of the whole home x ${r.S} of ${r.N} shares (MCL 600.3407)`} value={fmtUSD(r.courtPrice)} strong />
        <Row label="Same share of the equity after the mortgage and liens" value={fmtUSD(r.equityShare)} />

        <div className="s-eyebrow" style={{ margin: "18px 0 4px" }}>If the home is sold on the open market</div>
        <Row label="Sale price" value={fmtUSD(r.V)} />
        <Row label={`Commission, transfer tax & closing (${(num(commission) + TRANSFER_TAX + num(closing)).toFixed(2)}%)`} value={fmtUSD(r.costs)} negative />
        <Row label="Mortgage, liens & unpaid taxes" value={fmtUSD(r.M)} negative />
        <Row label="Net to all heirs" value={fmtUSD(r.saleNetTotal)} strong />
        <Row label="Net per owner" value={fmtUSD(r.perOwnerSale)} />
        <Row label={r.S === 1 ? "Net to the heir who wants to sell" : `Net to the ${r.S} heirs who want to sell`} value={fmtUSD(r.saleNetShare)} strong />

        <div style={{ marginTop: 16, padding: "14px 16px", borderRadius: 14, background: "var(--cream-2)", fontSize: 13.5, lineHeight: 1.6, color: "var(--s-ink)" }}>
          <strong>What the gap means:</strong>{" "}a buyout at the court&rsquo;s value pays the departing heirs{" "}
          {fmtUSD(r.courtPrice - r.saleNetShare)}{" "}more than their share of an open-market sale would net, before any mortgage
          adjustment, because nobody pays a commission. Heirs are free to agree on any price between the two figures and settle
          without court, which also avoids attorney and appraisal fees on both sides.
        </div>
        <p style={{ fontSize: 11, color: "var(--s-muted)", marginTop: 12, lineHeight: 1.6 }}>
          Estimate only, not legal or tax advice. Assumes equal shares. How a court treats a mortgage, unpaid taxes, or one heir&rsquo;s
          extra contributions is up to the court and the facts of your case. The 145-day figure adds the statutory minimum
          waiting periods after the court-ordered appraisal is filed; filing, service and the appraisal itself take additional time.
          Talk to a Michigan probate or real estate attorney before you file anything.
        </p>
      </div>

      <ToolLeadForm
        source="tool-heirs-buyout"
        intent="sell"
        heading="Get a free value opinion the whole family can see"
        subhead="Most heir disputes start with a disagreement about what the house is worth. A broker will prepare a written market analysis for the address, free, that every heir can review."
        cta="Get our value opinion →"
        context={context}
        successNote="Got it. A broker will pull the comps for the house and send a value opinion you can share with the family."
      />
    </div>
  );
}
