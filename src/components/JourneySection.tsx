import { motion } from 'framer-motion';
import { JOURNEY_MILESTONES, TECH_MARQUEE } from '../data/portfolio';
import { SectionHeading } from './CollabReveal';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="06 · From Engineering to AI"
          title="MY"
          accentWord="JOURNEY."
          description="Five stages tracing my shift from core Mechanical Engineering foundations into Generative AI and enterprise technology."
          tagLabel="Timeline"
          tagColor="#FF6B35"
        />

        {/* Desktop Glowing Red SVG Bezier Wave Timeline matching reference video */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-[76px] hidden lg:block h-28" aria-hidden="true">
            <svg
              viewBox="0 0 1200 120"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="journeyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.4" />
                  <stop offset="35%" stopColor="#FF3B30" stopOpacity="1" />
                  <stop offset="70%" stopColor="#FF6B35" stopOpacity="1" />
                  <stop offset="100%" stopColor="#FF3B30" stopOpacity="0.95" />
                </linearGradient>
                <filter id="crimsonGlow" x="-10%" y="-80%" width="120%" height="260%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <motion.path
                d="M 40 72 C 180 20, 260 110, 360 66 C 470 20, 560 95, 650 56 C 750 18, 860 92, 960 44 C 1050 8, 1110 38, 1160 28"
                stroke="url(#journeyWaveGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                filter="url(#crimsonGlow)"
                initial={{ pathLength: 0, opacity: 0.25 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_MILESTONES.map((step, idx) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`group relative flex flex-col rounded-2xl border border-white/10 bg-[#0d0d10]/95 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF3B30]/60 ${
                  idx % 2 === 1 ? 'lg:mt-12' : 'lg:mt-0'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide text-[#FF6B35]">
                    {step.badge}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B30] shadow-[0_0_12px_rgba(255,59,48,0.9)]" />
                </div>

                <span className="font-display text-3xl sm:text-4xl leading-none text-[#FF3B30] glow-text-crimson">
                  {step.year}
                </span>
                <h3 className="mt-2.5 text-sm sm:text-[15px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Smooth infinite technology marquee strip mirroring reference video */}
      <div className="relative mt-20 overflow-hidden border-y border-white/10 bg-[#0c0c0f]/85 py-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#080808] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#080808] to-transparent"
          aria-hidden="true"
        />
        <div className="animate-marquee items-center gap-10">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap font-display text-xl sm:text-2xl tracking-wider text-white/35 transition-colors hover:text-[#FF3B30]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
