'use client';

import { motion } from 'framer-motion';
import {
  FileStack,
  Shield,
  Tags,
  Users,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

/**
 * Solutions Page
 *
 * LIS Concepts Demonstrated:
 * - Records Management (ISO 15489)
 * - Digital Preservation strategies
 * - Metadata schema design
 * - Knowledge Management systems
 */

const solutions = [
  {
    id: 'records',
    icon: FileStack,
    title: 'Records Management',
    subtitle: 'Systematic control of organizational records',
    description:
      'Implement comprehensive records management programs that ensure regulatory compliance, operational efficiency, and institutional accountability. Our approach aligns with ISO 15489 standards and industry best practices.',
    capabilities: [
      {
        title: 'Retention Scheduling',
        description:
          'Develop legally defensible retention schedules based on regulatory requirements, business needs, and historical value assessment.',
      },
      {
        title: 'Classification Systems',
        description:
          'Design functional classification schemes that organize records by business activity rather than organizational structure.',
      },
      {
        title: 'Disposition Management',
        description:
          'Implement secure disposition workflows with audit trails, legal hold management, and certificate of destruction.',
      },
      {
        title: 'Compliance Auditing',
        description:
          'Regular assessments to verify recordkeeping practices meet regulatory and policy requirements.',
      },
    ],
    benefits: [
      'Reduced legal and compliance risk',
      'Lower storage costs through timely disposition',
      'Faster information retrieval',
      'Improved decision-making accuracy',
    ],
  },
  {
    id: 'preservation',
    icon: Shield,
    title: 'Digital Preservation',
    subtitle: 'Long-term accessibility of digital assets',
    description:
      'Ensure the long-term accessibility, authenticity, and integrity of digital content through systematic preservation strategies. We implement OAIS-compliant frameworks that protect your digital heritage.',
    capabilities: [
      {
        title: 'Format Migration',
        description:
          'Proactive migration of content from obsolete formats to current standards, maintaining authenticity and integrity.',
      },
      {
        title: 'Integrity Monitoring',
        description:
          'Continuous checksum verification and fixity checking to detect and respond to data degradation.',
      },
      {
        title: 'Redundant Storage',
        description:
          'Geographically distributed storage with multiple copies to protect against localized disasters.',
      },
      {
        title: 'Preservation Metadata',
        description:
          'Comprehensive PREMIS-based metadata to document preservation actions and maintain provenance.',
      },
    ],
    benefits: [
      'Protection against technology obsolescence',
      'Maintained authenticity over time',
      'Regulatory compliance for retention',
      'Preserved institutional memory',
    ],
  },
  {
    id: 'metadata',
    icon: Tags,
    title: 'Metadata Structuring',
    subtitle: 'Descriptive frameworks for information assets',
    description:
      "Design and implement metadata schemas that enhance discoverability, interoperability, and semantic precision. We create metadata architectures that scale with your organization's evolving needs.",
    capabilities: [
      {
        title: 'Schema Design',
        description:
          'Custom metadata schemas based on Dublin Core, MODS, or domain-specific standards tailored to your content.',
      },
      {
        title: 'Controlled Vocabularies',
        description:
          'Development of thesauri, taxonomies, and authority files that ensure consistent terminology.',
      },
      {
        title: 'Automated Extraction',
        description:
          'Implementation of automated metadata extraction using AI/ML to reduce manual cataloging burden.',
      },
      {
        title: 'Quality Assurance',
        description:
          'Validation rules and quality metrics to maintain metadata accuracy and completeness.',
      },
    ],
    benefits: [
      'Enhanced search precision and recall',
      'Improved data interoperability',
      'Reduced cataloging costs',
      'Better content contextualization',
    ],
  },
  {
    id: 'knowledge',
    icon: Users,
    title: 'Knowledge Sharing Systems',
    subtitle: 'Platforms for organizational learning',
    description:
      'Build knowledge management ecosystems that capture tacit expertise, facilitate collaboration, and accelerate organizational learning. We design systems that transform individual knowledge into organizational capability.',
    capabilities: [
      {
        title: 'Knowledge Capture',
        description:
          'Structured processes for documenting best practices, lessons learned, and expert insights.',
      },
      {
        title: 'Collaboration Platforms',
        description:
          'Implementation of wikis, forums, and social intranets that foster knowledge exchange.',
      },
      {
        title: 'Expertise Location',
        description:
          'People-finder systems that connect knowledge seekers with subject matter experts.',
      },
      {
        title: 'Analytics & Insights',
        description:
          'Dashboards and reports that reveal knowledge gaps, usage patterns, and content effectiveness.',
      },
    ],
    benefits: [
      'Accelerated onboarding and training',
      'Reduced knowledge loss from turnover',
      'Faster problem resolution',
      'Innovation through knowledge reuse',
    ],
  },
];

export default function SolutionsPage() {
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
              Our Solutions
            </span>
            <h1 className='text-4xl sm:text-5xl font-bold text-white leading-tight mb-6'>
              Information Management Solutions
            </h1>
            <p className='text-lg text-white/80 leading-relaxed'>
              Comprehensive services designed to organize, preserve, and
              maximize the value of your organizational information assets. Each
              solution is grounded in established LIS principles and industry
              standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='space-y-20'>
            {solutions.map((solution, solutionIndex) => {
              const Icon = solution.icon;
              const isEven = solutionIndex % 2 === 0;

              return (
                <motion.article
                  key={solution.id}
                  id={solution.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className='scroll-mt-24'>
                  {/* Solution Header */}
                  <div
                    className={`grid lg:grid-cols-2 gap-12 items-start mb-12 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={!isEven ? 'lg:order-2' : ''}>
                      <div className='inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 mb-6'>
                        <Icon
                          className='w-7 h-7 text-accent'
                          aria-hidden='true'
                        />
                      </div>
                      <h2 className='text-3xl sm:text-4xl font-bold text-primary mb-3'>
                        {solution.title}
                      </h2>
                      <p className='text-lg text-accent font-medium mb-4'>
                        {solution.subtitle}
                      </p>
                      <p className='text-secondary leading-relaxed'>
                        {solution.description}
                      </p>
                    </div>

                    <div
                      className={`bg-surface rounded-2xl p-8 border border-border ${!isEven ? 'lg:order-1' : ''}`}>
                      <h3 className='text-sm font-semibold uppercase tracking-wider text-muted mb-6'>
                        Key Benefits
                      </h3>
                      <ul className='space-y-4'>
                        {solution.benefits.map((benefit, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className='flex items-start gap-3'>
                            <CheckCircle2 className='w-5 h-5 text-success shrink-0 mt-0.5' />
                            <span className='text-foreground'>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Capabilities Grid */}
                  <div className='grid sm:grid-cols-2 gap-6'>
                    {solution.capabilities.map((capability, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className='p-6 bg-surface rounded-xl border border-border hover:border-accent/30 transition-colors'>
                        <h4 className='text-lg font-semibold text-primary mb-2'>
                          {capability.title}
                        </h4>
                        <p className='text-secondary text-sm leading-relaxed'>
                          {capability.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Divider */}
                  {solutionIndex < solutions.length - 1 && (
                    <div className='mt-20 border-t border-border' />
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards Section */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Standards & Frameworks'
            title='Grounded in Industry Best Practices'
            description='Our solutions are built on internationally recognized standards that ensure quality, interoperability, and compliance.'
            alignment='center'
          />
          <div className='mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {[
              { name: 'ISO 15489', description: 'Records Management' },
              { name: 'OAIS', description: 'Digital Preservation' },
              { name: 'Dublin Core', description: 'Metadata Standards' },
              { name: 'ISO 30401', description: 'Knowledge Management' },
            ].map((standard, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className='text-center p-6 bg-background rounded-xl border border-border'>
                <div className='text-2xl font-bold text-primary mb-2'>
                  {standard.name}
                </div>
                <div className='text-sm text-secondary'>
                  {standard.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 lg:py-24 bg-primary'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className='text-3xl sm:text-4xl font-bold text-white mb-4'>
              Find the Right Solution for Your Organization
            </h2>
            <p className='text-lg text-white/80 mb-8'>
              Every organization has unique information challenges. Let&apos;s
              discuss how we can tailor our solutions to meet your specific
              needs.
            </p>
            <Button
              href='/contact'
              variant='secondary'
              size='lg'
              icon={ArrowRight}>
              Request a Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
