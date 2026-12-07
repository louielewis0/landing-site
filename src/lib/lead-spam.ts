/**
 * Junk-lead filter for POST /api/lead.
 *
 * The public forms (especially /contact, the yard-sign QR form) attract three
 * kinds of junk that are not buyers or sellers:
 *   1. Vendor pitches (AI receptionists, lending, SEO, "reply STOP").
 *   2. "Family office wants to back your agency" spam from rotating domains.
 *   3. Fake-buyer scams: out-of-state number, "text me / iMessage only",
 *      no city, budget, or property named.
 *
 * Junk is still SAVED (status "dead", message tagged) so a real lead can never
 * be lost. It just skips the phone/email alert and stays off the work queues.
 * To revive a false positive, change its status back to "new" in /crm.
 */

const VENDOR_PATTERNS: [RegExp, string][] = [
  [/reply\s*["“']?\s*stop/i, "opt-out footer"],
  [/\bunsubscribe\b/i, "opt-out footer"],
  [/family office/i, "investor pitch"],
  [/backing real estate (agencies|brokerages|companies)/i, "investor pitch"],
  [/still helping buyers find homes/i, "investor pitch"],
  [/\bAI (receptionist|assistant|agent)s?\b/i, "vendor pitch"],
  [/line of credit|working capital|merchant cash|funding for (your )?(business|brokerage)/i, "lending pitch"],
  [/\b(seo|backlinks?|guest post|web ?design|website redesign|google ranking|lead generation services?)\b/i, "marketing pitch"],
  [/\b(free (demo|trial)|book a demo|reply ["“']?(demo|yes))\b/i, "vendor pitch"],
  [/\bI (put together|built|made|created) (a|this) (page|video|audit|mockup) for\b/i, "vendor pitch"],
  [/\bwe (set up|build|help) (ai|brokers|agents|real estate (agencies|teams|companies))/i, "vendor pitch"],
];

// Repeat offenders. Add numbers/domains here as new spam shows up.
const BLOCKED_PHONES = new Set(["3152381720"]);
const BLOCKED_EMAIL_DOMAIN = [/@team\.[a-z0-9-]+\.co$/i, /@24desk\./i, /@heylending\./i];

// Michigan area codes. A non-Michigan number alone is NOT junk (people
// relocate); it only counts alongside the fake-buyer signals below.
const MI_AREA_CODES = new Set(["231", "248", "269", "313", "517", "586", "616", "679", "734", "810", "906", "947", "989"]);

const TEXT_ONLY = /\b(text me|imessage|text only|via text|prefer (texting|text))\b/i;
const SCRIPTED_BUYER =
  /\b(looking (to buy|for the right home|for a (home|house))|connect with an? (experienced|good|suitable) (real estate )?(agent|realtor)|suitable realtor|not (ai|automated)|schedule any (phone )?calls)\b/i;
// Anything concrete a real Metro Detroit lead tends to mention.
const SPECIFIC =
  /\b(\d{3,6} [a-z]|street|st\.|rd\b|road|ave|drive|dr\.|lane|ln\b|court|ct\b|\$ ?\d|\d+k\b|budget|bed|bath|sq|acre|lake|school|sign|listing|mls|troy|birmingham|bloomfield|rochester|novi|northville|auburn|oakland|macomb|detroit|warren|sterling|royal oak|ferndale|farmington|southfield|clarkston|orion|shelby|macomb|canton|plymouth|livonia|michigan|\bmi\b)/i;

export type SpamVerdict = { spam: false } | { spam: true; reason: string };

export function classifyLead(input: {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  message?: string | null;
}): SpamVerdict {
  const msg = (input.message ?? "").trim();
  const email = (input.email ?? "").trim().toLowerCase();
  const digits = (input.phone ?? "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

  if (digits && BLOCKED_PHONES.has(digits)) return { spam: true, reason: "blocked phone" };
  if (email && BLOCKED_EMAIL_DOMAIN.some((rx) => rx.test(email)))
    return { spam: true, reason: "blocked email domain" };

  for (const [rx, reason] of VENDOR_PATTERNS) {
    if (rx.test(msg)) return { spam: true, reason };
  }

  // Fake-buyer scam: needs ALL of: out-of-state number, "text me / iMessage",
  // a scripted buyer line, and nothing specific (no place, price, or property).
  const outOfState = digits.length === 10 && !MI_AREA_CODES.has(digits.slice(0, 3));
  if (outOfState && TEXT_ONLY.test(msg) && SCRIPTED_BUYER.test(msg) && !SPECIFIC.test(msg)) {
    return { spam: true, reason: "fake-buyer scam pattern" };
  }

  return { spam: false };
}
