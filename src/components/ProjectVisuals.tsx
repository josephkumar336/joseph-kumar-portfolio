import type { ProjectItem } from '../data/portfolio';

/**
 * Bespoke dark-mode mini-UI visuals inside each project card so the portfolio
 * feels rich, engineered, and faithful to each project's real domain.
 */
export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'compliance':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between text-[#A1A1AA]">
            <span className="flex items-center gap-1.5 text-white">
              <span className="h-2 w-2 rounded-full bg-[#FF3B30]" />
              contract_review.pdf
            </span>
            <span className="rounded bg-[#FF3B30]/20 px-1.5 py-0.5 text-[9px] text-[#FF6B35]">
              GDPR · DPDPA
            </span>
          </div>
          <div className="my-3 space-y-2">
            <div className="h-2 w-4/5 rounded bg-white/10" />
            <div className="flex items-center gap-2 rounded border border-[#FF3B30]/45 bg-[#FF3B30]/15 px-2 py-1.5 text-[#FFB4AE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
              Clause 4.2 · Data retention risk flagged
            </div>
            <div className="h-2 w-3/4 rounded bg-white/10" />
            <div className="flex items-center gap-2 rounded border border-[#FF6B35]/35 bg-[#FF6B35]/10 px-2 py-1.5 text-[#FFC9B0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
              Clause 9.1 · Consent notice review
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-[#71717A]">
            <span>FAISS + Llama 3.3 70B</span>
            <span className="text-[#FF6B35]">CSV Report →</span>
          </div>
        </div>
      );

    case 'examiq':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between text-[#A1A1AA]">
            <span className="text-white">Adaptive Exam Engine</span>
            <span className="text-[#FF6B35]">RAG · SYLLABUS</span>
          </div>
          <div className="my-2 grid grid-cols-3 gap-2">
            {[
              { label: 'Q-Gen', h: '70%', c: 'from-[#FF3B30] to-[#FF6B35]' },
              { label: 'Adapt', h: '88%', c: 'from-[#FF6B35] to-[#FF9F43]' },
              { label: 'Tips', h: '60%', c: 'from-[#FF3B30] to-[#B91C1C]' },
            ].map((bar) => (
              <div
                key={bar.label}
                className="flex flex-col items-center justify-end gap-1 rounded-lg border border-white/8 bg-white/[0.02] p-2 h-20"
              >
                <div
                  className={`w-full rounded bg-gradient-to-t ${bar.c} opacity-85`}
                  style={{ height: bar.h }}
                />
                <span className="text-[9px] text-[#A1A1AA]">{bar.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] text-[#71717A]">
            <span>Timed Assessments</span>
            <span className="rounded bg-white/8 px-1.5 py-0.5 text-[#E4E4E7]">Concept</span>
          </div>
        </div>
      );

    case 'hiresmart':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-white">JD Match Pipeline</span>
            <span className="text-[#FF3B30]">Ranking UI</span>
          </div>
          <div className="my-2 space-y-2">
            {[
              { name: 'Profile A', score: 92 },
              { name: 'Profile B', score: 84 },
              { name: 'Profile C', score: 71 },
            ].map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="flex justify-between text-[9px] text-[#D4D4D8]">
                  <span>{c.name}</span>
                  <span className="text-[#FF6B35]">{c.score}% fit (concept)</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35]"
                    style={{ width: `${c.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <span className="text-[9px] text-[#71717A]">Resume screening · Skill-gap view</span>
        </div>
      );

    case 'teacher':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-white">Virtual Classroom HUD</span>
            <span className="flex items-center gap-1 text-[#FF6B35]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3B30]" />
              VOICE AI
            </span>
          </div>
          <div className="my-2 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF3B30]/50 bg-gradient-to-br from-[#FF3B30]/30 to-[#0d0d10]">
              <div className="h-5 w-5 rounded-full bg-white/80" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-2/3 rounded bg-white/25" />
              <div className="flex items-end gap-1 h-4">
                {[35, 80, 55, 100, 65, 90, 45, 70].map((v, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-gradient-to-t from-[#FF3B30] to-[#FF6B35]"
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <span className="text-[9px] text-[#71717A]">Indian English voice · TS Board</span>
        </div>
      );

    case 'worship':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-white">Live Stem Mixer</span>
            <span className="text-[#FF6B35]">KEY · BPM</span>
          </div>
          <div className="my-2 flex items-end justify-between gap-2 px-1 h-20">
            {[
              { lbl: 'PAD', v: 76 },
              { lbl: 'KEYS', v: 58 },
              { lbl: 'BASS', v: 46 },
              { lbl: 'DRUM', v: 64 },
              { lbl: 'AMB', v: 88 },
            ].map((ch) => (
              <div key={ch.lbl} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                <div className="relative h-14 w-2 rounded-full bg-white/10">
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-[#FF3B30] to-[#FF6B35]"
                    style={{ height: `${ch.v}%` }}
                  />
                  <span
                    className="absolute left-1/2 h-2 w-4 -translate-x-1/2 rounded-sm bg-white shadow"
                    style={{ bottom: `calc(${ch.v}% - 4px)` }}
                  />
                </div>
                <span className="text-[8px] text-[#A1A1AA]">{ch.lbl}</span>
              </div>
            ))}
          </div>
          <span className="text-[9px] text-[#71717A]">Atmosphere &amp; live music control</span>
        </div>
      );

    case 'cropconnect':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-white">Agri Network Hub</span>
            <span className="text-[#FF6B35]">FIREBASE</span>
          </div>
          <svg viewBox="0 0 220 90" className="my-1 h-20 w-full">
            <path
              d="M30 65 Q110 10 190 60"
              fill="none"
              stroke="rgba(255,59,48,0.65)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M30 65 Q110 80 190 25"
              fill="none"
              stroke="rgba(255,107,53,0.45)"
              strokeWidth="1.2"
            />
            <circle cx="30" cy="65" r="7" fill="#FF3B30" fillOpacity="0.25" stroke="#FF3B30" />
            <circle cx="110" cy="40" r="9" fill="#FF6B35" fillOpacity="0.25" stroke="#FF6B35" />
            <circle cx="190" cy="60" r="7" fill="#F5F5F5" fillOpacity="0.18" stroke="#F5F5F5" />
            <circle cx="190" cy="25" r="6" fill="#FF3B30" fillOpacity="0.25" stroke="#FF3B30" />
          </svg>
          <span className="text-[9px] text-[#71717A]">4-member team · Frontend &amp; Firebase</span>
        </div>
      );

    case 'drishya':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d] p-4 font-mono-tech text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-white">Fulfilment Geo-Grid</span>
            <span className="text-[#FF3B30]">POSTGIS</span>
          </div>
          <div className="relative my-2 h-20 overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:18px_18px]">
            <div className="absolute top-4 left-7 h-3 w-3 rounded-full bg-[#FF3B30] shadow-[0_0_12px_#FF3B30]" />
            <div className="absolute bottom-4 right-10 h-3.5 w-3.5 rounded-full border-2 border-[#FF6B35] bg-[#080808]" />
            <svg viewBox="0 0 200 80" className="absolute inset-0 h-full w-full">
              <path
                d="M34 22 C85 18, 100 62, 152 58"
                fill="none"
                stroke="#FF6B35"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />
            </svg>
          </div>
          <span className="text-[9px] text-[#71717A]">React · Spring Boot · PostGIS · Streamlit</span>
        </div>
      );
  }
}
