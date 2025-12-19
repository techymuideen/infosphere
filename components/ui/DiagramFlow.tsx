'use client';

import { motion } from 'framer-motion';
import { LucideIcon, ArrowRight } from 'lucide-react';

/**
 * DiagramFlow Component
 *
 * Visual representation of information lifecycle stages.
 * Demonstrates the flow of data through organizational systems.
 *
 * LIS Concept: Information Lifecycle Management
 * - Creation → Organization → Storage → Retrieval → Preservation → Disposition
 */

interface FlowStage {
  icon: LucideIcon;
  label: string;
  description: string;
}

interface DiagramFlowProps {
  stages: FlowStage[];
  title?: string;
}

export default function DiagramFlow({ stages, title }: DiagramFlowProps) {
  return (
    <div className='w-full'>
      {title && (
        <h3 className='text-lg font-semibold text-primary mb-6 text-center'>
          {title}
        </h3>
      )}
      <div className='flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-2'>
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return (
            <div key={index} className='flex items-center'>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className='flex flex-col items-center text-center'>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className='w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-3 shadow-lg'>
                  <Icon
                    className='w-8 h-8 lg:w-10 lg:h-10 text-white'
                    aria-hidden='true'
                  />
                </motion.div>
                <span className='text-sm font-semibold text-primary mb-1'>
                  {stage.label}
                </span>
                <span className='text-xs text-secondary max-w-[120px]'>
                  {stage.description}
                </span>
              </motion.div>
              {index < stages.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                  className='hidden lg:flex items-center px-4'>
                  <ArrowRight
                    className='w-6 h-6 text-accent'
                    aria-hidden='true'
                  />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
