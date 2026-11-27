import { ArrowUpRight } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { ProjectSpecModal } from './ProjectSpecModal';

interface ProjectsBentoProps {
  reduceMotion: boolean;
}

const SPAN_CLASSES: Record<ProjectItem['featuredSpan'], string> = {
  wide: 'lg:col-span-7',
  tall: 'lg:col-span-5',
  standard: 'lg:col-span-6',
};

export function ProjectsBento({ reduceMotion }: ProjectsBentoProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleCardMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    if (!reduceMotion) {
      const rotateY = ((x / rect.width) - 0.5) * 4.5;
      const rotateX = ((y / rect.height) - 0.5) * -4.5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handleCardMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-black border-t border-white/8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B] mb-3">
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="apple-headline text-3xl sm:text-5xl font-semibold text-[#F5F5F7] mb-4"
          >
            Engineered for clarity and scale.
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA]">
            Select any project to inspect its problem statement, system architecture, and verified metrics.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {PORTFOLIO_DATA.projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className={`bento-card apple-card group text-left rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[270px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${SPAN_CLASSES[project.featuredSpan]}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className="text-xs font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--accent-hex)' }}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#A1A1AA] group-hover:text-[#F5F5F7] group-hover:border-white/25 transition-colors">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F5F5F7] mb-2">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[#86868B] mb-4">
                  {project.subtitle} · {project.year}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA] max-w-xl">
                  {project.summary}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#F5F5F7] tabular-nums">
                  {project.impactHeadline}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectSpecModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
