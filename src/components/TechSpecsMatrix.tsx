import { PORTFOLIO_DATA } from '../data/portfolioData';

export function TechSpecsMatrix() {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-black border-t border-white/8"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B] mb-3">
            Tech Specs
          </p>
          <h2
            id="skills-heading"
            className="apple-headline text-3xl sm:text-5xl font-semibold text-[#F5F5F7] mb-4"
          >
            Capabilities under the hood.
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA]">
            A focused stack spanning backend architecture, frontend interfaces, relational modeling, and applied machine learning.
          </p>
        </div>

        {/* Apple Tech Specs Categorized Grid */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {PORTFOLIO_DATA.skillSpecs.map((group) => (
            <div
              key={group.id}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-colors duration-200 hover:bg-white/[0.02] px-2 sm:px-4 rounded-xl"
            >
              <div className="lg:col-span-4">
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#F5F5F7]">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#86868B]">
                  {group.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/12 bg-[#111113] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E4E4E7] transition-all duration-200 hover:border-white/28 hover:bg-[#1D1D1F] hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
