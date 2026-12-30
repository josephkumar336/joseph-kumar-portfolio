import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CollabBadgeProps {
  label: string;
  color: string;
  positionClass: string;
  delay?: number;
}

/**
 * Subtle Figma-inspired collaborative cursor pill echoing the reference video's
 * live design-studio reveal aesthetic.
 */
export function CollabCursorTag({
  label,
  color,
  positionClass,
  delay = 0.2,
}: CollabBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12, y: 10, scale: 0.9 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute z-20 hidden sm:flex items-center gap-1 ${positionClass}`}
      aria-hidden="true"
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        className="-mt-3 -mr-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M2 1.5L13.5 7.5L8.2 9.1L6.2 14.5L2 1.5Z"
          fill={color}
          stroke="#080808"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{ backgroundColor: color }}
        className="rounded-sm px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide text-[#080808] shadow-lg"
      >
        {label}
      </span>
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  tagLabel?: string;
  tagColor?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  tagLabel,
  tagColor = '#FF3B30',
}: SectionHeadingProps) {
  return (
    <div className="relative mb-12 md:mb-16">
      {tagLabel && (
        <CollabCursorTag
          label={tagLabel}
          color={tagColor}
          positionClass="-top-6 left-48 md:left-60"
          delay={0.25}
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6B35]">
            <span className="h-[1px] w-7 bg-gradient-to-r from-[#FF3B30] to-[#FF6B35]" />
            {eyebrow}
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.94] tracking-tight text-[#F5F5F5]">
            {title}{' '}
            {accentWord && (
              <span className="text-[#FF3B30] glow-text-crimson">{accentWord}</span>
            )}
          </h2>
        </div>
        {description && (
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
}

interface RevealFrameProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealFrame({ children, delay = 0, className = '' }: RevealFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
