"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { company } from "@/lib/config";
import { fraunces, inter, manrope, grotesk } from "@/lib/site-fonts";
import { Star, Check, ExternalLink, Phone, MessageSquare } from "lucide-react";
import Image from "next/image";

const GOOGLE_REVIEW_URL = "https://g.page/r/CedXUjtrh5QfEBM/review";

type ReviewRequest = {
  id: string;
  name: string;
  service_type: string;
  service_area: string;
  status: string;
  rating: number | null;
};

export default function ClientReviewPage() {
  const params = useParams();
  const id = params.id as string;

  const [req, setReq] = useState<ReviewRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  // No rating screen and no pre-written reviews: every customer gets the same
  // Google review link (Google prohibits "review gating"), with optional
  // private feedback alongside it.
  const [step, setStep] = useState<"ask" | "feedback" | "done">("ask");
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("review_requests")
        .select("id, name, service_type, service_area, status, rating")
        .eq("id", id)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setReq(data);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  function markGoogleClicked() {
    if (!req) return;
    // Fire-and-forget: never hold up the customer on the way to Google.
    void supabase.from("review_requests").update({ status: "completed" }).eq("id", req.id);
  }

  async function submitFeedback() {
    if (!req || !feedback.trim()) return;
    setSubmitting(true);
    await supabase
      .from("review_requests")
      .update({ feedback, status: "feedback" })
      .eq("id", req.id);
    setStep("done");
    setSubmitting(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f2efe9] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E4501E] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className={`site-theme ${fraunces.variable} ${inter.variable} ${manrope.variable} ${grotesk.variable}`}>
        <div className="min-h-screen bg-cream flex items-center justify-center px-6">
          <div className="text-center" style={{ color: "var(--s-ink)" }}>
            <h1 style={{ fontSize: 26, marginBottom: 8 }}>Link not found</h1>
            <p style={{ color: "var(--s-muted)" }}>This review link may have expired or is invalid.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`site-theme ${fraunces.variable} ${inter.variable} ${manrope.variable} ${grotesk.variable}`}>
    <div className="min-h-screen bg-cream relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(228,80,30,0.08), transparent 60%)",
        }}
      />

      <main className="relative flex items-center justify-center min-h-screen px-6 py-16">
        <div className="w-full max-w-lg">
          {/* Logo */}
          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-2xl p-2" style={{ border: "1px solid var(--line)", boxShadow: "0 10px 30px -12px rgba(25,26,28,0.15)" }}>
              <Image
                src="/logo.png"
                alt={company.name}
                width={60}
                height={60}
                className="w-14 h-14 object-contain"
              />
            </div>
          </div>

          {/* Step: Ask (same for every customer) */}
          {step === "ask" && (
            <div className="text-center" style={{ color: "var(--s-ink)" }}>
              <div className="flex justify-center gap-1 mb-5" aria-hidden>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-7 h-7" style={{ color: "var(--s-gold)" }} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <h1 style={{ fontSize: "clamp(30px, 5vw, 40px)", lineHeight: 1.15, marginBottom: 12 }}>
                Hi {req?.name?.split(" ")[0]},
              </h1>
              <p style={{ fontSize: 17, color: "var(--s-muted)", marginBottom: 28, lineHeight: 1.6 }}>
                Thank you for working with {company.name}. Would you share your honest experience on Google? It takes about a
                minute and helps other families find us.
              </p>

              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={markGoogleClicked}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.01] active:scale-[0.99]"
                style={{ background: "var(--s-gold)", color: "#fff", boxShadow: "0 12px 40px -12px rgba(228,80,30,0.55)" }}
              >
                <MessageSquare className="w-5 h-5" />
                Leave a Google review
                <ExternalLink className="w-4 h-4" />
              </a>

              <div
                className="text-left mt-8 p-5 rounded-2xl"
                style={{ background: "#fff", border: "1px solid var(--line)", fontSize: 14.5, lineHeight: 1.7, color: "var(--s-ink)" }}
              >
                <div style={{ fontWeight: 600, marginBottom: 6 }}>In your own words, it helps to mention:</div>
                <ul style={{ paddingLeft: 18, margin: 0, color: "var(--s-muted)" }}>
                  <li>The city you bought or sold in{req?.service_area ? ` (${req?.service_area})` : ""}</li>
                  <li>Who you worked with</li>
                  <li>What went well, or what could have gone better</li>
                </ul>
              </div>

              <button
                onClick={() => setStep("feedback")}
                className="mt-6 underline underline-offset-4"
                style={{ fontSize: 14, color: "var(--s-muted)" }}
              >
                Rather share something privately with our team?
              </button>
            </div>
          )}

          {/* Optional private feedback (offered to everyone, never instead of Google) */}
          {step === "feedback" && (
            <div className="text-center" style={{ color: "var(--s-ink)" }}>
              <h1 style={{ fontSize: "clamp(24px, 4vw, 32px)", marginBottom: 12 }}>
                Tell us directly.
              </h1>
              <p style={{ color: "var(--s-muted)", marginBottom: 32 }}>
                This goes straight to our team and isn&rsquo;t posted anywhere. You&rsquo;re still welcome to leave a
                public Google review too.
              </p>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="What would you like us to know?"
                aria-label="Your feedback"
                rows={4}
                className="w-full px-5 py-4 rounded-xl resize-none transition-all focus:ring-2 focus:ring-[#C8A24C] focus:outline-none"
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  color: "var(--s-ink)",
                }}
              />

              <button
                onClick={submitFeedback}
                disabled={submitting || !feedback.trim()}
                className="mt-4 w-full px-6 py-4 rounded-xl font-semibold transition-all disabled:opacity-50"
                style={{ background: "var(--navy)", color: "#fff" }}
              >
                {submitting ? "Sending…" : "Send Private Feedback"}
              </button>

              <p className="mt-4" style={{ fontSize: 12, color: "var(--s-muted)" }}>
                Private. A team member will follow up personally.
              </p>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={markGoogleClicked}
                className="inline-flex items-center gap-2 mt-6 underline underline-offset-4"
                style={{ fontSize: 14, color: "var(--s-muted)" }}
              >
                Leave a public Google review instead <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Step: Done */}
          {step === "done" && (
            <div className="text-center" style={{ color: "var(--s-ink)" }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(47,158,99,0.14)", color: "#2f9e63" }}
              >
                <Check className="w-8 h-8" strokeWidth={2.5} />
              </div>
              <h1 style={{ fontSize: "clamp(24px, 4vw, 32px)", marginBottom: 12 }}>
                Thank you, {req?.name?.split(" ")[0]}.
              </h1>
              <p style={{ color: "var(--s-muted)", marginBottom: 32 }}>
                Your response has been received. We truly appreciate you taking
                the time.
              </p>
              <a href={`tel:${company.phoneTel}`} className="btn btn-navy">
                <Phone className="w-4 h-4" />
                Call {company.phone}
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
    </div>
  );
}
