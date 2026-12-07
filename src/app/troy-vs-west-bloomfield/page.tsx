import type { Metadata } from "next";
import { plugFaq } from "@/lib/config";
import SiteShell from "@/components/site/SiteShell";
import VideoEmbed from "@/components/site/VideoEmbed";
import { company } from "@/lib/config";
import { citations, rankedCities } from "@/lib/best-suburbs-guide";
import { ArrowRight, ChevronRight, CalendarDays, Landmark, Scale, Phone, MapPin } from "lucide-react";

const BASE = "https://marketcenterrealty.com";
const SLUG = "troy-vs-west-bloomfield";
const URL = `${BASE}/${SLUG}`;

export const metadata: Metadata = {
  title: "Troy vs West Bloomfield (2026): Same Price, Opposite Lifestyles",
  description:
    "Troy and West Bloomfield cost almost the same (~$470K) but offer completely different things — top-3 schools and a corporate corridor vs lake living and diversity. Compared with sourced 2026 data. By a Metro Detroit brokerage.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Troy vs West Bloomfield (2026): Same Price, Opposite Lifestyles",
    description: "Nearly identical price, very different value — schools vs lakes, compared with sourced data.",
    type: "article",
    locale: "en_US",
    url: URL,
  },
};

const CITED_IDS = [1, 2, 3, 4, 7];

const faqs = [
  {
    question: "Which is more expensive, Troy or West Bloomfield?",
    answer:
      "They're nearly tied — Troy's typical home value is $472,471 and West Bloomfield's is $466,635 (Zillow, June 2026), a difference of under $6,000. This is one of the closest price matchups in Metro Detroit, which is exactly why the decision comes down to what each place offers rather than what it costs.",
  },
  {
    question: "Which has better schools?",
    answer:
      "Troy, clearly, on the rankings: the Troy School District ranks #3 of Michigan's 538 districts (Niche, 2026) versus the West Bloomfield School District at #30. Both are well above average, but if a top-tier district is the priority at this price, Troy is the stronger pick. West Bloomfield is also served in parts by other districts, so verify the exact attendance area for any address.",
  },
  {
    question: "What do you get in West Bloomfield that you don't in Troy?",
    answer:
      "Lakes. West Bloomfield is a township built around Cass, Pine, Orchard, Walnut, and other lakes, so lakefront and lake-access homes are a normal option — Troy has no comparable lake inventory. West Bloomfield also has one of Oakland County's most culturally diverse communities. Troy, in turn, offers a higher-ranked school district and a major corporate employment corridor West Bloomfield doesn't.",
  },
  {
    question: "Which is better for families?",
    answer:
      "For families weighting school rank, Troy (#3) edges out West Bloomfield (#30) at essentially the same price. But 'better for families' depends on the family — if lake access, a diverse community, and a quieter township feel matter more than a few rungs of school ranking, West Bloomfield is the better fit. Same budget, genuinely different family life.",
  },
  {
    question: "If they cost the same, how do I choose?",
    answer:
      "Lifestyle decides it. Choose Troy for the top-3 school district, the I-75/Big Beaver corporate corridor, and strong value retention. Choose West Bloomfield for lake living, community diversity, and a township pace. It's rare to find two suburbs this close in price and this different in character — which makes the choice unusually clean.",
  },
];

export default function TroyVsWestBloomfieldPage() {
  const troy = rankedCities.find((c) => c.city === "Troy")!;
  const wb = rankedCities.find((c) => c.city === "West Bloomfield")!;
  const sources = citations.filter((c) => CITED_IDS.includes(c.id));

  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: "Troy vs West Bloomfield (2026): Same Price, Opposite Lifestyles",
    datePublished: "2026-09-21", dateModified: "2026-09-21", url: URL,
    author: { "@type": "Organization", name: company.name, url: BASE },
    publisher: { "@type": "Organization", name: company.name, url: BASE },
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plugFaq(f.answer) } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Troy vs West Bloomfield", item: URL },
    ],
  };

  const rows: { label: string; troy: string; wb: string; cite: string }[] = [
    { label: "Typical home value (Jun 2026)", troy: troy.stats.zhvi, wb: wb.stats.zhvi, cite: "¹" },
    { label: "1-yr change, value index", troy: troy.stats.zhviYoY, wb: wb.stats.zhviYoY, cite: "¹" },
    { label: "Median sale price (3 mo ending May 2026)", troy: troy.stats.medianSale, wb: wb.stats.medianSale, cite: "⁴" },
    { label: "Median days on market", troy: troy.stats.dom, wb: wb.stats.dom, cite: "⁴" },
    { label: "Population (2020 Census)", troy: troy.stats.population, wb: wb.stats.population, cite: "²" },
    { label: "School district (Niche 2026)", troy: "Troy SD — #3 in MI", wb: "West Bloomfield SD — #30 in MI", cite: "³" },
    { label: "Signature draw", troy: "Top schools + corporate corridor", wb: "Lake living + diversity", cite: "" },
  ];

  return (
    <SiteShell>
      <main style={{ paddingTop: 24 }} className="bg-cream">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

        <section className="bg-cream" style={{ padding: "50px 0 60px" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--s-muted)", marginBottom: 34 }}>
              <a href="/">Home</a><ChevronRight className="w-3 h-3" /><span style={{ color: "var(--navy)" }}>Troy vs West Bloomfield</span>
            </nav>
            <div className="s-eyebrow"><Scale className="w-3 h-3" style={{ marginRight: 2 }} />Head to head · 2026</div>
            <h1 style={{ fontSize: "clamp(32px, 4.4vw, 54px)", lineHeight: 1.12, marginBottom: 22 }}>Troy vs West Bloomfield: Same Price, Opposite Lifestyles</h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", fontSize: 12.5, color: "var(--s-muted)", marginBottom: 34 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><CalendarDays className="w-3.5 h-3.5" style={{ color: "var(--s-gold)" }} />Published September 21, 2026 · vintage stated per figure</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Landmark className="w-3.5 h-3.5" style={{ color: "var(--s-gold)" }} />By {company.name} — headquartered in Troy, selling in both</span>
            </div>
            <div className="reveal" style={{ borderRadius: "var(--s-radius)", border: "1px solid rgba(217,118,47,0.3)", background: "rgba(217,118,47,0.06)", padding: 30 }}>
              <div className="s-eyebrow">The short answer</div>
              <p style={{ fontSize: 16.5, lineHeight: 1.8, color: "var(--s-ink)" }}>
                These two cost almost exactly the same — $472,471 in Troy vs $466,635 in West Bloomfield
                (Zillow, June 2026), under $6,000 apart — yet buy completely different lives. <strong>Troy</strong>{" "}
                gives you Michigan&rsquo;s #3 school district and a corporate employment corridor.
                <strong> West Bloomfield</strong>{" "}gives you lake living and one of Oakland County&rsquo;s most
                diverse communities, with a #30 district. Same budget, opposite priorities — so the choice is
                unusually clean: schools and commute, or lakes and community. Everything below is sourced.
              </p>
            </div>
          </div>
        </section>

        <VideoEmbed
          youtubeId="Vm2k7Xek9xg"
          title="Troy vs West Bloomfield, MI (2026): Same Price, Opposite Lives"
          description="Troy vs West Bloomfield, Michigan: typical home values only $5,836 apart (Zillow, June 2026), but Troy's school district ranks 3rd in Michigan vs West Bloomfield's 30th (Niche 2026), while West Bloomfield wins on lakes."
          uploadDate="2026-12-07"
          durationISO="PT33S"
        />

        <section className="bg-cream-2" style={{ padding: "70px 0" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="reveal"><div className="s-eyebrow">Head to head</div><h2 style={{ fontSize: "clamp(26px, 3.2vw, 38px)", marginBottom: 26 }}>The numbers, side by side</h2></div>
            <div className="reveal" style={{ overflowX: "auto", borderRadius: "var(--s-radius)", border: "1px solid var(--line)", background: "#fff" }}>
              <table style={{ width: "100%", textAlign: "left", fontSize: 13.5, minWidth: 620, borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--line)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--s-muted)" }}>
                    <th style={{ padding: "16px 20px", fontWeight: 600 }}>Metric</th>
                    <th style={{ padding: "16px 20px", fontWeight: 600 }}>Troy</th>
                    <th style={{ padding: "16px 20px", fontWeight: 600 }}>West Bloomfield</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} style={{ borderTop: "1px solid var(--line)" }}>
                      <td style={{ padding: "15px 20px", color: "var(--s-muted)" }}>{r.label}{r.cite && <sup style={{ color: "var(--s-gold)" }}>{r.cite}</sup>}</td>
                      <td style={{ padding: "15px 20px", fontWeight: 600, color: "var(--s-ink)", fontVariantNumeric: "tabular-nums" }}>{r.troy}</td>
                      <td style={{ padding: "15px 20px", fontWeight: 600, color: "var(--s-ink)", fontVariantNumeric: "tabular-nums" }}>{r.wb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: 11, color: "var(--s-muted)", marginTop: 14 }}>Superscripts refer to the numbered sources at the end of this page.</p>
          </div>
        </section>

        <section className="bg-cream" style={{ padding: "80px 0" }}>
          <div className="container" style={{ maxWidth: 860, display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            <div className="reveal" style={{ borderRadius: "var(--s-radius)", border: "1px solid var(--line)", background: "#fff", padding: 30 }}>
              <h2 style={{ fontSize: 24, marginBottom: 14 }}>Choose Troy if…</h2>
              <ul style={{ display: "grid", gap: 10, fontSize: 14.5, lineHeight: 1.7, color: "var(--s-ink)", paddingLeft: 18 }}>
                <li>The #3 school district is the priority at this price</li>
                <li>You commute along I-75 / Big Beaver or work in Troy&rsquo;s corporate corridor</li>
                <li>You want strong long-term value retention</li>
                <li>Lakes aren&rsquo;t a must-have</li>
              </ul>
              <a href={`/${troy.citySlug}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "var(--s-gold)", fontWeight: 600, marginTop: 18 }}>Full Troy guide <ArrowRight className="w-3.5 h-3.5" /></a>
            </div>
            <div className="reveal" style={{ borderRadius: "var(--s-radius)", border: "1px solid var(--line)", background: "#fff", padding: 30 }}>
              <h2 style={{ fontSize: 24, marginBottom: 14 }}>Choose West Bloomfield if…</h2>
              <ul style={{ display: "grid", gap: 10, fontSize: 14.5, lineHeight: 1.7, color: "var(--s-ink)", paddingLeft: 18 }}>
                <li>Lake living is the draw — lakefront and lake-access are normal options</li>
                <li>A diverse, established community matters to you</li>
                <li>A strong (#30) district is enough for your family</li>
                <li>You want a township pace over a corporate-corridor feel</li>
              </ul>
              <a href={`/${wb.citySlug}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "var(--s-gold)", fontWeight: 600, marginTop: 18 }}>Full West Bloomfield guide <ArrowRight className="w-3.5 h-3.5" /></a>
            </div>
          </div>
        </section>

        <section className="bg-cream-2" style={{ padding: "80px 0" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="reveal"><div className="s-eyebrow">FAQ</div><h2 style={{ fontSize: "clamp(26px, 3.2vw, 38px)", marginBottom: 30 }}>Common questions, answered directly</h2></div>
            <div style={{ display: "grid", gap: 12 }}>
              {faqs.map((f) => (
                <details key={f.question} className="reveal" style={{ borderRadius: 18, border: "1px solid var(--line)", background: "#fff", padding: "20px 24px" }}>
                  <summary style={{ fontSize: 15.5, fontWeight: 600, color: "var(--s-ink)", cursor: "pointer" }}>{f.question}</summary>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--s-muted)", marginTop: 12 }}>{plugFaq(f.answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream" style={{ padding: "60px 0" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="s-eyebrow">Sources</div>
            <ol style={{ display: "grid", gap: 14, fontSize: 13, color: "var(--s-muted)", listStyle: "none", padding: 0 }}>
              {sources.map((s) => (
                <li key={s.id} style={{ display: "flex", gap: 12 }}>
                  <span style={{ color: "var(--s-gold)", flexShrink: 0 }}>{s.id}.</span>
                  <span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>{s.label}</a>
                    <span style={{ opacity: 0.7 }}> — accessed {s.accessed}.</span>
                    {s.note && <span style={{ display: "block", opacity: 0.7, marginTop: 4 }}>{s.note}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <p style={{ fontSize: 13, color: "var(--s-muted)", marginTop: 18 }}>
              More matchups:{" "}
              <a href="/troy-vs-rochester-hills" style={{ color: "var(--s-gold)", fontWeight: 600 }}>Troy vs Rochester Hills</a>{" "}·{" "}
              <a href="/west-bloomfield-vs-bloomfield-hills" style={{ color: "var(--s-gold)", fontWeight: 600 }}>West Bloomfield vs Bloomfield Hills</a>{" "}·{" "}
              <a href="/luxury-homes-in-troy" style={{ color: "var(--s-gold)", fontWeight: 600 }}>Luxury homes in Troy</a>.
            </p>
          </div>
        </section>

        <section className="bg-cream-2" style={{ padding: "80px 0 100px", textAlign: "center" }}>
          <div className="container" style={{ maxWidth: 640 }}>
            <h2 style={{ fontSize: "clamp(26px, 3.4vw, 40px)", marginBottom: 14 }}>Schools or lakes at the same price?</h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "var(--s-muted)", marginBottom: 30 }}>
              Tell us what your family values most and we&rsquo;ll point you to the right one — and the
              neighborhoods within each that fit your budget best.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/home-value" className="btn btn-gold">Ask us which fits <ArrowRight className="w-4 h-4" /></a>
              <a href={`tel:${company.phoneTel}`} className="btn btn-ghost"><Phone className="w-4 h-4" />{company.phone}</a>
            </div>
            <p style={{ fontSize: 12, color: "var(--s-muted)", marginTop: 26, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <MapPin className="w-3.5 h-3.5" style={{ color: "var(--s-gold)" }} />{company.address}
            </p>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
