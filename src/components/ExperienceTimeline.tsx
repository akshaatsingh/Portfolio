import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, ChevronDown, GraduationCap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceTimelineProps {
  reduceMotion: boolean;
}

export function ExperienceTimeline({ reduceMotion }: ExperienceTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    PORTFOLIO_DATA.timeline.forEach((entry) => {
      initial[entry.id] = true;
    });
    return initial;
  });

  useEffect(() => {
    const wrap = timelineWrapRef.current;
    const beam = beamRef.current;
    if (!wrap || !beam) return;

    if (reduceMotion) {
      gsap.set(beam, { scaleY: 1, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beam,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const toggleEntry = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-black border-t border-white/8"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B] mb-3">
            Experience & Education
          </p>
          <h2
            id="experience-heading"
            className="apple-headline text-3xl sm:text-5xl font-semibold text-[#F5F5F7] mb-4"
          >
            Built in production. Grounded in CS.
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA]">
            10+ months shipping enterprise e-commerce backends, applied TensorFlow NLP systems, and First Class Honors computer science foundations.
          </p>
        </div>

        {/* Vertical Timeline with Scroll-Progress Beam */}
        <div ref={timelineWrapRef} className="relative pl-7 sm:pl-12 space-y-8">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-white/12"
          />
          {/* Glowing scrubbed progress beam */}
          <div
            ref={beamRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px origin-top"
            style={{
              background: `linear-gradient(180deg, var(--accent-hex) 0%, #F5F5F7 100%)`,
              boxShadow: `0 0 14px var(--accent-hex)`,
            }}
          />

          {PORTFOLIO_DATA.timeline.map((entry) => {
            const isExpanded = Boolean(expandedIds[entry.id]);
            const Icon = entry.kind === 'experience' ? Briefcase : GraduationCap;

            return (
              <article
                key={entry.id}
                className="relative rounded-3xl apple-card p-6 sm:p-8"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[39px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-white/30 bg-[#111113]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent-hex)' }}
                  />
                </span>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                      <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent-hex)' }} aria-hidden="true" />
                      <span className="font-medium text-[#F5F5F7]">{entry.organization}</span>
                      <span className="text-[#86868B]">·</span>
                      <span>{entry.location}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                      {entry.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {entry.highlightBadge && (
                      <span
                        className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium tabular-nums"
                        style={{ color: 'var(--accent-badge)' }}
                      >
                        {entry.highlightBadge}
                      </span>
                    )}
                    <span className="text-xs font-medium tabular-nums text-[#A1A1AA]">
                      {entry.period}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleEntry(entry.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${entry.role}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-white/10 space-y-4">
                    <ul className="space-y-2.5">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#D4D4D8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Certifications Strip */}
        <div className="mt-14 pt-12 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#86868B] mb-6">
            <Award className="h-4 w-4" style={{ color: 'var(--accent-hex)' }} aria-hidden="true" />
            <span>Verified Certifications</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-white/12 bg-[#111113] p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7] mb-1">
                    {cert.title}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">{cert.issuer}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between text-[11px] text-[#86868B] tabular-nums">
                  <span>Issued {cert.date}</span>
                  {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
