import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import { company } from "@/lib/config";
import { videos } from "@/lib/videos";
import { ChevronRight, Phone } from "lucide-react";

const BASE = "https://marketcenterrealty.com";

export const metadata: Metadata = {
  title: "Metro Detroit Real Estate Videos",
  description:
    "Short, data-backed videos on Metro Detroit and Oakland County real estate: neighborhoods, suburbs, schools, closing costs, loans and selling, from Real Estate Market Center.",
  alternates: { canonical: `${BASE}/videos` },
  openGraph: {
    title: "Metro Detroit Real Estate Videos",
    description: "Short, data-backed videos on Metro Detroit and Oakland County real estate from Real Estate Market Center.",
    type: "website",
    url: `${BASE}/videos`,
    siteName: company.name,
  },
  robots: { index: true, follow: true },
};

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

export default function VideosHub() {
  const list = [...videos].sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Real Estate Market Center videos",
    itemListElement: list.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE}/videos/${v.slug}`,
      name: v.title,
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Videos", item: `${BASE}/videos` },
    ],
  };

  return (
    <SiteShell>
      <main style={{ paddingTop: 24 }} className="bg-cream">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

        <section className="bg-cream" style={{ padding: "44px 0 24px" }}>
          <div className="container" style={{ maxWidth: 1100 }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--s-muted)", marginBottom: 24 }}>
              <a href="/">Home</a>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span style={{ color: "var(--navy)" }} aria-current="page">Videos</span>
            </nav>
            <div className="s-eyebrow">Watch</div>
            <h1 style={{ fontSize: "clamp(30px, 4.2vw, 50px)", lineHeight: 1.08, marginBottom: 14 }}>Metro Detroit Real Estate Videos</h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--s-muted)", maxWidth: 720, margin: 0 }}>
              Short, sourced videos on Metro Detroit neighborhoods, suburbs, schools and the costs of buying and selling. Each one links to its full written guide.
            </p>
          </div>
        </section>

        <section className="bg-cream" style={{ padding: "12px 0 72px" }}>
          <div className="container" style={{ maxWidth: 1100 }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 22, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
              {list.map((v) => (
                <li key={v.slug} style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
                  <a href={`/videos/${v.slug}`} style={{ display: "block", color: "inherit", textDecoration: "none" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      width={480}
                      height={360}
                      style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block", background: "#000" }}
                    />
                    <div style={{ padding: "14px 16px 18px" }}>
                      <h2 style={{ fontSize: 16.5, lineHeight: 1.35, margin: "0 0 8px" }}>{v.title}</h2>
                      <time dateTime={v.uploadDate} style={{ fontSize: 12.5, color: "var(--s-muted)" }}>{formatDate(v.uploadDate)}</time>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-cream-2" style={{ padding: "60px 0 84px", textAlign: "center" }}>
          <div className="container" style={{ maxWidth: 620 }}>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", marginBottom: 12 }}>Have a question we didn&apos;t cover?</h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "var(--s-muted)", marginBottom: 24 }}>
              Call {company.name} and talk to a local agent.
            </p>
            <a href={`tel:${company.phoneTel}`} className="btn btn-gold" aria-label={`Call ${company.name} at ${company.phone}`}>
              <Phone className="w-4 h-4" aria-hidden="true" />{company.phone}
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
