import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface FooterCTAProps {
  onResumeClick: () => void;
  reduceMotion: boolean;
  onToggleReduceMotion: () => void;
}

export function FooterCTA({
  onResumeClick,
  reduceMotion,
  onToggleReduceMotion,
}: FooterCTAProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-14 px-4 sm:px-8 lg:px-12 bg-black border-t border-white/10"
      aria-label="Contact and Footer"
    >
      <div className="mx-auto max-w-6xl">
        {/* Large Clean CTA */}
        <div className="rounded-3xl apple-card p-8 sm:p-14 text-center flex flex-col items-center">
          <ProfileAvatar size="lg" className="mb-5" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B] mb-4">
            Get in Touch
          </p>
          <h2 className="apple-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F5F5F7] max-w-3xl mb-5">
            Let’s build something remarkable.
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-[#A1A1AA] mb-9">
            Open to Software Engineer, Full-Stack Developer, and Data Analyst opportunities. Based in {PORTFOLIO_DATA.profile.location}.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3 text-xs sm:text-sm font-semibold text-black transition-all duration-200 hover:bg-white active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Copied {PORTFOLIO_DATA.profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-5 py-3 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:bg-white/12 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Directly</span>
            </a>

            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-5 py-3 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:bg-white/12 transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>

        {/* Bottom Metadata & Accessibility Row */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868B]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#A1A1AA] font-medium">
              {PORTFOLIO_DATA.profile.name}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_DATA.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={reduceMotion}
              onClick={onToggleReduceMotion}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#111113] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/24 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Reduce Motion</span>
              <span
                aria-hidden="true"
                className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                  reduceMotion ? 'bg-[#F5F5F7]' : 'bg-white/20'
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full transition-transform ${
                    reduceMotion ? 'translate-x-3 bg-black' : 'translate-x-0 bg-white'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Live region toast for clipboard copy */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-white/15 bg-[#1D1D1F] px-4 py-2 text-xs font-medium text-[#F5F5F7] shadow-xl transition-all duration-200 pointer-events-none ${
          copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        Email copied to clipboard: {PORTFOLIO_DATA.profile.email}
      </div>
    </footer>
  );
}
