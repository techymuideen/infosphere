'use client';

import { motion } from 'framer-motion';

/**
 * SectionHeader Component
 *
 * Reusable section heading component that enforces consistent:
 * - Visual hierarchy
 * - Typographic styling
 * - Animation patterns
 * - Semantic structure
 */

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  alignment?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeader({
  label,
  title,
  description,
  alignment = 'left',
  dark = false,
}: SectionHeaderProps) {
  const alignmentClasses = alignment === 'center' ? 'text-center' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl ${alignment === 'center' ? 'mx-auto' : ''} ${alignmentClasses}`}>
      {label && (
        <span
          className={`
            inline-block text-sm font-medium uppercase tracking-wider mb-3
            ${dark ? 'text-accent-light' : 'text-accent'}
          `}>
          {label}
        </span>
      )}
      <h2
        className={`
          text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4
          ${dark ? 'text-white' : 'text-primary'}
        `}>
        {title}
      </h2>
      {description && (
        <p
          className={`
            text-lg leading-relaxed
            ${dark ? 'text-white/70' : 'text-secondary'}
          `}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
