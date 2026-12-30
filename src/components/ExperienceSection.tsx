import { Briefcase, Cpu, ShieldCheck } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { CollabCursorTag, RevealFrame, SectionHeading } from './CollabReveal';

const ICON_MAP = {
  Professional: Briefcase,
  'Research Internship': Cpu,
  'Virtual Internship': ShieldCheck,
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full opacity-18 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF6B35 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="02 · Career & Internships"
          title="MY"
          accentWord="EXPERIENCE."
          description="Enterprise exposure at TCS, multidisciplinary defence research at MCEME, and Generative AI compliance prototyping."
          tagLabel="Roles"
          tagColor="#FF3B30"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = ICON_MAP[exp.type];
            const isPrimary = idx === 0;
            return (
              <RevealFrame key={exp.id} delay={idx * 0.1}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    isPrimary
                      ? 'border-[#FF3B30]/45 bg-gradient-to-b from-[#170c0c] via-[#100d0e] to-[#0b0b0d] hover:border-[#FF3B30]/85 hover:shadow-[0_20px_50px_-20px_rgba(255,59,48,0.35)]'
                      : 'border-white/10 bg-[#0d0d10] hover:border-[#FF6B35]/55 hover:shadow-[0_20px_50px_-20px_rgba(255,107,53,0.22)]'
                  }`}
                >
                  {idx === 1 && (
                    <CollabCursorTag
                      label="Research"
                      color="#F59E0B"
                      positionClass="top-4 right-4"
                      delay={0.35}
                    />
                  )}
                  {/* Top glowing hairline */}
                  <div
                    className={`pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full opacity-75 ${
                      isPrimary
                        ? 'bg-gradient-to-r from-transparent via-[#FF3B30] to-transparent'
                        : 'bg-gradient-to-r from-transparent via-[#FF6B35]/80 to-transparent'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                        isPrimary
                          ? 'border-[#FF3B30]/40 bg-[#FF3B30]/15 text-[#FF3B30]'
                          : 'border-white/12 bg-white/[0.04] text-[#FF6B35]'
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#D4D4D8]">
                      {exp.type}
                    </span>
                  </div>

                  <p className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF6B35]">
                    {exp.period}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold leading-snug text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[#D4D4D8]">{exp.organization}</p>

                  {exp.projectTitle && (
                    <div className="mt-4 rounded-xl border border-[#FF3B30]/25 bg-[#FF3B30]/[0.06] px-3.5 py-2.5">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FF6B35]">
                        Project
                      </p>
                      <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-white">
                        {exp.projectTitle}
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                    {exp.summary}
                  </p>

                  <div className="mt-5 flex-1 border-t border-white/[0.07] pt-4">
                    <p className="mb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      {exp.pointsLabel}
                    </p>
                    <ul className="space-y-2 text-xs sm:text-[13px] text-[#E4E4E7]">
                      {exp.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.technologies && (
                    <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-[#D4D4D8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {exp.note && (
                    <p className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11px] italic leading-relaxed text-[#8E8E98]">
                      Note: {exp.note}
                    </p>
                  )}
                </article>
              </RevealFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}
