import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  Sparkles,
  ShieldCheck,
  Database,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  const heroTitleParts = (cms.hero_title || "").split("—");
  const hasEmDash = heroTitleParts.length > 1;

  const bentoSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
    "lg:col-span-6",
    "lg:col-span-6",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-x-clip">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Full-Bleed Centered Theatrical Stage Hero */}
        <section className="relative pt-14 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
          {/* Glowing Ambient Radial Aurora / Spotlight Blurs */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[56rem] h-[30rem] rounded-full bg-violet-600/25 blur-[140px]" />
          <div className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/4 w-[38rem] h-[22rem] rounded-full bg-fuchsia-500/20 blur-[130px]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {cms.hero_badge && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/15 text-fuchsia-300 backdrop-blur-md shadow-[0_0_24px_rgba(168,85,247,0.2)] mb-7">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                <span>{cms.hero_badge}</span>
              </div>
            )}

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight leading-[1.04] max-w-5xl mx-auto">
              {hasEmDash ? (
                <>
                  <span className="text-[#FAFAFA]">{heroTitleParts[0].trim()}</span>
                  <span className="block mt-2 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                    — {heroTitleParts.slice(1).join("—").trim()}
                  </span>
                </>
              ) : (
                <span className="bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA] to-violet-300 bg-clip-text text-transparent">
                  {cms.hero_title}
                </span>
              )}
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mt-6 leading-relaxed">
              {cms.hero_subtitle}
            </p>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mt-9">
              <Link
                href={cms.hero_cta_link || "/contact"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-[0_0_28px_rgba(168,85,247,0.45)] hover:shadow-[0_0_36px_rgba(236,72,153,0.55)] transition-all"
              >
                {cms.hero_cta_text || "Get Started"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              {cms.hero_secondary_cta_text && (
                <Link
                  href={cms.hero_secondary_cta_link || "#erp-showcase"}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-white/[0.04] hover:bg-white/[0.08] text-[#FAFAFA] border border-white/15 hover:border-fuchsia-400/40 backdrop-blur-md transition-all"
                >
                  {cms.hero_secondary_cta_text}
                </Link>
              )}
            </div>

            {/* Subtle Trust Markers */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Powered by Laravel ERP Backend
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-fuchsia-400" /> Admin-Editable CMS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Real-Time Contact Inbox Sync
              </span>
            </div>

            {/* Optional CMS Hero Image */}
            {cms.hero_image_url ? (
              <div className="mt-10 max-w-4xl mx-auto rounded-3xl p-[1px] bg-gradient-to-r from-violet-500/40 via-fuchsia-500/40 to-violet-500/40">
                <img
                  src={cms.hero_image_url}
                  alt={cms.site_name}
                  className="w-full h-64 sm:h-80 object-cover rounded-[calc(1.5rem-1px)]"
                />
              </div>
            ) : null}

            {/* Floating Glass "Live Stage Metrics" Dock */}
            <div className="mt-14 max-w-5xl mx-auto rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.7),0_0_40px_rgba(168,85,247,0.1)] overflow-hidden text-left">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                    <Database className="w-3 h-3" />
                    {connected ? "Live API" : "Ready"}
                  </span>
                  <span className="text-xs font-medium text-zinc-400">
                    Live Stage Metrics · <strong className="text-[#FAFAFA]">{cms.site_name}</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                  <div
                    key={idx}
                    className="p-6 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-[#FAFAFA] via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                      {st.value}
                      <span>{st.suffix || ""}</span>
                    </div>
                    <div className="text-xs font-medium text-zinc-400 mt-1.5 uppercase tracking-wider">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Asymmetric Dark Glass Bento Grid */}
        <section className="relative py-24 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/25 mb-4">
                <Layers className="w-3.5 h-3.5" /> Integrated ERP Modules
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-zinc-400 mt-3.5 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className={`${
                    bentoSpans[idx] || "lg:col-span-4"
                  } group relative rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-fuchsia-400/40 p-7 transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden backdrop-blur-md`}
                >
                  {/* Glowing top-edge gradient accent */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-fuchsia-500/70 opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-violet-600/10 group-hover:bg-fuchsia-500/15 blur-3xl transition-colors" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 border border-violet-400/30 flex items-center justify-center font-display font-bold text-sm text-violet-200 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                        0{idx + 1}
                      </span>
                      {feat.badge && (
                        <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.05] text-fuchsia-300 border border-white/10">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#FAFAFA] tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="relative py-24 border-y border-white/10 bg-[#09090B] overflow-hidden"
        >
          <div className="pointer-events-none absolute top-0 left-1/4 w-[36rem] h-[22rem] rounded-full bg-violet-600/15 blur-[140px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 w-[32rem] h-[20rem] rounded-full bg-fuchsia-500/10 blur-[140px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/25 mb-4">
                  <Database className="w-3.5 h-3.5" /> Connected Laravel ERP Data
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-zinc-400 mt-3 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-xs text-zinc-400 shrink-0">
                API Endpoint:{" "}
                <code className="bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-full font-mono text-violet-300">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Backstage Production Workflow Timeline */}
        <section className="relative py-24 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/[0.04] text-violet-300 border border-white/10 mb-4">
                Backstage Production Timeline
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
                How We Deliver Seamless Results
              </h2>
              <p className="text-zinc-400 mt-3 leading-relaxed">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="relative">
              {/* Glowing Horizontal Violet Connector Line */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-gradient-to-r from-violet-500/20 via-fuchsia-500/70 to-violet-500/20"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {APP_CONFIG.workflowSteps.map((ws) => (
                  <div key={ws.step} className="relative flex flex-col items-start lg:items-center lg:text-center">
                    {/* Circular Numbered Stage Node */}
                    <div className="relative z-10 w-12 h-12 rounded-full bg-[#09090B] border border-violet-400/50 shadow-[0_0_24px_rgba(168,85,247,0.4)] flex items-center justify-center font-display font-extrabold text-sm text-fuchsia-300 mb-6">
                      {ws.step}
                    </div>
                    <div className="w-full flex-1 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-violet-400/40 p-6 transition-all">
                      <h3 className="font-display font-bold text-[#FAFAFA] text-lg">
                        {ws.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                        {ws.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Client Testimonials (Dark Translucent Spotlight Cards) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="relative py-24 border-t border-white/10 bg-[#09090B] overflow-hidden">
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[20rem] rounded-full bg-fuchsia-600/10 blur-[140px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-14">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-fuchsia-300 mb-3">
                  <ShieldCheck className="w-4 h-4 text-violet-400" /> Verified Feedback
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
                  Trusted by Clients & Stakeholders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="group relative rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-fuchsia-400/35 p-7 flex flex-col justify-between gap-6 backdrop-blur-md transition-all overflow-hidden"
                  >
                    <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-28 rounded-full bg-violet-500/15 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity" />

                    <div className="relative z-10 space-y-4">
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-4 h-4 text-fuchsia-400 fill-fuchsia-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-zinc-200 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="relative z-10 pt-4 border-t border-white/10">
                      <div className="font-display font-bold text-[#FAFAFA] text-sm">
                        {t.name}
                      </div>
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {t.role} · {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        <section className="py-24 bg-[#09090B] border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/[0.04] text-fuchsia-300 border border-white/10 mb-4">
                Production Intel
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-400 mt-3">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Dramatic Bottom CTA Banner with 1px Violet-to-Fuchsia Gradient Border */}
        <section className="py-20 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[2rem] p-[1px] bg-gradient-to-r from-violet-500/80 via-fuchsia-500/80 to-violet-500/50 shadow-[0_0_70px_rgba(168,85,247,0.22)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-[#0D0A14] p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                {/* Radial Spotlight Glow */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-fuchsia-500/20 blur-[110px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-violet-600/25 blur-[110px]" />

                <div className="relative z-10 max-w-2xl">
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FAFAFA] tracking-tight">
                    {cms.cta_banner_title}
                  </h2>
                  <p className="text-zinc-400 mt-3 text-sm sm:text-base leading-relaxed">
                    {cms.cta_banner_subtitle}
                  </p>
                </div>

                <Link
                  href={cms.cta_banner_button_link || "/contact"}
                  className="relative z-10 shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-[0_0_28px_rgba(236,72,153,0.45)] transition-all"
                >
                  {cms.cta_banner_button_text || "Contact Us"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
