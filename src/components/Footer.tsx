import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { APP_CONFIG, FOOTER_CREDITS } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms }: { cms: CmsContent; apiBaseUrl?: string }) {
  return (
    <footer className="relative bg-[#050507] text-zinc-400 border-t border-white/10 overflow-hidden">
      {/* Subtle bottom aurora glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-48 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-display font-extrabold text-xs shadow-[0_0_18px_rgba(168,85,247,0.4)]">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <span className="font-display font-bold text-[#FAFAFA] text-lg tracking-tight">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-display text-[#FAFAFA] font-semibold text-xs uppercase tracking-[0.2em] mb-5">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-[#FAFAFA] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#FAFAFA] transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#FAFAFA] transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FAFAFA] transition">
                Contact & Inquiries
              </Link>
            </li>
            <li>
              <a
                href="https://event.themestacker.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:text-fuchsia-300 transition"
              >
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#FAFAFA] font-semibold text-xs uppercase tracking-[0.2em] mb-5">
            Legal & Governance
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#FAFAFA] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#FAFAFA] transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FAFAFA] transition">
                Data & Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#FAFAFA] font-semibold text-xs uppercase tracking-[0.2em] mb-5">
            Studio Desk
          </h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-violet-400 shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#FAFAFA] transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-violet-400 shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized Subtle Syne Studio Wordmark */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 overflow-hidden">
        <div
          aria-hidden="true"
          className="font-display font-extrabold tracking-tighter text-center leading-none select-none pointer-events-none text-[clamp(2.75rem,10vw,8.5rem)] bg-gradient-to-b from-white/[0.08] to-white/[0.01] bg-clip-text text-transparent"
        >
          {cms.site_name}
        </div>
      </div>

      {/* Minimal Copyright Strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div>
            {FOOTER_CREDITS}
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-zinc-200 transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-zinc-200 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
