"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio, Sparkles } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Sleek Top Announcement Glow Strip */}
      {cms.announcement_active && cms.announcement_bar && (
        <div className="relative overflow-hidden bg-[#09090B]/95 backdrop-blur-md border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/20 via-fuchsia-500/20 to-violet-600/20" />
          <div className="relative max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-2.5 text-xs text-zinc-200">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
              <span>{cms.announcement_bar}</span>
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-fuchsia-300 hover:text-white transition"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      {/* Floating Centered Dark Glassmorphic Pill Navbar */}
      <div className="px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto rounded-full bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_24px_rgba(168,85,247,0.12)] px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
          {/* Minimalist Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="relative w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-display font-extrabold text-xs shadow-[0_0_16px_rgba(168,85,247,0.55)] transition-transform duration-300 group-hover:scale-105">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <div className="leading-tight">
              <div className="font-display font-bold text-[#FAFAFA] tracking-tight text-sm sm:text-base">
                {cms.logo_text || cms.site_name}
              </div>
            </div>
          </Link>

          {/* Pill Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? "bg-white/10 text-[#FAFAFA] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                      : "text-zinc-400 hover:text-[#FAFAFA] hover:bg-white/[0.05] border border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls & Glowing Gradient CTA Pill */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <span
              title={
                connected
                  ? `Connected live to Laravel ERP (${apiBaseUrl})`
                  : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
              }
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                connected
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/30"
                  : "bg-white/[0.04] text-zinc-400 border-white/10"
              }`}
            >
              <Radio
                className={`w-3 h-3 ${
                  connected ? "text-emerald-400 animate-pulse" : "text-zinc-500"
                }`}
              />
              {connected ? "ERP Live" : "ERP Preview"}
            </span>

            <a
              href="https://event.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-white/25 bg-white/[0.03] hover:bg-white/[0.06] transition"
            >
              ERP Admin <ExternalLink className="w-3 h-3" />
            </a>

            <Link
              href={cms.hero_cta_link || "/contact"}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-[0_0_20px_rgba(168,85,247,0.45)] hover:shadow-[0_0_28px_rgba(236,72,153,0.55)] transition-all"
            >
              {cms.hero_cta_text || "Contact Us"}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Glass Dropdown */}
        {open && (
          <div className="pointer-events-auto md:hidden mt-2.5 max-w-6xl mx-auto rounded-3xl bg-zinc-950/95 backdrop-blur-2xl border border-white/10 p-4 space-y-2 shadow-2xl">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition ${
                    active
                      ? "bg-white/10 text-white border border-white/10"
                      : "text-zinc-300 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2.5">
              <div className="flex items-center justify-between px-2 text-xs text-zinc-400">
                <span>Backend Status</span>
                <span className={connected ? "text-emerald-400 font-semibold" : "text-zinc-400"}>
                  {connected ? "ERP Live" : "ERP Preview"}
                </span>
              </div>
              <a
                href="https://event.themestacker.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-4 py-2.5 rounded-full text-xs font-semibold border border-white/15 bg-white/[0.04] text-zinc-200 hover:bg-white/10 transition"
              >
                Open Laravel ERP Admin
              </a>
              <Link
                href={cms.hero_cta_link || "/contact"}
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                {cms.hero_cta_text || "Get Started"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
