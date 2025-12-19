'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  ArrowRight,
  User,
  TrendingUp,
  Shield,
  Brain,
  Database,
  FileSearch,
} from 'lucide-react';
import Button from '@/components/ui/Button';

/**
 * Insights Page
 *
 * LIS Concepts Demonstrated:
 * - Information dissemination
 * - Knowledge sharing
 * - Current awareness services
 * - Professional communication
 */

const featuredArticle = {
  slug: 'future-of-records-management',
  title:
    'The Future of Records Management: AI, Automation, and the Human Element',
  excerpt:
    'As artificial intelligence transforms how organizations manage information, records professionals must evolve from gatekeepers to governance architects. This article explores the changing landscape and essential skills for the future.',
  author: 'Dr. Sarah Chen',
  role: 'Chief Information Strategist',
  date: 'December 15, 2024',
  readTime: '12 min read',
  category: 'Thought Leadership',
  tags: ['AI', 'Records Management', 'Digital Transformation'],
};

const articles = [
  {
    slug: 'data-governance-framework',
    title: 'Building a Data Governance Framework: A Practical Guide',
    excerpt:
      "Data governance isn't just about compliance—it's about enabling your organization to trust and leverage its information assets. Learn how to build a governance framework that actually works.",
    author: 'Michael Torres',
    date: 'December 8, 2024',
    readTime: '8 min read',
    category: 'Best Practices',
    icon: Shield,
    tags: ['Data Governance', 'Framework', 'Compliance'],
  },
  {
    slug: 'taxonomy-design-principles',
    title: 'Taxonomy Design: 10 Principles for Scalable Classification',
    excerpt:
      'A well-designed taxonomy can transform information chaos into structured knowledge. These ten principles will help you create classification systems that scale with your organization.',
    author: 'Dr. Lisa Wang',
    date: 'December 1, 2024',
    readTime: '10 min read',
    category: 'Technical Guide',
    icon: FileSearch,
    tags: ['Taxonomy', 'Classification', 'Information Architecture'],
  },
  {
    slug: 'knowledge-management-roi',
    title: 'Measuring Knowledge Management ROI: Beyond the Obvious Metrics',
    excerpt:
      'How do you prove the value of something as intangible as knowledge sharing? This article explores innovative approaches to measuring KM success that go beyond traditional metrics.',
    author: 'James Parker',
    date: 'November 24, 2024',
    readTime: '7 min read',
    category: 'Strategy',
    icon: TrendingUp,
    tags: ['Knowledge Management', 'ROI', 'Metrics'],
  },
  {
    slug: 'digital-preservation-strategies',
    title:
      'Digital Preservation in the Cloud Era: Strategies for Long-Term Access',
    excerpt:
      'Cloud storage has changed the preservation landscape, but not the fundamental challenges. Learn how to adapt traditional preservation strategies for cloud-native environments.',
    author: 'Dr. Sarah Chen',
    date: 'November 17, 2024',
    readTime: '9 min read',
    category: 'Technical Guide',
    icon: Database,
    tags: ['Digital Preservation', 'Cloud', 'Long-term Access'],
  },
  {
    slug: 'ai-metadata-generation',
    title: 'AI-Powered Metadata: Promise, Pitfalls, and Best Practices',
    excerpt:
      "Automated metadata generation promises to solve the cataloging bottleneck, but implementation requires careful consideration. Here's what you need to know before adopting AI metadata tools.",
    author: 'Michael Torres',
    date: 'November 10, 2024',
    readTime: '11 min read',
    category: 'Emerging Technology',
    icon: Brain,
    tags: ['AI', 'Metadata', 'Automation'],
  },
];

const categories = [
  { name: 'All Articles', count: 24 },
  { name: 'Thought Leadership', count: 6 },
  { name: 'Best Practices', count: 8 },
  { name: 'Technical Guide', count: 5 },
  { name: 'Strategy', count: 3 },
  { name: 'Emerging Technology', count: 2 },
];

const topics = [
  'Records Management',
  'Knowledge Management',
  'Data Governance',
  'Digital Preservation',
  'Metadata',
  'Taxonomy',
  'AI & Automation',
  'Compliance',
  'Information Architecture',
];

export default function InsightsPage() {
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
              Knowledge Hub
            </span>
            <h1 className='text-4xl sm:text-5xl font-bold text-white leading-tight mb-6'>
              Insights & Perspectives
            </h1>
            <p className='text-lg text-white/80 leading-relaxed'>
              Expert analysis, practical guidance, and forward-thinking
              perspectives on information management, knowledge organization,
              and digital governance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className='py-12 bg-surface'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className='bg-background rounded-2xl border border-border overflow-hidden'>
            <div className='grid lg:grid-cols-5 gap-0'>
              <div className='lg:col-span-3 p-8 lg:p-12'>
                <div className='flex flex-wrap items-center gap-3 mb-4'>
                  <span className='px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full'>
                    Featured
                  </span>
                  <span className='text-sm text-secondary'>
                    {featuredArticle.category}
                  </span>
                </div>
                <h2 className='text-2xl sm:text-3xl font-bold text-primary mb-4 leading-tight'>
                  {featuredArticle.title}
                </h2>
                <p className='text-secondary leading-relaxed mb-6'>
                  {featuredArticle.excerpt}
                </p>
                <div className='flex flex-wrap items-center gap-4 mb-6'>
                  <div className='flex items-center gap-2 text-sm text-secondary'>
                    <User className='w-4 h-4' />
                    <span>{featuredArticle.author}</span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-secondary'>
                    <Calendar className='w-4 h-4' />
                    <span>{featuredArticle.date}</span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-secondary'>
                    <Clock className='w-4 h-4' />
                    <span>{featuredArticle.readTime}</span>
                  </div>
                </div>
                <div className='flex flex-wrap gap-2 mb-8'>
                  {featuredArticle.tags.map(tag => (
                    <span
                      key={tag}
                      className='px-3 py-1 bg-surface text-sm text-secondary rounded-full border border-border'>
                      {tag}
                    </span>
                  ))}
                </div>
                <Button variant='primary' icon={ArrowRight}>
                  Read Full Article
                </Button>
              </div>
              <div className='lg:col-span-2 bg-linear-to-br from-primary/5 to-accent/5 flex items-center justify-center p-12'>
                <div className='text-center'>
                  <Brain className='w-24 h-24 text-primary/20 mx-auto mb-4' />
                  <div className='text-sm text-muted'>
                    Thought Leadership Series
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Main Content */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-4 gap-12'>
            {/* Articles Grid */}
            <div className='lg:col-span-3'>
              <div className='flex items-center justify-between mb-8'>
                <h2 className='text-2xl font-bold text-primary'>
                  Latest Articles
                </h2>
              </div>

              <div className='space-y-6'>
                {articles.map((article, index) => {
                  const Icon = article.icon;
                  return (
                    <motion.article
                      key={article.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className='group bg-surface rounded-xl border border-border p-6 hover:border-accent/30 transition-all duration-300'>
                      <div className='flex gap-6'>
                        <div className='hidden sm:flex items-start justify-center w-12 h-12 rounded-lg bg-accent/10 shrink-0'>
                          <Icon className='w-6 h-6 text-accent mt-3' />
                        </div>
                        <div className='flex-1'>
                          <div className='flex flex-wrap items-center gap-3 mb-2'>
                            <span className='text-sm text-accent font-medium'>
                              {article.category}
                            </span>
                            <span className='text-sm text-muted'>•</span>
                            <span className='text-sm text-secondary'>
                              {article.date}
                            </span>
                          </div>
                          <h3 className='text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors'>
                            {article.title}
                          </h3>
                          <p className='text-secondary text-sm leading-relaxed mb-4'>
                            {article.excerpt}
                          </p>
                          <div className='flex flex-wrap items-center justify-between gap-4'>
                            <div className='flex items-center gap-4 text-sm text-secondary'>
                              <div className='flex items-center gap-1'>
                                <User className='w-4 h-4' />
                                {article.author}
                              </div>
                              <div className='flex items-center gap-1'>
                                <Clock className='w-4 h-4' />
                                {article.readTime}
                              </div>
                            </div>
                            <button className='inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-primary transition-colors'>
                              Read More
                              <ArrowRight className='w-4 h-4' />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <div className='mt-10 text-center'>
                <Button variant='outline'>Load More Articles</Button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className='lg:col-span-1 space-y-8'>
              {/* Categories */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className='bg-surface rounded-xl border border-border p-6'>
                <h3 className='text-lg font-semibold text-primary mb-4'>
                  Categories
                </h3>
                <ul className='space-y-3'>
                  {categories.map(category => (
                    <li key={category.name}>
                      <button className='flex items-center justify-between w-full text-left text-secondary hover:text-primary transition-colors'>
                        <span>{category.name}</span>
                        <span className='text-sm text-muted'>
                          ({category.count})
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Topics */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className='bg-surface rounded-xl border border-border p-6'>
                <h3 className='text-lg font-semibold text-primary mb-4'>
                  Popular Topics
                </h3>
                <div className='flex flex-wrap gap-2'>
                  {topics.map(topic => (
                    <button
                      key={topic}
                      className='px-3 py-1.5 bg-background text-sm text-secondary rounded-full border border-border hover:border-accent hover:text-accent transition-colors'>
                      {topic}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Newsletter */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className='bg-primary rounded-xl p-6 text-white'>
                <h3 className='text-lg font-semibold mb-2'>Stay Informed</h3>
                <p className='text-sm text-white/70 mb-4'>
                  Get the latest insights delivered to your inbox monthly.
                </p>
                <form className='space-y-3'>
                  <input
                    type='email'
                    placeholder='Your email address'
                    className='w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-accent-light'
                    aria-label='Email address for newsletter'
                  />
                  <button
                    type='submit'
                    className='w-full px-4 py-2.5 bg-accent text-white font-medium rounded-lg hover:bg-accent-light transition-colors'>
                    Subscribe
                  </button>
                </form>
              </motion.div>
            </aside>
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
              Have a Topic You&apos;d Like Us to Cover?
            </h2>
            <p className='text-lg text-secondary mb-8'>
              We are always looking for new perspectives and challenges to
              address. Let us know what information management topics matter
              most to you.
            </p>
            <Button
              href='/contact'
              variant='primary'
              size='lg'
              icon={ArrowRight}>
              Suggest a Topic
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
