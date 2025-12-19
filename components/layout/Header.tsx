'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Menu,
  X,
  Layers,
  FileSearch,
  BookOpen,
  Lightbulb,
  Mail,
} from 'lucide-react';

/**
 * Header Component
 *
 * Primary navigation component demonstrating:
 * - Clear information hierarchy
 * - Consistent labeling conventions
 * - Accessible keyboard navigation
 * - Responsive design patterns
 */

const navigation = [
  { name: 'Overview', href: '/', icon: Database },
  { name: 'Solutions', href: '/solutions', icon: Layers },
  {
    name: 'Information Architecture',
    href: '/information-architecture',
    icon: FileSearch,
  },
  { name: 'Case Studies', href: '/case-studies', icon: BookOpen },
  { name: 'Insights', href: '/insights', icon: Lightbulb },
  { name: 'Get in Touch', href: '/contact', icon: Mail },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Student Info Sub-header */}
      <div className='bg-primary text-white py-2'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 text-center'>
            <span className='text-xs sm:text-sm font-medium'>
              LIS 403 Practical
            </span>
            <span className='hidden sm:inline text-white/50'>|</span>
            <span className='text-xs sm:text-sm'>
              Abdulquadir Abdulroqeeb Ololade
            </span>
            <span className='hidden sm:inline text-white/50'>|</span>
            <span className='text-xs sm:text-sm font-medium text-accent-light'>
              Matric No: 21/52HJ009
            </span>
          </div>
        </div>
      </div>

      <header className='sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border'>
        <nav
          className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
          aria-label='Primary navigation'>
          <div className='flex items-center justify-between h-16 lg:h-20'>
            {/* Logo */}
            <Link
              href='/'
              className='flex items-center gap-3 group'
              aria-label='InfoSphere Home'>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className='p-2 bg-primary rounded-lg'>
                <Database className='h-6 w-6 text-white' aria-hidden='true' />
              </motion.div>
              <div className='flex flex-col'>
                <span className='text-lg font-semibold text-primary tracking-tight'>
                  InfoSphere
                </span>
                <span className='text-xs text-muted hidden sm:block'>
                  Knowledge & Records Management
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className='hidden lg:flex items-center gap-1'>
              {navigation.map(item => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                    relative px-4 py-2 text-sm font-medium rounded-lg transition-colors
                    ${
                      isActive
                        ? 'text-primary'
                        : 'text-secondary hover:text-primary hover:bg-surface-hover'
                    }
                  `}
                    aria-current={isActive ? 'page' : undefined}>
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId='activeNav'
                        className='absolute inset-0 bg-accent/10 rounded-lg -z-10'
                        transition={{
                          type: 'spring',
                          bounce: 0.2,
                          duration: 0.6,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button - Desktop */}
            <div className='hidden lg:block'>
              <Link
                href='/contact'
                className='inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors'>
                Start a Project
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type='button'
              className='lg:hidden p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors'
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls='mobile-menu'
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
              {mobileMenuOpen ? (
                <X className='h-6 w-6' aria-hidden='true' />
              ) : (
                <Menu className='h-6 w-6' aria-hidden='true' />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id='mobile-menu'
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className='lg:hidden overflow-hidden'>
                <div className='py-4 space-y-1 border-t border-border'>
                  {navigation.map(item => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`
                        flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                        ${
                          isActive
                            ? 'bg-accent/10 text-primary'
                            : 'text-secondary hover:text-primary hover:bg-surface-hover'
                        }
                      `}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}>
                        <Icon className='h-5 w-5' aria-hidden='true' />
                        <span className='font-medium'>{item.name}</span>
                      </Link>
                    );
                  })}
                  <div className='pt-4 px-4'>
                    <Link
                      href='/contact'
                      className='block w-full text-center px-5 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-colors'
                      onClick={() => setMobileMenuOpen(false)}>
                      Start a Project
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  );
}
