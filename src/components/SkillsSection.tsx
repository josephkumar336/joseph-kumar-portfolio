import { motion } from 'framer-motion';
import { Award, Compass, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, EXPLORING_TOPICS, SKILL_GROUPS } from '../data/portfolio';
import { CollabCursorTag, RevealFrame, SectionHeading } from './CollabReveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full opacity-16 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #FF6B35 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="04 · My Technical Arsenal"
          title="THE"
          accentWord="TOOLKIT."
          description="Grouped cleanly by hands-on exposure across projects, internships, and coursework — intentionally avoiding inflated proficiency percentages."
          tagLabel="Stack"
          tagColor="#FF3B30"
        />

        {/* 8-category Skill Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
            <RevealFrame key={group.category} delay={idx * 0.045}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF3B30]/55 hover:bg-[#111115]">
                {/* Animated accent dot + category tag */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[#FF6B35]">
                    <span
                      className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: group.accent,
                        boxShadow: `0 0 12px ${group.accent}`,
                      }}
                    />
                    {group.tag}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#52525B]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{group.category}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98]">
                  {group.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {group.items.map((tech, tIdx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.25, delay: tIdx * 0.05 }}
                      className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#F5F5F5] transition group-hover:border-[#FF3B30]/35 group-hover:bg-[#FF3B30]/[0.08]"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </RevealFrame>
          ))}
        </div>

        <p className="mt-5 font-mono-tech text-[10px] sm:text-[11px] text-[#71717A]">
          * Proficiency bars are intentionally omitted so skills reflect honest hands-on
          exposure rather than assumed mastery levels.
        </p>

        {/* Achievements */}
        <div className="mt-24">
          <RevealFrame className="relative mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6B35]">
                05 · Recognition &amp; Milestones
              </p>
              <h3 className="mt-1 font-display text-4xl sm:text-5xl uppercase tracking-tight text-white">
                ACHIEVEMENTS<span className="text-[#FF3B30] inline-block">.</span>
              </h3>
            </div>
            <Award size={28} className="hidden sm:block text-[#FF3B30]/70" />
            <CollabCursorTag
              label="Honors"
              color="#FF6B35"
              positionClass="-top-2 right-12"
              delay={0.25}
            />
          </RevealFrame>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <RevealFrame key={item.title} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-[#121216] to-[#0b0b0d] p-5 transition hover:border-[#FF3B30]/50">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-[#FF3B30]/35 bg-[#FF3B30]/12 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#FF6B35]">
                      {item.tag}
                    </span>
                    <Sparkles
                      size={14}
                      className="text-[#52525B] transition-colors group-hover:text-[#FF3B30]"
                    />
                  </div>
                  <h4 className="text-base font-bold text-white">{item.title}</h4>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              </RevealFrame>
            ))}
          </div>
        </div>

        {/* Currently Exploring — "The Future I Am Building" */}
        <div className="mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-[#FF3B30]/30 bg-gradient-to-br from-[#140a09] via-[#0e0c0d] to-[#0b0b0d] p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF3B30]/20 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6B35]">
                  <Compass size={13} className="text-[#FF3B30]" />
                  What I Am Currently Exploring
                </p>
                <h3 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl uppercase leading-none text-white">
                  THE FUTURE I AM <span className="text-[#FF3B30]">BUILDING.</span>
                </h3>
              </div>
              <p className="max-w-sm text-xs sm:text-sm text-[#A1A1AA]">
                Active areas of curiosity shaping my roadmap from engineering into applied AI systems.
              </p>
            </div>

            <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {EXPLORING_TOPICS.map((topic, idx) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-sm transition hover:border-[#FF6B35]/55 hover:bg-black/60"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#FF3B30]">
                      0{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-white">{topic.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {topic.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
