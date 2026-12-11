import localFont from "next/font/local";

/**
 * Public-site font pair (parallax redesign). Loaded here — NOT in the
 * root layout — so the CRM keeps its Geist/Cormorant stack and these
 * families are only preloaded on public pages via SiteShell.
 *
 * Self-hosted (OFL variable fonts, latin subset, from Fontsource) instead of
 * next/font/google: Vercel builds kept failing on a transient
 * "next/font/google queries have exactly one entry" fetch error.
 */
export const fraunces = localFont({
  src: "../fonts/fraunces.woff2",
  variable: "--font-fraunces",
  weight: "300 700",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-inter",
  weight: "300 700",
  display: "swap",
});

/** Body face for the user's template design system. */
export const manrope = localFont({
  src: "../fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "400 700",
  display: "swap",
});

/** Display face — huge light uppercase headlines (user's template). */
export const grotesk = localFont({
  src: "../fonts/space-grotesk.woff2",
  variable: "--font-grotesk",
  weight: "300 600",
  display: "swap",
});
