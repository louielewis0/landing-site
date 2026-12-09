import { getVideoByYoutubeId } from "@/lib/videos";

const BASE = "https://marketcenterrealty.com";

export type VideoEmbedData = {
  /**
   * YouTube video ID (e.g. "hkycNn-wRis"). When set, the page embeds the YouTube
   * video and the VideoObject schema points at it, so the views and the Google
   * video result accrue to the channel. Takes precedence over src/poster.
   */
  youtubeId?: string;
  /** Public path to the self-hosted mp4, e.g. "/videos/most-expensive.mp4" (used when no youtubeId) */
  src?: string;
  /** Public path to the poster/thumbnail image, e.g. "/videos/most-expensive.png" (used when no youtubeId) */
  poster?: string;
  title: string;
  description: string;
  uploadDate: string; // ISO date, e.g. "2026-11-11" (normalized to a full datetime w/ timezone below)
  durationISO: string; // ISO 8601, e.g. "PT1M1S"
};

/**
 * Google's VideoObject requires uploadDate to be a full ISO 8601 datetime WITH a
 * timezone. A bare "YYYY-MM-DD" triggers GSC's "missing a timezone" / "invalid
 * datetime" warnings, so pad a date-only value to noon Eastern (-05:00).
 */
function normalizeUploadDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00-05:00` : value;
}

const frame = {
  width: "100%",
  aspectRatio: "16 / 9",
  borderRadius: 16,
  border: "1px solid var(--line)",
  background: "#000",
  display: "block",
} as const;

/**
 * Renders a video player plus VideoObject structured data, turning the host page
 * into a proper "watch page" Google can index, so the page can win a video
 * thumbnail in search results. With a youtubeId it embeds the channel's YouTube
 * video (embedUrl schema); otherwise it plays the self-hosted mp4 (contentUrl).
 */
export default function VideoEmbed({ youtubeId, src, poster, title, description, uploadDate, durationISO }: VideoEmbedData) {
  const media = youtubeId
    ? {
        thumbnailUrl: [
          `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
          `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
        ],
        embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
        url: `https://www.youtube.com/watch?v=${youtubeId}`,
      }
    : { thumbnailUrl: [`${BASE}${poster}`], contentUrl: `${BASE}${src}` };
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description,
    ...media,
    uploadDate: normalizeUploadDate(uploadDate),
    duration: durationISO,
    publisher: {
      "@type": "Organization",
      name: "Real Estate Market Center",
      logo: { "@type": "ImageObject", url: `${BASE}/mcr-logo-color-3d.png` },
    },
  };
  // Link to the dedicated /videos/<slug> watch page when this video has one.
  const watchPage = youtubeId ? getVideoByYoutubeId(youtubeId) : undefined;
  return (
    <section className="bg-cream" style={{ padding: "6px 0 44px" }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            title={title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ ...frame, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" }}
          />
        ) : (
          <video controls preload="none" poster={poster} aria-label={title} style={frame}>
            <source src={src} type="video/mp4" />
          </video>
        )}
        {watchPage && (
          <p style={{ margin: "12px 0 0", fontSize: 13.5, textAlign: "right" }}>
            <a
              href={`/videos/${watchPage.slug}`}
              aria-label={`Watch on its own page: ${watchPage.title}`}
              style={{ color: "var(--s-gold-ink)", fontWeight: 600, textDecoration: "none" }}
            >
              Watch on its own page <span aria-hidden="true">→</span>
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
