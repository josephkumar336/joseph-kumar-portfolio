import { motion } from 'framer-motion';
import { Award, GraduationCap, Quote, Sparkles } from 'lucide-react';
import { ABOUT, EDUCATION, PROFILE } from '../data/portfolio';
import { CollabCursorTag, RevealFrame, SectionHeading } from './CollabReveal';

export function AboutEducation() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Subtle section accent glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF3B30 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="01 · About Me"
          title="BEYOND ENGINEERING."
          accentWord="INTO INTELLIGENCE."
          description="Mechanical Engineering rigor paired with Generative AI, LLMs, and practical automation."
          tagLabel="Profile"
          tagColor="#FF6B35"
        />

        {/* Main About split inspired by reference video */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial portrait card + Quick Facts */}
          <RevealFrame className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] p-5 shadow-2xl">
              <CollabCursorTag
                label="Joseph"
                color="#FF3B30"
                positionClass="top-4 right-4"
                delay={0.35}
              />

              {/* Portrait frame */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114] aspect-[4/4.3]">
                <img
                  src="/images/joseph-hero-suit.jpg"
                  onError={(e) => {
                    e.currentTarget.src = PROFILE.fallbackPortrait;
                  }}
                  alt="Joseph Kumar professional portrait in tailored dark suit"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d0d10] via-[#0d0d10]/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-[#080808]/80 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                    {PROFILE.shortRole}
                  </span>
                  <span className="rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/15 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#FF6B35] backdrop-blur-md">
                    India
                  </span>
                </div>
              </div>

              {/* Quick facts table */}
              <div className="mt-5">
                <p className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Background &amp; Approach
                </p>
                <dl className="divide-y divide-white/[0.06] text-xs sm:text-[13px]">
                  {ABOUT.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wide text-[#71717A]">
                        {fact.label}
                      </dt>
                      <dd className="font-medium text-[#F5F5F5] sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </RevealFrame>

          {/* Right column: Editorial narrative with inline highlighted pills + Focus list + Philosophy */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <RevealFrame delay={0.1}>
              <div className="glass-panel relative rounded-3xl p-6 sm:p-8 lg:p-10">
                <CollabCursorTag
                  label="Story"
                  color="#FF6B35"
                  positionClass="-top-3 right-10"
                  delay={0.4}
                />
                <p className="text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.45] text-[#F5F5F5]">
                  I am a technology enthusiast with an academic background in{' '}
                  <span className="inline-block rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[#F5F5F5]">
                    Mechanical Engineering
                  </span>{' '}
                  and a minor specialization in{' '}
                  <span className="inline-block rounded-md border border-[#FF3B30]/45 bg-[#FF3B30]/20 px-2 py-0.5 text-white">
                    Artificial Intelligence &amp; ML
                  </span>
                  <span>.</span>
                </p>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#B4B4BC]">
                  My journey started with engineering fundamentals and gradually evolved into
                  software development,{' '}
                  <span className="font-medium text-[#FF6B35]">Generative AI</span>,{' '}
                  <span className="font-medium text-[#FF3B30]">Large Language Models</span>, and{' '}
                  intelligent automation. I enjoy experimenting with emerging technologies and
                  developing applications that make everyday processes smarter, faster, and more
                  efficient.
                </p>

                {/* Focus areas */}
                <div className="mt-7">
                  <p className="mb-3.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6B35]">
                    <Sparkles size={13} className="text-[#FF3B30]" />
                    Currently Strengthening My Expertise In
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ABOUT.focusAreas.map((item, idx) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.35, delay: 0.05 * idx }}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#E4E4E7] transition hover:border-[#FF3B30]/40 hover:bg-[#FF3B30]/[0.06]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35]" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </RevealFrame>

            {/* Philosophy callout */}
            <RevealFrame delay={0.18}>
              <div className="relative overflow-hidden rounded-3xl border border-[#FF3B30]/35 bg-gradient-to-r from-[#1a0b0a] via-[#120b0a] to-[#0f0f12] p-6 sm:p-8">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FF3B30]/20 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF3B30]/15 text-[#FF3B30] border border-[#FF3B30]/30">
                    <Quote size={20} />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF6B35]">
                      My Philosophy
                    </p>
                    <blockquote className="mt-1.5 font-serif-accent italic text-xl sm:text-2xl lg:text-[26px] leading-snug text-white">
                      &ldquo;{ABOUT.philosophy}&rdquo;
                    </blockquote>
                  </div>
                </div>
              </div>
            </RevealFrame>
          </div>
        </div>

        {/* Education — Academic Journey */}
        <div className="mt-20">
          <RevealFrame className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6B35]">
                Academic Journey
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white">
                EDUCATION<span className="text-[#FF3B30]">.</span>
              </h3>
            </div>
            <GraduationCap size={28} className="hidden sm:block text-[#FF3B30]/70" />
          </RevealFrame>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDUCATION.map((edu, index) => (
              <RevealFrame key={edu.institution} delay={index * 0.08}>
                <article
                  className={`group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    index === 0
                      ? 'border-[#FF3B30]/40 bg-gradient-to-b from-[#170c0b] to-[#0d0d10] hover:border-[#FF3B30]/80'
                      : 'border-white/10 bg-[#0d0d10] hover:border-[#FF6B35]/50'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[#71717A]">
                      0{index + 1}
                    </span>
                    {edu.highlight && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wide text-[#FF6B35]">
                        <Award size={11} />
                        {edu.highlight}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-semibold leading-snug text-white">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#FF6B35]">{edu.degree}</p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-xs sm:text-[13px] leading-relaxed text-[#B4B4BC]">
                    {edu.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
