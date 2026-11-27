import { ArrowUpRight, Printer, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface ResumeSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeSheetModal({ open, onClose }: ResumeSheetModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="resume-print-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        id="resume-print-sheet"
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/14 bg-[#111113] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-white/10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#86868B]">
            Curriculum Vitae
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-black hover:bg-white transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save / Print PDF</span>
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/6 text-[#F5F5F7] hover:bg-white/14 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <ProfileAvatar size="lg" className="print:hidden" />
            <div>
              <h2
                id="resume-modal-title"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
              >
                {PORTFOLIO_DATA.profile.name}
              </h2>
              <p className="text-sm text-[#A1A1AA] mt-0.5">
                {PORTFOLIO_DATA.profile.role}
              </p>
              <p className="text-xs text-[#86868B] mt-1">
                {PORTFOLIO_DATA.profile.location} · {PORTFOLIO_DATA.profile.phone} ·{' '}
                {PORTFOLIO_DATA.profile.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[#F5F5F7] hover:bg-white/10"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_DATA.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[#F5F5F7] hover:bg-white/10"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Summary */}
        <div className="py-5 border-b border-white/10">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-2">
            Summary
          </h3>
          <p className="text-sm leading-relaxed text-[#E4E4E7]">
            {PORTFOLIO_DATA.profile.summary}
          </p>
        </div>

        {/* Experience & Education */}
        <div className="py-5 border-b border-white/10 space-y-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
            Experience & Education
          </h3>
          {PORTFOLIO_DATA.timeline.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#F5F5F7]">
                  {item.role} — <span className="text-[#A1A1AA] font-normal">{item.organization}</span>
                </p>
                <span className="text-xs tabular-nums text-[#86868B]">
                  {item.period} · {item.location}
                </span>
              </div>
              <ul className="space-y-1 pl-4 list-disc text-xs sm:text-[13px] text-[#D4D4D8] leading-relaxed">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="py-5 border-b border-white/10 space-y-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
            Key Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PORTFOLIO_DATA.projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-white/10 bg-black/30 p-3.5"
              >
                <p className="text-xs font-semibold text-[#F5F5F7]">{proj.title}</p>
                <p className="text-[11px] text-[#86868B] mt-0.5">{proj.impactHeadline}</p>
                <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                  {proj.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Certifications */}
        <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs text-[#D4D4D8]">
              {PORTFOLIO_DATA.skillSpecs.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-[#F5F5F7]">{group.category}:</span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-2">
              Certifications
            </h3>
            <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="font-medium text-[#F5F5F7]">{cert.title}</span> —{' '}
                  {cert.issuer} ({cert.date})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
