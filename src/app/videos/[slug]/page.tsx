import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import { company } from "@/lib/config";
import { videos, getVideo, videoDateTime } from "@/lib/videos";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";

const BASE = "https://marketcenterrealty.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

function thumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) return {};
  const url = `${BASE}/videos/${v.slug}`;
  return {
    title: `${v.title} (Video)`,
    description: v.description,
    alternates: { canonical: url },
    openGraph: {
      title: v.title,
      description: v.description,
      type: "video.other",
      url,
      siteName: company.name,
      images: [{ url: thumb(v.youtubeId), width: 1280, height: 720, alt: v.title }],
      videos: [{ url: `https://www.youtube.com/embed/${v.youtubeId}`, width: 1280, height: 720 }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function VideoWatchPage({ params }: Props) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();

  const url = `${BASE}/videos/${v.slug}`;
  const hostUrl = `${BASE}${v.hostPage}`;

  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: [thumb(v.youtubeId), `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`],
    uploadDate: videoDateTime(v.uploadDate),
    duration: v.durationISO,
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    url,
    ...(v.transcript ? { transcript: v.transcript.join("\n") } : {}),
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: { "@type": "ImageObject", url: `${BASE}/mcr-logo-color-3d.png` },
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Videos", item: `${BASE}/videos` },
      { "@type": "ListItem", position: 3, name: v.title, item: url },
    ],
  };

  return (
    <SiteShell hideOverlays>
      <main style={{ paddingTop: 24 }} className="bg-cream">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

        {/* Title + player: the video is the primary content, above the fold. */}
        <section className="bg-cream" style={{ padding: "36px 0 28px" }}>
          <div className="container" style={{ maxWidth: 960 }}>
            <nav aria-label="Breadcrumb" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--s-muted)", marginBottom: 20 }}>
              <a href="/">Home</a>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <a href="/videos">Videos</a>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span style={{ color: "var(--navy)" }} aria-current="page">Video</span>
            </nav>
            <h1 style={{ fontSize: "clamp(26px, 3.6vw, 42px)", lineHeight: 1.12, marginBottom: 20 }}>{v.title}</h1>
            <iframe
              src={`https://www.youtube.com/embed/${v.youtubeId}?rel=0`}
              title={v.title}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: 16, border: "1px solid var(--line)", background: "#000", display: "block" }}
            />
            <p style={{ fontSize: 12.5, color: "var(--s-muted)", margin: "12px 0 0" }}>
              Published <time dateTime={v.uploadDate}>{formatDate(v.uploadDate)}</time> by {company.name}
            </p>
          </div>
        </section>

        {/* About + guide link */}
        <section className="bg-cream" style={{ padding: "8px 0 44px" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <h2 style={{ fontSize: "clamp(21px, 2.6vw, 28px)", marginBottom: 12 }}>About this video</h2>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--s-ink)", marginBottom: 22 }}>{v.description}</p>
            <a href={v.hostPage} className="btn btn-gold" aria-label={`Read the full guide: ${v.title}`}>
              Read the full guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Transcript (on-screen text). Videos without captions skip this: their
            description above already says everything, and repeating it adds nothing. */}
        {v.transcript && (
          <section className="bg-cream-2" style={{ padding: "52px 0" }}>
            <div className="container" style={{ maxWidth: 860 }}>
              <h2 style={{ fontSize: "clamp(21px, 2.6vw, 28px)", marginBottom: 8 }}>Transcript / on-screen text</h2>
              <p style={{ fontSize: 13, color: "var(--s-muted)", marginBottom: 20 }}>
                This video has no voiceover. Below is the text shown on screen, in order.
              </p>
              <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                {v.transcript.map((cue, i) => (
                  <li key={i} style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 14, padding: "14px 18px", fontSize: 15, lineHeight: 1.7, color: "var(--s-ink)", whiteSpace: "pre-line" }}>
                    {cue}
                  </li>
                ))}
              </ol>
              <p style={{ marginTop: 24, fontSize: 14.5 }}>
                <a href={v.hostPage} style={{ color: "var(--s-gold-ink)", fontWeight: 600, textDecoration: "none" }}>
                  Read the full guide <span aria-hidden="true">→</span>
                </a>
                <span style={{ color: "var(--s-muted)" }}> · {hostUrl.replace("https://", "")}</span>
              </p>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-cream" style={{ padding: "60px 0 84px", textAlign: "center" }}>
          <div className="container" style={{ maxWidth: 620 }}>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", marginBottom: 12 }}>Questions about this market?</h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "var(--s-muted)", marginBottom: 24 }}>
              Talk to a local agent at {company.name}, backed by 115+ Google reviews.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={`tel:${company.phoneTel}`} className="btn btn-gold" aria-label={`Call ${company.name} at ${company.phone}`}>
                <Phone className="w-4 h-4" aria-hidden="true" />{company.phone}
              </a>
              <a href="/videos" className="btn btn-ghost">More videos <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
