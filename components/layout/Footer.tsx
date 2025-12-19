'use client';

import Link from 'next/link';
import { Database, Mail, MapPin, ArrowUpRight } from 'lucide-react';

/**
 * Footer Component
 *
 * Demonstrates information organization through:
 * - Semantic grouping of related links
 * - Clear labeling of sections
 * - Logical information hierarchy
 */

const footerLinks = {
  services: [
    { name: 'Records Management', href: '/solutions#records' },
    { name: 'Digital Preservation', href: '/solutions#preservation' },
    { name: 'Metadata Services', href: '/solutions#metadata' },
    { name: 'Knowledge Systems', href: '/solutions#knowledge' },
  ],
  resources: [
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Insights & Articles', href: '/insights' },
    { name: 'Information Architecture', href: '/information-architecture' },
    { name: 'Methodology', href: '/information-architecture#methodology' },
  ],
  company: [
    { name: 'About InfoSphere', href: '/#about' },
    { name: 'Our Approach', href: '/#approach' },
    { name: 'Contact Us', href: '/contact' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-primary text-white' role='contentinfo'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Main Footer Content */}
        <div className='py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8'>
          {/* Brand Column */}
          <div className='lg:col-span-1'>
            <Link href='/' className='inline-flex items-center gap-3 mb-4'>
              <div className='p-2 bg-white/10 rounded-lg'>
                <Database
                  className='h-6 w-6 text-accent-light'
                  aria-hidden='true'
                />
              </div>
              <div>
                <span className='text-lg font-semibold tracking-tight'>
                  InfoSphere
                </span>
              </div>
            </Link>
            <p className='text-white/70 text-sm leading-relaxed mb-6'>
              Professional information lifecycle management and knowledge
              organization solutions for organizations seeking to optimize their
              information assets.
            </p>
            <div className='space-y-3 text-sm'>
              <a
                href='mailto:contact@infosphere.com'
                className='flex items-center gap-2 text-white/70 hover:text-white transition-colors'>
                <Mail className='h-4 w-4' aria-hidden='true' />
                contact@infosphere.com
              </a>
              <div className='flex items-center gap-2 text-white/70'>
                <MapPin className='h-4 w-4' aria-hidden='true' />
                Global Information Services
              </div>
            </div>
          </div>

          {/* Services Links */}
          <nav aria-label='Services'>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4'>
              Services
            </h3>
            <ul className='space-y-3'>
              {footerLinks.services.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-sm text-white/70 hover:text-white transition-colors'>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Links */}
          <nav aria-label='Resources'>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4'>
              Resources
            </h3>
            <ul className='space-y-3'>
              {footerLinks.resources.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-sm text-white/70 hover:text-white transition-colors'>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Links */}
          <nav aria-label='Company'>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4'>
              Company
            </h3>
            <ul className='space-y-3'>
              {footerLinks.company.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='text-sm text-white/70 hover:text-white transition-colors'>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter CTA */}
            <div className='mt-8 p-4 bg-white/5 rounded-lg'>
              <h4 className='text-sm font-medium mb-2'>Stay Informed</h4>
              <p className='text-xs text-white/60 mb-3'>
                Get insights on information management trends.
              </p>
              <Link
                href='/contact'
                className='inline-flex items-center gap-1 text-sm text-accent-light hover:text-white transition-colors'>
                Subscribe to Updates
                <ArrowUpRight className='h-3 w-3' aria-hidden='true' />
              </Link>
            </div>
          </nav>
        </div>

        {/* Student Assignment Info */}
        <div className='py-4 border-t border-white/10'>
          <div className='text-center'>
            <p className='text-sm font-medium text-accent-light'>
              LIS 403 Practical
            </p>
            <p className='text-sm text-white/80 mt-1'>
              Abdulquadir Abdulroqeeb Ololade | Matric No: 21/52HJ009
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='py-6 border-t border-white/10'>
          <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
            <p className='text-sm text-white/60'>
              © {currentYear} InfoSphere. Advancing Information Stewardship.
            </p>
            <div className='flex items-center gap-6 text-sm text-white/60'>
              <span>ISO 15489 Compliant</span>
              <span className='hidden sm:inline'>•</span>
              <span>GDPR Ready</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
