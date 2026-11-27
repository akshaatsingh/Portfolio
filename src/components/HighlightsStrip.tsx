import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function HighlightsStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = useCallback((index: number) => {
    const container = scrollerRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, PORTFOLIO_DATA.highlights.length - 1));
    const card = container.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    container.scrollTo({
      left: card.offsetLeft - container.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  }, []);

  const handleScroll = useCallback(() => {
    const container = scrollerRef.current;
    if (!container) return;
    const children = Array.from(container.children) as HTMLElement[];
    const center = container.scrollLeft + container.clientWidth * 0.35;
    let nearest = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - container.offsetLeft - center);
      if (dist < minDist) {
        minDist = dist;
        nearest = idx;
      }
    });
    setActiveIndex(nearest);
  }, []);

  return (
    <section
      id="highlights"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-black border-t border-white/8"
      aria-labelledby="highlights-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B] mb-3">
              Highlights
            </p>
            <h2
              id="highlights-heading"
              className="apple-headline text-3xl sm:text-5xl font-semibold text-[#F5F5F7]"
            >
              Get the key numbers.
            </h2>
          </div>

          {/* Pill / Arrow Controls */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#111113] px-3 py-2">
              {PORTFOLIO_DATA.highlights.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View highlight ${idx + 1}: ${item.title}`}
                  aria-current={activeIndex === idx ? 'true' : undefined}
                  onClick={() => scrollToCard(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx
                      ? 'w-7 bg-[#F5F5F7]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous highlight"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#111113] text-[#F5F5F7] transition-colors hover:bg-[#1D1D1F] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next highlight"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === PORTFOLIO_DATA.highlights.length - 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#111113] text-[#F5F5F7] transition-colors hover:bg-[#1D1D1F] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap Strip */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2"
        >
          {PORTFOLIO_DATA.highlights.map((item, idx) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[420px] lg:w-[440px] rounded-3xl apple-card p-7 sm:p-8 flex flex-col justify-between min-h-[290px]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-6">
                  <span className="font-medium">{item.context}</span>
                  <span className="tabular-nums text-[#86868B]">
                    0{idx + 1} / 0{PORTFOLIO_DATA.highlights.length}
                  </span>
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  <span
                    className="tabular-nums text-5xl sm:text-6xl font-semibold tracking-tight"
                    style={{ color: 'var(--accent-hex)' }}
                  >
                    {item.metric}
                  </span>
                  {item.unit && (
                    <span className="tabular-nums text-2xl sm:text-3xl font-medium text-[#F5F5F7]">
                      {item.unit}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
