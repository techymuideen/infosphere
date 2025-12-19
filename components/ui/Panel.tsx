'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

/**
 * Panel Component
 *
 * Structured content panel used throughout the site.
 * Implements consistent visual hierarchy and spacing.
 */

interface PanelProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  index?: number;
  variant?: 'default' | 'bordered' | 'filled';
}

export default function Panel({
  icon: Icon,
  title,
  description,
  features,
  index = 0,
  variant = 'default',
}: PanelProps) {
  const variants = {
    default: 'bg-surface border border-border hover:border-accent/30',
    bordered: 'bg-transparent border-2 border-border hover:border-primary',
    filled: 'bg-primary/5 border border-transparent hover:bg-primary/10',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`
        p-6 lg:p-8 rounded-xl transition-all duration-300
        ${variants[variant]}
      `}>
      {Icon && (
        <div className='inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-5'>
          <Icon className='w-6 h-6 text-accent' aria-hidden='true' />
        </div>
      )}
      <h3 className='text-xl font-semibold text-primary mb-3'>{title}</h3>
      <p className='text-secondary leading-relaxed mb-4'>{description}</p>
      {features && features.length > 0 && (
        <ul className='space-y-2'>
          {features.map((feature, i) => (
            <li
              key={i}
              className='flex items-start gap-2 text-sm text-secondary'>
              <span
                className='w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0'
                aria-hidden='true'
              />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}
