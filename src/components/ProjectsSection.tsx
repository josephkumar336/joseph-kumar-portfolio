import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock3, Sparkles, X } from 'lucide-react';
import { HIGHLIGHT_STRIP, PROJECTS, type ProjectItem } from '../data/portfolio';
import { CollabCursorTag, RevealFrame, SectionHeading } from './CollabReveal';
import { ProjectVisual } from './ProjectVisuals';

const FILTERS = ['All', 'Gen AI', 'Automation & EdTech', 'Web & App'] as const;
type FilterType = (typeof FILTERS)[number];

function StatusBadge({ project }: { project: ProjectItem }) {
  if (project.statusTone === 'built') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#FF3B30]/45 bg-[#FF3B30]/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wide text-[#FF6B35]">
        <CheckCircle2 size={11} className="text-[#FF3B30]" />
        {project.status}
      </span>
    );
  }
  if (project.statusTone === 'progress') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wide text-amber-300">
        <Clock3 size={11} />
        {project.status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wide text-[#D4D4D8]">
      <Sparkles size={11} className="text-[#FF6B35]" />
      {project.status}
    </span>
  );
}

interface TiltCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectTiltCard({ project, onSelect }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <div
      style={{ perspective: '1100px' }}
      className="h-full"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.active
            ? 'transform 110ms ease-out'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e11] p-5 transition-colors duration-300 hover:border-[#FF3B30]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
      >
        {/* Mouse-tracked card specular spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,59,48,0.16), transparent 60%)`,
          }}
          aria-hidden="true"
        />

        {/* Mini UI Preview Stage */}
        <div className="relative mb-5 h-44 w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-[#16161a] to-[#0a0a0c] p-2.5">
          <ProjectVisual type={project.visualType} />
        </div>

        {/* Status + Tag Row (with non-overlapping project index) */}
        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#FF6B35]">
              {project.number}
            </span>
            <StatusBadge project={project} />
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
            {project.tag}
          </span>
        </div>

        {/* Title & Copy */}
        <h3 className="relative mt-4 text-lg sm:text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FF6B35]">
          {project.title}
        </h3>
        <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wide text-[#FF6B35]/90">
          {project.subtitle}
        </p>
        <p className="relative mt-3 flex-1 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
          {project.description}
        </p>

        {/* Tech pills */}
        <div className="relative mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-tech text-[10px] text-[#D4D4D8]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-tech text-[10px] text-[#71717A]">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Footer CTA */}
        <div className="relative mt-4 flex items-center justify-between text-xs font-medium text-[#E4E4E7]">
          <span className="transition-colors group-hover:text-white">
            View details
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] transition-all group-hover:border-[#FF3B30] group-hover:bg-[#FF3B30] group-hover:text-white">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/4 right-1/4 h-[500px] w-[500px] rounded-full opacity-16 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #FF3B30 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="03 · Featured Work"
          title="THINGS I'VE"
          accentWord="BUILT & EXPLORED."
          description="Internship builds, collaborative web apps, and clearly labeled concepts in progress — never presenting unfinished ideas as shipped products."
          tagLabel="Showcase"
          tagColor="#FF6B35"
        />

        {/* Filter bar */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-wider transition ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] shadow-[0_0_24px_rgba(255,59,48,0.45)]"
                  />
                )}
                {cat}
              </button>
            );
          })}
          <span className="ml-auto hidden sm:inline font-mono-tech text-[10px] uppercase tracking-widest text-[#71717A]">
            {visibleProjects.length} items · click any card to inspect
          </span>
        </div>

        {/* 3D Tilt Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={idx === 0 && filter === 'All' ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <ProjectTiltCard project={project} onSelect={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Signature Red-Metric Highlight Strip (directly echoing the reference video) */}
        <RevealFrame className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] p-6 sm:p-8">
            <CollabCursorTag
              label="Metrics"
              color="#FF3B30"
              positionClass="-top-3 right-12"
              delay={0.3}
            />
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {HIGHLIGHT_STRIP.map((item, idx) => (
                <div
                  key={item.label}
                  className={`flex flex-col ${
                    idx !== HIGHLIGHT_STRIP.length - 1
                      ? 'lg:border-r lg:border-white/10 lg:pr-5'
                      : ''
                  }`}
                >
                  <span className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-none text-[#FF3B30] glow-text-crimson">
                    {item.metric}
                  </span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-wide text-white">
                    {item.label}
                  </span>
                  <span className="mt-1 text-[11px] leading-snug text-[#8E8E98]">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RevealFrame>
      </div>

      {/* Project Detail Modal rendered in portal above fixed Navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md no-print"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0f0f12] p-6 sm:p-7 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close project details"
                    className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#D4D4D8] transition hover:border-[#FF3B30] hover:text-white"
                  >
                    <X size={16} />
                  </button>

                  <div className="flex flex-wrap items-center gap-2 pr-12">
                    <span className="font-mono-tech text-xs font-semibold text-[#FF3B30]">
                      {selected.number}
                    </span>
                    <StatusBadge project={selected} />
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                      {selected.subtitle}
                    </span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-3xl sm:text-4xl uppercase leading-tight text-white"
                  >
                    {selected.title}
                  </h3>

                  <div className="mt-4 h-40 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0c] p-2.5">
                    <ProjectVisual type={selected.visualType} />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8]">
                    {selected.description}
                  </p>

                  <div className="mt-5">
                    <p className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6B35]">
                      {selected.featuresLabel}
                    </p>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {selected.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-xs text-[#E4E4E7]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                      Technology &amp; Domain Exposure
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#FF3B30]/35 bg-[#FF3B30]/10 px-3 py-1 font-mono-tech text-[11px] text-[#FF6B35]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selected.statusTone !== 'built' && (
                    <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs italic leading-relaxed text-[#A1A1AA]">
                      Honesty note: This item is currently listed as{' '}
                      <strong className="text-white">{selected.status}</strong> — displayed as an
                      active concept or prototype in progress rather than a finished production product.
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
