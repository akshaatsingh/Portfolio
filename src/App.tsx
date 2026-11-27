import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FooterCTA } from './components/FooterCTA';
import { HeroSection } from './components/HeroSection';
import { HighlightsStrip } from './components/HighlightsStrip';
import { Navbar } from './components/Navbar';
import { ProjectsBento } from './components/ProjectsBento';
import { ResumeSheetModal } from './components/ResumeSheetModal';
import { TechSpecsMatrix } from './components/TechSpecsMatrix';
import {
  ACCENT_FINISHES,
  DEFAULT_ACCENT_FINISH,
  PORTFOLIO_DATA,
  type AccentFinishId,
} from './data/portfolioData';
import { useMotionPreference } from './hooks/useMotionPreference';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [finishId, setFinishId] = useState<AccentFinishId>(DEFAULT_ACCENT_FINISH);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const { reduceMotion, toggleReduceMotion } = useMotionPreference();
  const lenisRef = useRef<Lenis | null>(null);

  // Sync Finish Accent tokens to CSS root variables
  useEffect(() => {
    const finish = ACCENT_FINISHES[finishId];
    const root = document.documentElement;
    root.style.setProperty('--accent-hex', finish.accentHex);
    root.style.setProperty('--accent-glow', finish.glowRgba);
    root.style.setProperty('--accent-badge', finish.badgeTextHex);
  }, [finishId]);

  // Lenis + GSAP ScrollTrigger sync (disabled cleanly when Reduce Motion is active)
  useEffect(() => {
    if (reduceMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  // Active section tracking for Navbar pill
  useEffect(() => {
    const sectionIds = ['overview', 'highlights', 'projects', 'experience', 'skills', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Recruiter-first navigation: jumps cleanly past pinned sections
  const handleNavigate = useCallback(
    (href: string) => {
      const targetId = href.replace('#', '');
      const target = document.getElementById(targetId);
      if (!target) return;

      if (lenisRef.current && !reduceMotion) {
        lenisRef.current.scrollTo(target, {
          offset: targetId === 'overview' ? 0 : -64,
          duration: 0.85,
        });
      } else {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reduceMotion]
  );

  const handleResumeClick = useCallback(() => {
    const url = PORTFOLIO_DATA.profile.resumePdfUrl.trim();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setResumeModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#F5F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#F5F5F7] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>

      <Navbar
        onNavigate={handleNavigate}
        onResumeClick={handleResumeClick}
        activeSection={activeSection}
      />

      <main id="main-content">
        <HeroSection
          finishId={finishId}
          onFinishChange={setFinishId}
          reduceMotion={reduceMotion}
          onNavigate={handleNavigate}
        />

        <HighlightsStrip />

        <ProjectsBento reduceMotion={reduceMotion} />

        <ExperienceTimeline reduceMotion={reduceMotion} />

        <TechSpecsMatrix />
      </main>

      <FooterCTA
        onResumeClick={handleResumeClick}
        reduceMotion={reduceMotion}
        onToggleReduceMotion={toggleReduceMotion}
      />

      <ResumeSheetModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
