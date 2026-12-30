import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  ABOUT,
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Joseph Kumar Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111114] shadow-2xl"
          >
            {/* Toolbar (hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0c0c0f] px-5 py-3.5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF6B35]">
                  ATS-Friendly Resume Preview
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  Generated directly from verified profile details — ready to print or save as PDF.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {PROFILE.resumeUrl && (
                  <a
                    href={PROFILE.resumeUrl}
                    download="Joseph_Kumar_Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] px-4 py-1.5 text-xs font-semibold text-white shadow-lg transition hover:opacity-95"
                  >
                    <Download size={13} />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white transition hover:border-[#FF3B30]"
                >
                  <Printer size={13} />
                  Print
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#D4D4D8] hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Clean white resume sheet for crisp PDF export */}
            <div className="overflow-y-auto bg-[#18181c] p-4 sm:p-8">
              <div
                id="printable-resume"
                className="mx-auto max-w-[780px] rounded-xl bg-white p-6 sm:p-10 text-[#18181B] shadow-2xl"
              >
                {/* Header */}
                <div className="flex flex-col gap-4 border-b-2 border-[#FF3B30] pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A]">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C82018]">
                      {PROFILE.headlineRoles}
                    </p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#52525B]">
                      {PROFILE.email && (
                        <a href={`mailto:${PROFILE.email}`} className="font-medium text-[#18181B] hover:text-[#C82018]">
                          {PROFILE.email}
                        </a>
                      )}
                      {PROFILE.githubUrl && (
                        <>
                          <span>·</span>
                          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#C82018]">
                            github.com/josephkumar336
                          </a>
                        </>
                      )}
                      {PROFILE.linkedinUrl && (
                        <>
                          <span>·</span>
                          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-[#C82018]">
                            linkedin.com/in/josephkumar-dev
                          </a>
                        </>
                      )}
                      <span>·</span>
                      <span>{PROFILE.location}</span>
                    </p>
                  </div>
                  <img
                    src="/images/joseph-hero-suit.jpg"
                    alt={PROFILE.name}
                    className="h-20 w-16 rounded-md object-cover object-top border border-zinc-200 shrink-0"
                  />
                </div>

                {/* Summary */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                    Summary
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3F3F46]">
                    {ABOUT.paragraphs[0]} {ABOUT.paragraphs[1]}
                  </p>
                </div>

                {/* Experience */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                    Experience &amp; Internships
                  </h3>
                  <div className="mt-2 space-y-3">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-xs font-bold text-[#111827]">
                            {exp.role} — {exp.organization}
                          </p>
                          <span className="text-[11px] text-[#52525B]">{exp.period}</span>
                        </div>
                        {exp.projectTitle && (
                          <p className="text-[11px] font-medium text-[#3F3F46]">
                            Project: {exp.projectTitle}
                          </p>
                        )}
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-[#3F3F46]">
                          {exp.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                    Education
                  </h3>
                  <div className="mt-2 space-y-2">
                    {EDUCATION.map((edu) => (
                      <div key={edu.institution} className="text-[11px]">
                        <p className="font-bold text-[#111827]">
                          {edu.institution} — {edu.degree}
                        </p>
                        <p className="text-[#3F3F46]">{edu.details.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                    Selected Projects &amp; Concepts
                  </h3>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PROJECTS.map((p) => (
                      <div
                        key={p.id}
                        className="rounded border border-zinc-200 p-2 text-[11px]"
                      >
                        <p className="font-bold text-[#111827]">
                          {p.title}{' '}
                          <span className="font-normal text-[#71717A]">
                            ({p.status})
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#3F3F46]">{p.description}</p>
                        <p className="mt-1 font-mono text-[10px] text-[#52525B]">
                          {p.techStack.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills & Achievements */}
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                      Technical Exposure
                    </h3>
                    <div className="mt-1.5 space-y-1 text-[11px] text-[#3F3F46]">
                      {SKILL_GROUPS.map((g) => (
                        <p key={g.category}>
                          <strong className="text-[#111827]">{g.category}:</strong>{' '}
                          {g.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C82018]">
                      Achievements
                    </h3>
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-[#3F3F46]">
                      {ACHIEVEMENTS.map((a) => (
                        <li key={a.title}>
                          <strong className="text-[#111827]">{a.title}:</strong> {a.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
