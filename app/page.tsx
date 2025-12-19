'use client';

import { motion } from 'framer-motion';
import {
  Database,
  FileStack,
  Search,
  Shield,
  Archive,
  Trash2,
  ArrowRight,
  CheckCircle2,
  Layers,
  Network,
  BarChart3,
  Workflow,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import DiagramFlow from '@/components/ui/DiagramFlow';
import Panel from '@/components/ui/Panel';
import Button from '@/components/ui/Button';

/**
 * Overview Page (Homepage)
 *
 * LIS Concepts Demonstrated:
 * - Information Lifecycle Management (ILM)
 * - Records continuum theory
 * - Information governance frameworks
 * - Knowledge organization principles
 */

// Information Lifecycle Stages
const lifecycleStages = [
  {
    icon: Database,
    label: 'Creation',
    description: 'Data origination & capture',
  },
  {
    icon: FileStack,
    label: 'Organization',
    description: 'Classification & indexing',
  },
  {
    icon: Search,
    label: 'Retrieval',
    description: 'Access & discovery',
  },
  {
    icon: Shield,
    label: 'Preservation',
    description: 'Long-term storage',
  },
  {
    icon: Archive,
    label: 'Archive',
    description: 'Historical retention',
  },
  {
    icon: Trash2,
    label: 'Disposition',
    description: 'Secure disposal',
  },
];

// Core capabilities
const capabilities = [
  {
    icon: Layers,
    title: 'Records Governance',
    description:
      'Implement comprehensive records management programs aligned with ISO 15489 standards for regulatory compliance.',
    features: [
      'Retention schedule development',
      'Disposition management',
      'Compliance auditing',
    ],
  },
  {
    icon: Network,
    title: 'Knowledge Architecture',
    description:
      'Design taxonomies, ontologies, and metadata schemas that enable efficient information discovery.',
    features: [
      'Controlled vocabularies',
      'Semantic relationships',
      'Faceted classification',
    ],
  },
  {
    icon: BarChart3,
    title: 'Information Analytics',
    description:
      'Transform raw data into actionable insights through structured analysis and visualization.',
    features: ['Content auditing', 'Usage pattern analysis', 'ROI measurement'],
  },
  {
    icon: Workflow,
    title: 'Process Optimization',
    description:
      'Streamline information workflows to reduce redundancy and accelerate decision-making.',
    features: [
      'Workflow automation',
      'Bottleneck identification',
      'Quality assurance',
    ],
  },
];

// Value propositions
const valueProps = [
  'Reduce information retrieval time by up to 40%',
  'Ensure regulatory compliance across all records',
  'Minimize data redundancy and storage costs',
  'Accelerate organizational decision-making',
  'Preserve institutional knowledge assets',
  'Enable seamless knowledge transfer',
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className='relative bg-linear-to-br from-primary via-primary-light to-primary overflow-hidden'>
        {/* Background Pattern */}
        <div className='absolute inset-0 opacity-10'>
          <div
            className='absolute inset-0'
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}>
              <span className='inline-block px-4 py-1.5 bg-white/10 text-accent-light text-sm font-medium rounded-full mb-6'>
                Information Lifecycle Management
              </span>
              <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6'>
                Transform Information Into{' '}
                <span className='text-accent-light'>Strategic Assets</span>
              </h1>
              <p className='text-lg text-white/80 leading-relaxed mb-8 max-w-xl'>
                InfoSphere delivers professional information management
                solutions that organize, preserve, and unlock the value of your
                organizational knowledge.
              </p>
              <div className='flex flex-col sm:flex-row gap-4'>
                <Button
                  href='/solutions'
                  variant='secondary'
                  size='lg'
                  icon={ArrowRight}>
                  Explore Solutions
                </Button>
                <Button
                  href='/case-studies'
                  variant='outline'
                  size='lg'
                  className='border-white/30 text-white hover:bg-white hover:text-primary'>
                  View Case Studies
                </Button>
              </div>
            </motion.div>

            {/* Metrics Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='grid grid-cols-2 gap-4'>
              {[
                { value: 500, suffix: '+', label: 'Projects Delivered' },
                { value: 98, suffix: '%', label: 'Client Satisfaction' },
                { value: 40, suffix: '%', label: 'Efficiency Gains' },
                { value: 15, suffix: '+', label: 'Years Experience' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className='bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center'>
                  <div className='text-3xl sm:text-4xl font-bold text-white mb-1'>
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className='text-sm text-white/70'>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Information Lifecycle Diagram */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Core Methodology'
            title='The Information Lifecycle'
            description='Every piece of information follows a predictable journey. Understanding and managing this lifecycle is fundamental to effective information governance.'
            alignment='center'
          />
          <div className='mt-12 lg:mt-16'>
            <DiagramFlow
              stages={lifecycleStages}
              title='From Creation to Disposition'
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className='text-center text-secondary mt-10 max-w-2xl mx-auto'>
            Our approach ensures seamless transitions between each phase,
            maintaining data integrity, accessibility, and compliance throughout
            the entire information lifecycle.
          </motion.p>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className='py-16 lg:py-24 bg-background' id='approach'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='What We Do'
            title='Comprehensive Information Solutions'
            description='We partner with organizations to design and implement information management systems that drive operational excellence.'
          />
          <div className='mt-12 grid sm:grid-cols-2 gap-6'>
            {capabilities.map((capability, index) => (
              <Panel
                key={capability.title}
                icon={capability.icon}
                title={capability.title}
                description={capability.description}
                features={capability.features}
                index={index}
                variant='bordered'
              />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className='py-16 lg:py-24 bg-primary' id='about'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <SectionHeader
              label='Why InfoSphere'
              title='Measurable Impact on Information Performance'
              description='Organizations that implement structured information management see tangible improvements across operations, compliance, and knowledge utilization.'
              dark
            />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='space-y-4'>
              {valueProps.map((prop, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className='flex items-start gap-3 text-white/90'>
                  <CheckCircle2 className='w-5 h-5 text-accent-light shrink-0 mt-0.5' />
                  <span>{prop}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Industry Context'
            title='The Information Challenge'
            description='Organizations worldwide struggle with information overload. Effective management turns this challenge into competitive advantage.'
            alignment='center'
          />
          <div className='mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8'>
            <AnimatedCounter end={80} suffix='%' label='Unstructured Data' />
            <AnimatedCounter end={30} suffix='%' label='Time Searching' />
            <AnimatedCounter end={7} suffix='x' label='Data Growth Rate' />
            <AnimatedCounter end={60} suffix='%' label='Duplicate Content' />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className='text-center text-secondary mt-10 max-w-2xl mx-auto'>
            These statistics highlight why proactive information management
            isn&apos;t optional—it&apos;s essential for organizational
            sustainability and growth.
          </motion.p>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 lg:py-24 bg-linear-to-r from-accent to-accent-light'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className='text-3xl sm:text-4xl font-bold text-white mb-4'>
              Ready to Transform Your Information Landscape?
            </h2>
            <p className='text-lg text-white/90 mb-8 max-w-2xl mx-auto'>
              Schedule a consultation to discuss how we can help optimize your
              organization&apos;s information assets.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button
                href='/contact'
                variant='primary'
                size='lg'
                icon={ArrowRight}
                className='bg-dark-500 text-accent hover:bg-dark-600/90'>
                Schedule Consultation
              </Button>
              <Button
                href='/insights'
                variant='secondary'
                size='lg'
                className='text-white bg-dark-500 hover:bg-dark-600/90'>
                Read Our Insights
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
