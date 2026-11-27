import { ArrowUpRight, CheckCircle2, Code2, Layers, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';

interface ProjectSpecModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectSpecModal({ project, onClose }: ProjectSpecModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/14 bg-[#111113] p-6 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
              <span
                className="rounded-full px-2.5 py-0.5 bg-white/8 border border-white/10"
                style={{ color: 'var(--accent-hex)' }}
              >
                {project.category}
              </span>
              <span className="text-[#86868B] tabular-nums">{project.year}</span>
              <span className="text-[#86868B]">·</span>
              <span className="text-[#A1A1AA]">{project.subtitle}</span>
            </div>
            <h3
              id="project-modal-title"
              className="apple-headline text-2xl sm:text-3xl font-semibold text-[#F5F5F7]"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project specification sheet"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/6 text-[#F5F5F7] hover:bg-white/14 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Spec Body */}
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#1D1D1F]/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-2">
                Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-[#E4E4E7]">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1D1D1F]/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-2 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Technical Architecture</span>
              </p>
              <p className="text-sm leading-relaxed text-[#E4E4E7]">
                {project.architecture}
              </p>
            </div>
          </div>

          {/* Measurable Impact */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-3">
              Measurable Impact
            </p>
            <ul className="space-y-2.5">
              {project.measurableImpact.map((metric) => (
                <li
                  key={metric}
                  className="flex items-start gap-2.5 text-sm text-[#F5F5F7]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent-hex)' }}
                    aria-hidden="true"
                  />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B] mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium text-[#F5F5F7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-black hover:bg-white transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <a
              href={project.githubUrl ?? PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/6 px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:bg-white/12 transition-colors"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.githubUrl ? 'GitHub Repository' : 'GitHub Profile (@akshaatsingh)'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            Close Spec Sheet
          </button>
        </div>
      </div>
    </div>
  );
}
