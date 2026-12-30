import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Mail, Sparkles } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-[#080808] pt-18 pb-5 md:pt-20"
    >
      {/* Dramatic crimson atmospheric spotlight matching reference video */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,59,48,0.52) 0%, rgba(255,107,53,0.18) 38%, rgba(8,8,8,0) 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 noise-overlay opacity-40"
        aria-hidden="true"
      />

      {/* Top corner architectural micro-labels */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="relative z-20 mx-auto flex w-full max-w-[1440px] items-start justify-between px-5 sm:px-8 lg:px-12"
      >
        <div className="hidden sm:block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] leading-relaxed">
          <p className="text-[#F5F5F5]">GEN AI DEVELOPER · AI ENGINEER</p>
          <p>B.TECH MECH · MINOR AI &amp; ML</p>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('contact')}
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E4E4E7] backdrop-blur-sm transition hover:border-[#FF3B30]/60 hover:text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF3B30] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3B30]" />
          </span>
          Open to Opportunities
        </button>
      </motion.div>

      {/* Center poster stage: massive PORTFOLIO typography + overlapping suit portrait */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pt-2 sm:px-8 lg:px-12">
        <div className="relative flex w-full flex-col items-center justify-center lg:min-h-[540px]">
          {/* Giant background PORTFOLIO wordmark (outline -> solid crimson reveal) */}
          <div
            className="pointer-events-none select-none w-full flex items-center justify-center lg:absolute lg:inset-x-0 lg:top-[3%] z-0 py-3"
            aria-hidden="true"
          >
            <div className="relative inline-flex items-center justify-center">
              {/* Hollow outline base — exact same typography & tracking as solid fill */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[15.5vw] sm:text-[14.2vw] lg:text-[13.4vw] xl:text-[192px] leading-[1.0] uppercase tracking-[-0.015em] text-stroke-crimson-strong whitespace-nowrap pr-[0.04em]"
              >
                PORTFOLIO
              </motion.span>
              {/* Solid crimson wipe fill layered perfectly on top */}
              <motion.span
                initial={{ clipPath: 'inset(-8% 100% -8% -4%)' }}
                animate={{ clipPath: 'inset(-8% -4% -8% -4%)' }}
                transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-display absolute inset-0 text-[15.5vw] sm:text-[14.2vw] lg:text-[13.4vw] xl:text-[192px] leading-[1.0] uppercase tracking-[-0.015em] whitespace-nowrap pr-[0.04em] bg-gradient-to-b from-[#FF4B3E] via-[#FF3B30] to-[#C82018] bg-clip-text text-transparent drop-shadow-[0_14px_45px_rgba(255,59,48,0.34)]"
              >
                PORTFOLIO
              </motion.span>
            </div>
          </div>

          {/* Centered foreground portrait overlapping PORTFOLIO */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 -mt-10 sm:-mt-16 lg:mt-4 w-[250px] sm:w-[310px] lg:w-[375px] xl:w-[405px] aspect-[3/4] flex items-end justify-center pointer-events-none"
          >
            {/* Subtle red rim glow directly behind shoulders */}
            <div
              className="absolute bottom-6 left-1/2 h-[72%] w-[82%] -translate-x-1/2 rounded-full opacity-45 blur-[55px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,59,48,0.65) 0%, rgba(255,107,53,0.22) 50%, transparent 75%)',
              }}
              aria-hidden="true"
            />
            <img
              src={PROFILE.heroPortrait}
              onError={(e) => {
                e.currentTarget.src = PROFILE.fallbackPortrait;
              }}
              alt="Joseph Kumar wearing a tailored dark charcoal suit"
              className="relative z-10 h-full w-full object-cover object-top portrait-vignette-mask drop-shadow-[0_24px_45px_rgba(0,0,0,0.8)]"
            />
          </motion.div>

          {/* Left side intro overlay — desktop absolute, mobile stacked cleanly below portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mt-4 flex w-full max-w-[460px] flex-col items-center text-center lg:absolute lg:bottom-6 lg:left-0 lg:mt-0 lg:items-start lg:text-left"
          >
            {/* Subtle obsidian scrim behind left name block so it pops sharply over PORTFOLIO */}
            <div
              className="pointer-events-none absolute -inset-x-6 -top-6 bottom-12 -z-10 hidden rounded-3xl lg:block"
              style={{
                background:
                  'radial-gradient(ellipse at 32% 45%, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.45) 55%, rgba(8,8,8,0) 80%)',
              }}
              aria-hidden="true"
            />

            <span className="font-serif-accent italic text-2xl sm:text-3xl text-[#F5F5F5]/95 -mb-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              Hello, I&apos;m
            </span>
            <h1 className="font-display text-5xl sm:text-6xl xl:text-[66px] uppercase leading-[0.9] tracking-tight text-[#F5F5F5] drop-shadow-[0_8px_30px_rgba(0,0,0,0.95)]">
              {PROFILE.firstName}{' '}
              <span className="text-[#FF3B30] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                {PROFILE.lastName}
              </span>
            </h1>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#0b0b0e]/90 px-3.5 py-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.11em] text-[#FF6B35] backdrop-blur-md">
              <Sparkles size={11} className="shrink-0 text-[#FF3B30]" />
              <span className="leading-snug">{PROFILE.headlineRoles}</span>
            </div>

            <p className="mt-3.5 text-sm sm:text-[15px] font-medium leading-snug text-[#F5F5F5]">
              {PROFILE.heroStatement}
            </p>
            <p className="mt-2 max-w-[400px] text-xs sm:text-[13px] leading-relaxed text-[#B4B4BC]">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA group — sleek single horizontal row on sm+ */}
            <div className="mt-5 flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-white shadow-[0_0_28px_rgba(255,59,48,0.45)] transition hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(255,59,48,0.65)] active:scale-[0.98]"
              >
                Explore My Work
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="whitespace-nowrap inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#121216]/90 px-4 py-2.5 text-xs sm:text-[13px] font-medium text-[#F5F5F5] backdrop-blur-md transition hover:border-[#FF3B30]/70 hover:bg-[#1a1a20]"
              >
                <Download size={14} className="text-[#FF6B35]" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-2.5 text-xs sm:text-[13px] font-medium text-[#D4D4D8] transition hover:text-[#FF6B35]"
              >
                <Mail size={14} />
                Let&apos;s Connect
              </button>
            </div>
          </motion.div>

          {/* Right side stacked stats (matching reference video right-edge stats) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mt-8 grid w-full max-w-[440px] grid-cols-2 gap-4 rounded-2xl border border-white/8 bg-[#0e0e11]/75 p-4 backdrop-blur-md lg:absolute lg:right-0 lg:bottom-10 lg:mt-0 lg:flex lg:w-auto lg:max-w-none lg:flex-col lg:items-end lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center lg:items-end ${
                  idx !== HERO_STATS.length - 1
                    ? 'lg:border-b lg:border-white/10 lg:pb-3'
                    : ''
                }`}
              >
                <span className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-none text-[#FF3B30] glow-text-crimson">
                  {stat.value}
                </span>
                <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA] text-center lg:text-right">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom availability & scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="relative z-20 mx-auto mt-3 flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 border-t border-white/8 px-5 pt-3 sm:flex-row sm:px-8 lg:px-12"
      >
        <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] text-center sm:text-left">
          {PROFILE.availabilityLine}
        </p>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF6B35] transition hover:text-white"
        >
          Scroll to explore
          <span className="inline-flex h-5 w-3.5 items-start justify-center rounded-full border border-[#FF3B30]/60 p-0.5">
            <motion.span
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-[#FF3B30]"
            />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
