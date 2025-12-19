'use client';

import { motion } from 'framer-motion';
import {
  GitBranch,
  Tags,
  FileText,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

/**
 * Information Architecture Page
 *
 * LIS Concepts Demonstrated:
 * - Classification theory (enumerative, faceted, hierarchical)
 * - Controlled vocabularies and thesauri
 * - Metadata standards (Dublin Core, MODS, etc.)
 * - Taxonomy design principles
 * - Semantic organization and ontologies
 */

const architectureComponents = [
  {
    icon: GitBranch,
    title: 'Classification Systems',
    description:
      'Systematic arrangement of information into categories based on shared characteristics, enabling logical organization and retrieval.',
    types: [
      {
        name: 'Hierarchical Classification',
        description:
          'Tree-structured organization from broad to specific categories. Ideal for content with clear parent-child relationships.',
        example: 'Business Records → Financial → Accounts Payable → Invoices',
      },
      {
        name: 'Faceted Classification',
        description:
          'Multi-dimensional organization allowing items to be classified by multiple independent attributes simultaneously.',
        example: 'Document Type + Department + Date Range + Security Level',
      },
      {
        name: 'Functional Classification',
        description:
          'Organization based on business functions and activities rather than organizational structure.',
        example: 'Governance → Policy Development → Consultation → Feedback',
      },
    ],
  },
  {
    icon: Tags,
    title: 'Controlled Vocabularies',
    description:
      'Standardized terminology that ensures consistency in how information is described, indexed, and retrieved across the organization.',
    types: [
      {
        name: 'Authority Files',
        description:
          'Canonical lists of approved terms for specific entities like names, places, or organizations.',
        example:
          'Official department names, approved acronyms, standard titles',
      },
      {
        name: 'Taxonomies',
        description:
          'Hierarchical arrangements of terms showing broader and narrower relationships.',
        example: 'Technology → Software → Applications → Business Intelligence',
      },
      {
        name: 'Thesauri',
        description:
          'Structured vocabularies with semantic relationships: broader terms, narrower terms, related terms, and synonyms.',
        example:
          'USE, USE FOR, BT (broader term), NT (narrower term), RT (related term)',
      },
    ],
  },
  {
    icon: FileText,
    title: 'Metadata Standards',
    description:
      'Structured frameworks for describing information resources, enabling discovery, management, and interoperability.',
    types: [
      {
        name: 'Dublin Core',
        description:
          '15 core elements for describing digital resources. Widely adopted, highly interoperable.',
        example:
          'Title, Creator, Subject, Description, Publisher, Date, Type, Format',
      },
      {
        name: 'Schema.org',
        description:
          'Structured data vocabulary for web content, improving search engine understanding.',
        example: 'Organization, Person, Event, Product, Article schemas',
      },
      {
        name: 'Custom Application Profiles',
        description:
          'Tailored metadata schemas combining elements from multiple standards for specific use cases.',
        example:
          'Organization-specific extensions to Dublin Core with local elements',
      },
    ],
  },
];

const methodologySteps = [
  {
    number: '01',
    title: 'Discovery & Analysis',
    description:
      'Understand existing information landscape, user needs, and organizational context through stakeholder interviews, content audits, and usage analysis.',
    outputs: [
      'Content inventory',
      'User research findings',
      'Gap analysis report',
    ],
  },
  {
    number: '02',
    title: 'Design & Modeling',
    description:
      'Develop classification schemes, metadata schemas, and vocabulary structures based on analysis findings and industry best practices.',
    outputs: [
      'Taxonomy structure',
      'Metadata schema',
      'Controlled vocabulary draft',
    ],
  },
  {
    number: '03',
    title: 'Validation & Refinement',
    description:
      'Test information architecture with real content and actual users, iterating based on feedback and performance metrics.',
    outputs: [
      'User testing results',
      'Refined IA documentation',
      'Implementation guide',
    ],
  },
  {
    number: '04',
    title: 'Implementation & Governance',
    description:
      'Deploy information architecture across systems, establish maintenance procedures, and train content stewards.',
    outputs: [
      'Configured systems',
      'Governance procedures',
      'Training materials',
    ],
  },
];

const principles = [
  {
    title: 'User-Centered Design',
    description:
      'Information organization reflects how users think about and search for content, not just how the organization is structured.',
  },
  {
    title: 'Scalability',
    description:
      'Architectures are designed to accommodate growth without requiring fundamental restructuring.',
  },
  {
    title: 'Interoperability',
    description:
      'Standards-based approaches ensure information can be shared across systems and organizations.',
  },
  {
    title: 'Maintainability',
    description:
      'Clear governance and documentation enable ongoing management without specialized expertise.',
  },
  {
    title: 'Findability',
    description:
      'Multiple access paths ensure users can locate information regardless of their starting point or terminology.',
  },
  {
    title: 'Consistency',
    description:
      'Uniform application of classification and metadata ensures predictable user experience.',
  },
];

export default function InformationArchitecturePage() {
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
              Structural Foundations
            </span>
            <h1 className='text-4xl sm:text-5xl font-bold text-white leading-tight mb-6'>
              Information Architecture
            </h1>
            <p className='text-lg text-white/80 leading-relaxed'>
              The structural design of shared information environments. We
              create the frameworks that organize, label, and enable navigation
              through your organizational knowledge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <SectionHeader
                label='The Foundation'
                title='Why Information Architecture Matters'
                description='Poor information architecture costs organizations millions in lost productivity, duplicated effort, and missed opportunities. Well-designed IA transforms information chaos into strategic advantage.'
              />
              <div className='mt-8 space-y-4'>
                {[
                  'Users find information 50% faster with proper IA',
                  'Reduces content duplication by up to 40%',
                  'Improves compliance through consistent classification',
                  'Enables automation through structured metadata',
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className='flex items-center gap-3'>
                    <CheckCircle2 className='w-5 h-5 text-success shrink-0' />
                    <span className='text-foreground'>{stat}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className='bg-background rounded-2xl p-8 border border-border'>
              <h3 className='text-xl font-semibold text-primary mb-6'>
                Components of Information Architecture
              </h3>
              <div className='space-y-4'>
                {[
                  {
                    label: 'Organization Systems',
                    desc: 'How we categorize information',
                  },
                  {
                    label: 'Labeling Systems',
                    desc: 'How we represent information',
                  },
                  {
                    label: 'Navigation Systems',
                    desc: 'How we browse information',
                  },
                  {
                    label: 'Search Systems',
                    desc: 'How we discover information',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className='flex items-start gap-4 p-4 bg-surface rounded-lg'>
                    <div className='w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0'>
                      <span className='text-sm font-bold text-accent'>
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <div className='font-medium text-primary'>
                        {item.label}
                      </div>
                      <div className='text-sm text-secondary'>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architecture Components */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Core Elements'
            title='Building Blocks of Effective IA'
            description='Understanding the fundamental components that create coherent, usable information environments.'
            alignment='center'
          />

          <div className='mt-16 space-y-16'>
            {architectureComponents.map((component, componentIndex) => {
              const Icon = component.icon;
              return (
                <motion.article
                  key={componentIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className='bg-surface rounded-2xl border border-border overflow-hidden'>
                  <div className='p-8 lg:p-10'>
                    <div className='flex items-start gap-4 mb-6'>
                      <div className='p-3 bg-accent/10 rounded-xl'>
                        <Icon className='w-6 h-6 text-accent' />
                      </div>
                      <div>
                        <h3 className='text-2xl font-bold text-primary mb-2'>
                          {component.title}
                        </h3>
                        <p className='text-secondary'>
                          {component.description}
                        </p>
                      </div>
                    </div>

                    <div className='grid md:grid-cols-3 gap-6 mt-8'>
                      {component.types.map((type, typeIndex) => (
                        <motion.div
                          key={typeIndex}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: typeIndex * 0.1 }}
                          className='bg-background rounded-xl p-6 border border-border'>
                          <h4 className='font-semibold text-primary mb-2'>
                            {type.name}
                          </h4>
                          <p className='text-sm text-secondary mb-4'>
                            {type.description}
                          </p>
                          <div className='bg-surface-hover rounded-lg p-3'>
                            <div className='text-xs font-medium text-muted uppercase mb-1'>
                              Example
                            </div>
                            <div className='text-sm text-foreground font-mono'>
                              {type.example}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className='py-16 lg:py-24 bg-surface' id='methodology'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Our Process'
            title='IA Development Methodology'
            description='A systematic approach to creating information architectures that meet organizational needs and user expectations.'
            alignment='center'
          />

          <div className='mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {methodologySteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className='relative'>
                <div className='bg-background rounded-xl p-6 border border-border h-full'>
                  <div className='text-4xl font-bold text-accent/20 mb-4'>
                    {step.number}
                  </div>
                  <h3 className='text-lg font-semibold text-primary mb-2'>
                    {step.title}
                  </h3>
                  <p className='text-sm text-secondary mb-4'>
                    {step.description}
                  </p>
                  <div className='space-y-2'>
                    <div className='text-xs font-medium text-muted uppercase'>
                      Deliverables
                    </div>
                    {step.outputs.map((output, i) => (
                      <div
                        key={i}
                        className='flex items-center gap-2 text-sm text-foreground'>
                        <ChevronRight className='w-3 h-3 text-accent' />
                        {output}
                      </div>
                    ))}
                  </div>
                </div>
                {index < methodologySteps.length - 1 && (
                  <div className='hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2'>
                    <ArrowRight className='w-6 h-6 text-border' />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className='py-16 lg:py-24 bg-primary'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <SectionHeader
            label='Guiding Principles'
            title='Our IA Design Philosophy'
            description='The foundational principles that guide every information architecture we create.'
            alignment='center'
            dark
          />

          <div className='mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10'>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  {principle.title}
                </h3>
                <p className='text-sm text-white/70'>{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className='text-3xl sm:text-4xl font-bold text-primary mb-4'>
              Ready to Structure Your Information?
            </h2>
            <p className='text-lg text-secondary mb-8'>
              Whether you are starting from scratch or reorganizing existing
              content, we can help you build an information architecture that
              works.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button
                href='/contact'
                variant='primary'
                size='lg'
                icon={ArrowRight}>
                Start an IA Project
              </Button>
              <Button href='/case-studies' variant='outline' size='lg'>
                See Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
