import { videos, durationSeconds, videoDateTime } from "@/lib/videos";

const BASE = "https://marketcenterrealty.com";

export const dynamic = "force-static";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

/**
 * Google video sitemap for the /videos/<slug> watch pages. Submit
 * https://marketcenterrealty.com/video-sitemap.xml in Search Console.
 */
export function GET() {
  const urls = videos
    .map(
      (v) => `  <url>
    <loc>${BASE}/videos/${v.slug}</loc>
    <video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg</video:thumbnail_loc>
      <video:title>${esc(v.title)}</video:title>
      <video:description>${esc(v.description)}</video:description>
      <video:player_loc>https://www.youtube.com/embed/${v.youtubeId}</video:player_loc>
      <video:duration>${durationSeconds(v.durationISO)}</video:duration>
      <video:publication_date>${videoDateTime(v.uploadDate)}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
