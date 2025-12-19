'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  FileStack,
  Search,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
  Quote,
} from 'lucide-react';
import Button from '@/components/ui/Button';

/**
 * Case Studies Page
 *
 * LIS Concepts Demonstrated:
 * - Practical application of information management principles
 * - Problem-solving methodology in information contexts
 * - Measurable outcomes from IM interventions
 */

const caseStudies = [
  {
    id: 'financial-services',
    client: 'Global Financial Services Firm',
    industry: 'Financial Services',
    icon: Building2,
    challenge: {
      title: 'Regulatory Compliance Crisis',
      description:
        'A multinational financial institution faced significant regulatory penalties due to inability to locate required records during audits. With 15 million documents across 40 repositories and no unified classification system, staff spent an average of 45 minutes per records request.',
      painPoints: [
        'No centralized records inventory',
        'Inconsistent retention practices',
        '45-minute average retrieval time',
        '$2.3M in annual compliance penalties',
      ],
    },
    solution: {
      title: 'Enterprise Records Management Program',
      description:
        'We implemented a comprehensive records management framework including a functional classification scheme, organization-wide retention schedule, and automated disposition workflows.',
      components: [
        'Functional classification scheme with 450 record categories',
        'Retention schedule aligned with 12 regulatory frameworks',
        'Metadata schema standardization across all repositories',
        'Automated legal hold and disposition management',
      ],
    },
    results: {
      metrics: [
        { value: '87%', label: 'Reduction in retrieval time' },
        { value: '$1.8M', label: 'Annual compliance savings' },
        { value: '100%', label: 'Audit pass rate' },
        { value: '40%', label: 'Storage cost reduction' },
      ],
      timeline: '18-month implementation',
    },
    testimonial: {
      quote:
        'InfoSphere transformed our records management from a liability into a competitive advantage. We now respond to regulatory inquiries in minutes, not weeks.',
      author: 'Chief Compliance Officer',
    },
  },
  {
    id: 'healthcare',
    client: 'Regional Healthcare Network',
    industry: 'Healthcare',
    icon: FileStack,
    challenge: {
      title: 'Knowledge Silos Impacting Patient Care',
      description:
        "A healthcare network with 12 hospitals struggled to share clinical knowledge and best practices across facilities. Critical lessons learned from patient safety incidents weren't systematically captured or disseminated.",
      painPoints: [
        'No centralized knowledge repository',
        'Best practices locked in individual departments',
        'Repeated safety incidents across facilities',
        '3-month average time to disseminate new protocols',
      ],
    },
    solution: {
      title: 'Clinical Knowledge Management System',
      description:
        'We designed and implemented a knowledge management ecosystem that captures, organizes, and disseminates clinical expertise across the entire healthcare network.',
      components: [
        'Clinical knowledge taxonomy with 2,000+ controlled terms',
        'Peer-reviewed knowledge article workflow',
        'Expertise locator connecting 5,000+ clinical staff',
        'Integration with EMR systems for contextual access',
      ],
    },
    results: {
      metrics: [
        { value: '60%', label: 'Faster protocol adoption' },
        { value: '35%', label: 'Reduction in repeat incidents' },
        { value: '8,000+', label: 'Knowledge articles created' },
        { value: '4.5/5', label: 'User satisfaction rating' },
      ],
      timeline: '24-month implementation',
    },
    testimonial: {
      quote:
        'Our clinical teams now have instant access to the collective wisdom of the entire network. Patient care has measurably improved as a result.',
      author: 'Chief Medical Officer',
    },
  },
  {
    id: 'government',
    client: 'Federal Government Agency',
    industry: 'Government',
    icon: Search,
    challenge: {
      title: 'Digital Preservation Emergency',
      description:
        'A federal agency discovered that 40% of their digital records from the 1990s and 2000s were at risk of loss due to format obsolescence. Critical historical records were stored in proprietary formats no longer supported by current systems.',
      painPoints: [
        '3.2 million files in obsolete formats',
        'No preservation metadata or documentation',
        'Legal mandate for permanent retention',
        'Limited budget and technical expertise',
      ],
    },
    solution: {
      title: 'Digital Preservation Program',
      description:
        'We established an OAIS-compliant digital preservation program that migrated at-risk content, implemented ongoing preservation workflows, and built organizational capacity for long-term stewardship.',
      components: [
        'Format risk assessment and prioritization matrix',
        'Migration workflows for 85+ obsolete formats',
        'PREMIS preservation metadata implementation',
        'Distributed storage with geographic redundancy',
      ],
    },
    results: {
      metrics: [
        { value: '100%', label: 'At-risk files migrated' },
        { value: '99.97%', label: 'Migration accuracy rate' },
        { value: '50 years', label: 'Projected accessibility' },
        { value: 'Zero', label: 'Data loss incidents' },
      ],
      timeline: '36-month implementation',
    },
    testimonial: {
      quote:
        "We've secured decades of institutional memory for future generations. This project demonstrated that digital preservation is achievable even with limited resources.",
      author: 'Agency Records Officer',
    },
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className='bg-linear-to-br from-primary to-primary-light py-16 lg:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='max-w-3xl'>
            <span className='inline-block px-4 py-1.5 bg-white/10 text-accent-light text-sm font-medium rounded-full mb-6'>
              Client Success Stories
            </span>
            <h1 className='text-4xl sm:text-5xl font-bold text-white leading-tight mb-6'>
              Case Studies
            </h1>
            <p className='text-lg text-white/80 leading-relaxed'>
              Real-world examples of how we&apos;ve helped organizations
              overcome information management challenges and achieve measurable
              results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='space-y-24'>
            {caseStudies.map((study, studyIndex) => {
              const Icon = study.icon;

              return (
                <motion.article
                  key={study.id}
                  id={study.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className='scroll-mt-24'>
                  {/* Header */}
                  <div className='flex flex-col md:flex-row md:items-center gap-4 mb-8'>
                    <div className='inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10'>
                      <Icon className='w-7 h-7 text-accent' />
                    </div>
                    <div>
                      <div className='text-sm text-accent font-medium mb-1'>
                        {study.industry}
                      </div>
                      <h2 className='text-2xl sm:text-3xl font-bold text-primary'>
                        {study.client}
                      </h2>
                    </div>
                  </div>

                  {/* Before/After Grid */}
                  <div className='grid lg:grid-cols-2 gap-8 mb-10'>
                    {/* Challenge */}
                    <div className='bg-red-50 rounded-2xl p-8 border border-red-100'>
                      <div className='flex items-center gap-2 mb-4'>
                        <div className='w-2 h-2 rounded-full bg-red-500' />
                        <span className='text-sm font-semibold text-red-700 uppercase tracking-wider'>
                          The Challenge
                        </span>
                      </div>
                      <h3 className='text-xl font-semibold text-red-900 mb-4'>
                        {study.challenge.title}
                      </h3>
                      <p className='text-red-800 mb-6'>
                        {study.challenge.description}
                      </p>
                      <div className='space-y-3'>
                        {study.challenge.painPoints.map((point, i) => (
                          <div
                            key={i}
                            className='flex items-start gap-2 text-sm text-red-700'>
                            <span className='w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0' />
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Solution */}
                    <div className='bg-green-50 rounded-2xl p-8 border border-green-100'>
                      <div className='flex items-center gap-2 mb-4'>
                        <div className='w-2 h-2 rounded-full bg-green-500' />
                        <span className='text-sm font-semibold text-green-700 uppercase tracking-wider'>
                          Our Solution
                        </span>
                      </div>
                      <h3 className='text-xl font-semibold text-green-900 mb-4'>
                        {study.solution.title}
                      </h3>
                      <p className='text-green-800 mb-6'>
                        {study.solution.description}
                      </p>
                      <div className='space-y-3'>
                        {study.solution.components.map((component, i) => (
                          <div
                            key={i}
                            className='flex items-start gap-2 text-sm text-green-700'>
                            <CheckCircle2 className='w-4 h-4 text-green-500 shrink-0 mt-0.5' />
                            {component}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div className='bg-surface rounded-2xl p-8 border border-border mb-8'>
                    <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8'>
                      <div>
                        <div className='flex items-center gap-2 mb-2'>
                          <TrendingUp className='w-5 h-5 text-accent' />
                          <span className='text-sm font-semibold text-accent uppercase tracking-wider'>
                            Results Achieved
                          </span>
                        </div>
                        <div className='flex items-center gap-2 text-sm text-secondary'>
                          <Clock className='w-4 h-4' />
                          {study.results.timeline}
                        </div>
                      </div>
                    </div>

                    <div className='grid grid-cols-2 lg:grid-cols-4 gap-6'>
                      {study.results.metrics.map((metric, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className='text-center'>
                          <div className='text-3xl sm:text-4xl font-bold text-primary mb-1'>
                            {metric.value}
                          </div>
                          <div className='text-sm text-secondary'>
                            {metric.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className='relative bg-primary rounded-2xl p-8 text-white'>
                    <Quote className='absolute top-6 left-6 w-8 h-8 text-white/20' />
                    <div className='relative'>
                      <blockquote className='text-lg leading-relaxed mb-4 pl-6'>
                        &quot;{study.testimonial.quote}&quot;
                      </blockquote>
                      <cite className='text-white/70 text-sm pl-6 not-italic'>
                        — {study.testimonial.author}
                      </cite>
                    </div>
                  </motion.div>

                  {/* Divider */}
                  {studyIndex < caseStudies.length - 1 && (
                    <div className='mt-24 border-t border-border' />
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className='text-3xl sm:text-4xl font-bold text-primary mb-4'>
              Your Success Story Starts Here
            </h2>
            <p className='text-lg text-secondary mb-8'>
              Every organization has unique information challenges. Let us help
              you write your own transformation story.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button
                href='/contact'
                variant='primary'
                size='lg'
                icon={ArrowRight}>
                Discuss Your Challenge
              </Button>
              <Button href='/solutions' variant='outline' size='lg'>
                Explore Solutions
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
