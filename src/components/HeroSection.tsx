import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ACCENT_FINISHES,
  PORTFOLIO_DATA,
  type AccentFinishConfig,
  type AccentFinishId,
} from '../data/portfolioData';
import { useInViewport } from '../hooks/useInViewport';
import { ProfileAvatar } from './ProfileAvatar';

const Hero3DScene = lazy(() =>
  import('./Hero3DScene').then((mod) => ({ default: mod.Hero3DScene }))
);

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  finishId: AccentFinishId;
  onFinishChange: (id: AccentFinishId) => void;
  reduceMotion: boolean;
  onNavigate: (href: string) => void;
}

export function HeroSection({
  finishId,
  onFinishChange,
  reduceMotion,
  onNavigate,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollProgressRef = useRef(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);

  const isVisible = useInViewport(sectionRef, '200px');
  const finish: AccentFinishConfig = ACCENT_FINISHES[finishId];

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    // Reset beat visibility in reduced-motion or narrow viewports
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (reduceMotion || !isDesktop) {
      scrollProgressRef.current = 0;
      beatRefs.current.forEach((el) => {
        if (el) {
          gsap.set(el, { clearProps: 'all' });
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      const beats = beatRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (beats.length < 3) return;

      gsap.set(beats[0], { autoAlpha: 1, y: 0 });
      gsap.set(beats[1], { autoAlpha: 0, y: 28 });
      gsap.set(beats[2], { autoAlpha: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=170%',
          pin: stage,
          pinSpacing: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (self.progress < 0.34) {
              setActiveBeatIndex(0);
            } else if (self.progress < 0.68) {
              setActiveBeatIndex(1);
            } else {
              setActiveBeatIndex(2);
            }
          },
        },
      });

      tl.to(beats[0], { autoAlpha: 0, y: -24, duration: 0.25 }, 0.22)
        .to(beats[1], { autoAlpha: 1, y: 0, duration: 0.25 }, 0.28)
        .to(beats[1], { autoAlpha: 0, y: -24, duration: 0.25 }, 0.58)
        .to(beats[2], { autoAlpha: 1, y: 0, duration: 0.25 }, 0.64);
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative bg-black overflow-x-clip"
      aria-label="Hero Overview"
    >
      <div
        ref={stageRef}
        className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Ambient finish-linked radial backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(62% 52% at 62% 48%, ${finish.glowRgba} 0%, rgba(0, 0, 0, 0) 72%)`,
          }}
        />

        {/* Main 2-column Apple stage */}
        <div className="relative z-10 mx-auto w-full max-w-6xl flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-6">
          {/* Left: Scrollytelling Beats (Desktop cross-fade; Mobile stacked clean card) */}
          <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[300px] md:min-h-[380px] flex flex-col justify-center">
            {/* Persistent Profile Identity Chip */}
            <div className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-4 backdrop-blur-md">
              <ProfileAvatar size="md" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-[#F5F5F7]">
                  {PORTFOLIO_DATA.profile.name}
                </p>
                <p className="text-[11px] text-[#A1A1AA]">
                  {PORTFOLIO_DATA.profile.location}
                </p>
              </div>
            </div>

            {/* Desktop pinned crossfade beats */}
            <div className="hidden md:block relative h-[300px]">
              {PORTFOLIO_DATA.heroBeats.map((beat, idx) => (
                <div
                  key={beat.id}
                  ref={(el) => {
                    beatRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <p
                    className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-4 transition-colors duration-500"
                    style={{ color: finish.accentHex }}
                  >
                    {beat.eyebrow}
                  </p>
                  <h1 className="apple-display text-5xl lg:text-7xl font-semibold text-[#F5F5F7] mb-5">
                    {beat.headline}
                  </h1>
                  <p className="max-w-lg text-lg lg:text-xl leading-relaxed text-[#A1A1AA]">
                    {beat.subheadline}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile & Reduced Motion friendly unpinned view */}
            <div className="md:hidden space-y-4">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: finish.accentHex }}
              >
                {PORTFOLIO_DATA.heroBeats[0].eyebrow}
              </p>
              <h1 className="apple-display text-4xl sm:text-5xl font-semibold text-[#F5F5F7]">
                {PORTFOLIO_DATA.heroBeats[0].headline}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
                {PORTFOLIO_DATA.profile.summary}
              </p>
            </div>
          </div>

          {/* Right: 3D Titanium & Glass Monolith Stage */}
          <div className="md:col-span-6 relative h-[320px] sm:h-[380px] md:h-[520px] lg:h-[580px] w-full">
            <Suspense
              fallback={
                <div
                  className="flex h-full w-full items-center justify-center"
                  aria-hidden="true"
                >
                  <div
                    className="h-64 w-44 rounded-[32px] border border-white/12 bg-[#111113]"
                    style={{ boxShadow: `0 0 80px -20px ${finish.glowRgba}` }}
                  />
                </div>
              }
            >
              <Hero3DScene
                finish={finish}
                scrollProgressRef={scrollProgressRef}
                reduceMotion={reduceMotion}
                isVisible={isVisible}
              />
            </Suspense>
          </div>
        </div>

        {/* Bottom Control Bar: Finish Accent Switcher + Beat Progress + Quick Jump */}
        <div className="relative z-10 mx-auto w-full max-w-6xl pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          {/* Finish Accent Switcher */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Finish Accent Switcher">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#86868B] mr-1">
              Finish
            </span>
            {(Object.keys(ACCENT_FINISHES) as AccentFinishId[]).map((id) => {
              const item = ACCENT_FINISHES[id];
              const selected = id === finishId;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onFinishChange(id)}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    selected
                      ? 'bg-white/14 text-[#F5F5F7] border border-white/25'
                      : 'bg-white/4 text-[#A1A1AA] border border-white/8 hover:bg-white/8 hover:text-[#F5F5F7]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/30"
                    style={{ backgroundColor: item.swatchHex }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Beat Progress Dots + Recruiter Skip Link */}
          <div className="flex items-center gap-5">
            {!reduceMotion && (
              <div className="hidden md:flex items-center gap-1.5" aria-hidden="true">
                {PORTFOLIO_DATA.heroBeats.map((beat, idx) => (
                  <span
                    key={beat.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      (reduceMotion ? 0 : activeBeatIndex) === idx
                        ? 'w-6 bg-[#F5F5F7]'
                        : 'w-1.5 bg-white/25'
                    }`}
                  />
                ))}
              </div>
            )}
            <a
              href="#highlights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#highlights');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Highlights</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
