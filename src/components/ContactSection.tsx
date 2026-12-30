import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CollabCursorTag, RevealFrame } from './CollabReveal';

const SPHERE_NODES = [
  { label: 'LLM', color: '#FF3B30' },
  { label: 'RAG', color: '#FF6B35' },
  { label: 'PY', color: '#F59E0B' },
  { label: 'FAISS', color: '#FF3B30' },
  { label: 'SQL', color: '#E4E4E7' },
  { label: 'AI', color: '#FF6B35' },
  { label: 'GIT', color: '#FF3B30' },
  { label: 'REACT', color: '#38BDF8' },
  { label: 'GROQ', color: '#FF6B35' },
  { label: 'LLAMA', color: '#FF3B30' },
  { label: 'CHAIN', color: '#F59E0B' },
  { label: 'CAD', color: '#A1A1AA' },
  { label: 'AGENT', color: '#FF3B30' },
  { label: 'UI', color: '#FF6B35' },
  { label: 'API', color: '#E4E4E7' },
  { label: 'DATA', color: '#FF3B30' },
  { label: 'FLOW', color: '#FF6B35' },
  { label: 'NLP', color: '#F59E0B' },
];

/**
 * Lightweight 3D-projected rotating tech constellation sphere matching
 * the spinning badge orb in the reference video's contact section.
 */
function TechOrb() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setAngle((now - start) * 0.00045);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const radius = 128;
  const n = SPHERE_NODES.length;

  return (
    <div className="relative mx-auto flex h-[320px] w-[320px] sm:h-[360px] sm:w-[360px] items-center justify-center select-none">
      {/* Warm atmospheric sphere aura */}
      <div
        className="pointer-events-none absolute inset-10 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,59,48,0.65) 0%, rgba(255,107,53,0.18) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-6 rounded-full border border-white/[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-16 rounded-full border border-[#FF3B30]/15"
        aria-hidden="true"
      />

      {SPHERE_NODES.map((node, i) => {
        // Fibonacci sphere distribution
        const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i + angle;

        const x = Math.sin(phi) * Math.cos(theta) * radius;
        const y = Math.cos(phi) * radius * 0.88;
        const z = Math.sin(phi) * Math.sin(theta) * radius;

        const depth = (z + radius) / (2 * radius); // 0..1
        const scale = 0.68 + depth * 0.48;
        const opacity = 0.25 + depth * 0.75;

        return (
          <div
            key={node.label}
            style={{
              transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
              opacity,
              zIndex: Math.round(depth * 20),
            }}
            className="absolute flex items-center justify-center rounded-xl border border-white/12 bg-[#111115]/90 px-2.5 py-1.5 font-mono-tech text-[10px] font-semibold tracking-wider text-white shadow-lg backdrop-blur-sm"
          >
            <span
              className="mr-1.5 h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: node.color }}
            />
            {node.label}
          </div>
        );
      })}

      <span className="pointer-events-none absolute bottom-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
        AI · Automation · Engineering
      </span>
    </div>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'info' | 'err'; text: string } | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFeedback({ type: 'err', text: 'Please enter your name and a short message.' });
      return;
    }

    const composed = `Hi Joseph,\n\nName: ${name.trim()}${
      org.trim() ? `\nCompany / College: ${org.trim()}` : ''
    }\n\n${message.trim()}`;

    if (PROFILE.email) {
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${name.trim()}`
      )}&body=${encodeURIComponent(composed)}`;
      window.location.href = mailto;
      setFeedback({
        type: 'ok',
        text: 'Opening your email app with this pre-filled message.',
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(composed);
      setFeedback({
        type: 'info',
        text: 'Message copied to clipboard. Add your email in src/data/portfolio.ts to enable direct mailto sending.',
      });
    } catch {
      setFeedback({
        type: 'info',
        text: 'Direct email is not yet configured in src/data/portfolio.ts. Please connect via LinkedIn once added.',
      });
    }
  };

  const handleCopyEmail = async () => {
    if (!PROFILE.email) {
      setFeedback({
        type: 'info',
        text: 'Email address placeholder — update PROFILE.email in src/data/portfolio.ts with your professional email.',
      });
      return;
    }
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setFeedback({ type: 'info', text: `Email: ${PROFILE.email}` });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#080808] pt-24 pb-10 md:pt-32"
    >
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF3B30 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Headline, honest links, message card */}
          <div className="lg:col-span-7">
            <RevealFrame>
              <p className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6B35]">
                <span className="h-[1px] w-7 bg-gradient-to-r from-[#FF3B30] to-[#FF6B35]" />
                07 · Contact
              </p>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.94] text-white">
                LET&apos;S BUILD
                <br />
                SOMETHING{' '}
                <span className="text-[#FF3B30] glow-text-crimson">INTELLIGENT.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                Have an idea? I&apos;m interested in connecting with developers, technology
                enthusiasts, recruiters, and organizations working on innovative AI solutions.
                Let&apos;s turn ideas into real-world applications.
              </p>
            </RevealFrame>

            {/* Quick connect pills */}
            <RevealFrame delay={0.08} className="mt-7 flex flex-wrap items-center gap-3">
              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-[#FF3B30] hover:bg-[#FF3B30]/15"
                >
                  <Linkedin size={14} className="text-[#FF3B30]" />
                  LinkedIn · {PROFILE.linkedinLabel}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-[#E4E4E7]">
                  <Linkedin size={14} className="text-[#FF3B30]" />
                  LinkedIn: {PROFILE.linkedinLabel}
                </span>
              )}

              {PROFILE.githubUrl ? (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-[#FF3B30] hover:bg-[#FF3B30]/15"
                >
                  <Github size={14} className="text-[#FF6B35]" />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 bg-white/[0.02] px-4 py-2 text-xs text-[#8E8E98]">
                  <Github size={14} />
                  GitHub · Link coming soon
                </span>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#E4E4E7] transition hover:border-[#FF3B30]/60 hover:text-white"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-emerald-400" />
                ) : PROFILE.email ? (
                  <Copy size={14} className="text-[#FF6B35]" />
                ) : (
                  <Mail size={14} className="text-[#FF6B35]" />
                )}
                {PROFILE.email
                  ? copiedEmail
                    ? 'Email copied'
                    : PROFILE.email
                  : 'Email · Coming soon'}
              </button>

              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  download="Joseph_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/45 bg-[#FF3B30]/12 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF3B30]/25"
                >
                  <Download size={14} className="text-[#FF6B35]" />
                  Resume PDF
                </a>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs text-[#A1A1AA]">
                <MapPin size={13} className="text-[#FF3B30]" />
                {PROFILE.location}
              </span>
            </RevealFrame>

            {/* Message Card */}
            <RevealFrame delay={0.14} className="relative mt-8">
              <CollabCursorTag
                label="Say Hi"
                color="#FF6B35"
                positionClass="-top-3 right-8"
                delay={0.3}
              />
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-3xl p-5 sm:p-6"
              >
                <p className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D4D4D8]">
                  Visiting? Tell me who you are
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-[#71717A] outline-none transition focus:border-[#FF3B30]"
                  />
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Company or college (optional)"
                    className="rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-[#71717A] outline-none transition focus:border-[#FF3B30]"
                  />
                </div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share an opportunity, AI idea, or collaboration note..."
                  className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-[#71717A] outline-none transition focus:border-[#FF3B30]"
                />

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,59,48,0.4)] transition hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(255,59,48,0.65)]"
                  >
                    <Send size={14} />
                    {PROFILE.email ? 'Send Message' : 'Copy Note'}
                  </button>

                  {feedback && (
                    <p
                      className={`text-xs ${
                        feedback.type === 'err'
                          ? 'text-[#FF6B35]'
                          : feedback.type === 'ok'
                          ? 'text-emerald-400'
                          : 'text-[#A1A1AA]'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}
                </div>
              </form>
            </RevealFrame>
          </div>

          {/* Right: Rotating Tech Constellation Sphere */}
          <div className="lg:col-span-5">
            <RevealFrame delay={0.12}>
              <TechOrb />
            </RevealFrame>
          </div>
        </div>

        {/* Massive Hollow Outlined Footer Wordmark matching reference video */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-20 border-t border-white/10 pt-8 text-center"
        >
          <p
            className="select-none font-display text-[13vw] sm:text-[12vw] lg:text-[11vw] xl:text-[152px] uppercase leading-[0.88] tracking-tight text-stroke-crimson"
            aria-hidden="true"
          >
            {PROFILE.name}
          </p>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#71717A] sm:flex-row">
            <span>© {new Date().getFullYear()} Joseph Kumar · Built with React &amp; Motion</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#D4D4D8] transition hover:text-[#FF3B30]"
            >
              Back to top
              <ArrowUp size={13} />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
