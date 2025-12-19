'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  Building2,
  Users,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

/**
 * Contact Page
 *
 * LIS Concepts Demonstrated:
 * - Accessible form design
 * - Clear information presentation
 * - User-centered interface design
 * - Structured data collection
 */

const inquiryTypes = [
  { value: 'consultation', label: 'Strategy Consultation' },
  { value: 'records', label: 'Records Management' },
  { value: 'preservation', label: 'Digital Preservation' },
  { value: 'architecture', label: 'Information Architecture' },
  { value: 'knowledge', label: 'Knowledge Management' },
  { value: 'other', label: 'Other Inquiry' },
];

const organizationSizes = [
  { value: 'small', label: '1-50 employees' },
  { value: 'medium', label: '51-500 employees' },
  { value: 'large', label: '501-5,000 employees' },
  { value: 'enterprise', label: '5,000+ employees' },
];

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@infosphere.com',
    description: 'For general inquiries',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    description: 'Monday-Friday, 9am-5pm EST',
  },
  {
    icon: MapPin,
    label: 'Headquarters',
    value: 'Global Information District',
    description: 'By appointment only',
  },
];

const reasons = [
  {
    icon: Building2,
    title: 'Enterprise Expertise',
    description: 'Proven track record with Fortune 500 organizations',
  },
  {
    icon: Users,
    title: 'Collaborative Approach',
    description: 'We work alongside your team, not in isolation',
  },
  {
    icon: FileText,
    title: 'Standards-Based',
    description: 'All solutions built on international best practices',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    organization: '',
    organizationSize: '',
    inquiryType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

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
              Start a Conversation
            </span>
            <h1 className='text-4xl sm:text-5xl font-bold text-white leading-tight mb-6'>
              Get in Touch
            </h1>
            <p className='text-lg text-white/80 leading-relaxed'>
              Whether you are facing a specific information challenge or
              exploring possibilities, we are here to help. Let us discuss how
              we can support your organization&apos;s information goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className='py-16 lg:py-24 bg-background'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-3 gap-12'>
            {/* Form */}
            <div className='lg:col-span-2'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className='bg-surface rounded-2xl border border-border p-8 lg:p-10'>
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className='text-center py-12'>
                    <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-6'>
                      <CheckCircle2 className='w-8 h-8 text-success' />
                    </div>
                    <h2 className='text-2xl font-bold text-primary mb-4'>
                      Thank You for Your Inquiry
                    </h2>
                    <p className='text-secondary max-w-md mx-auto mb-6'>
                      We have received your message and will respond within 1-2
                      business days. A confirmation has been sent to your email.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          organization: '',
                          organizationSize: '',
                          inquiryType: '',
                          message: '',
                        });
                      }}
                      className='text-accent font-medium hover:underline'>
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className='text-2xl font-bold text-primary mb-2'>
                      Inquiry Form
                    </h2>
                    <p className='text-secondary mb-8'>
                      Please provide details about your organization and how we
                      can assist.
                    </p>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                      {/* Name Fields */}
                      <div className='grid sm:grid-cols-2 gap-6'>
                        <div>
                          <label
                            htmlFor='firstName'
                            className='block text-sm font-medium text-foreground mb-2'>
                            First Name <span className='text-red-500'>*</span>
                          </label>
                          <input
                            type='text'
                            id='firstName'
                            name='firstName'
                            required
                            value={formData.firstName}
                            onChange={handleChange}
                            className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'
                            placeholder='Enter your first name'
                          />
                        </div>
                        <div>
                          <label
                            htmlFor='lastName'
                            className='block text-sm font-medium text-foreground mb-2'>
                            Last Name <span className='text-red-500'>*</span>
                          </label>
                          <input
                            type='text'
                            id='lastName'
                            name='lastName'
                            required
                            value={formData.lastName}
                            onChange={handleChange}
                            className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'
                            placeholder='Enter your last name'
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor='email'
                          className='block text-sm font-medium text-foreground mb-2'>
                          Work Email <span className='text-red-500'>*</span>
                        </label>
                        <input
                          type='email'
                          id='email'
                          name='email'
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'
                          placeholder='your.email@organization.com'
                        />
                      </div>

                      {/* Organization */}
                      <div className='grid sm:grid-cols-2 gap-6'>
                        <div>
                          <label
                            htmlFor='organization'
                            className='block text-sm font-medium text-foreground mb-2'>
                            Organization <span className='text-red-500'>*</span>
                          </label>
                          <input
                            type='text'
                            id='organization'
                            name='organization'
                            required
                            value={formData.organization}
                            onChange={handleChange}
                            className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'
                            placeholder='Organization name'
                          />
                        </div>
                        <div>
                          <label
                            htmlFor='organizationSize'
                            className='block text-sm font-medium text-foreground mb-2'>
                            Organization Size
                          </label>
                          <select
                            id='organizationSize'
                            name='organizationSize'
                            value={formData.organizationSize}
                            onChange={handleChange}
                            className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'>
                            <option value=''>Select size</option>
                            {organizationSizes.map(size => (
                              <option key={size.value} value={size.value}>
                                {size.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Inquiry Type */}
                      <div>
                        <label
                          htmlFor='inquiryType'
                          className='block text-sm font-medium text-foreground mb-2'>
                          Inquiry Type <span className='text-red-500'>*</span>
                        </label>
                        <select
                          id='inquiryType'
                          name='inquiryType'
                          required
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'>
                          <option value=''>Select inquiry type</option>
                          {inquiryTypes.map(type => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor='message'
                          className='block text-sm font-medium text-foreground mb-2'>
                          How Can We Help?{' '}
                          <span className='text-red-500'>*</span>
                        </label>
                        <textarea
                          id='message'
                          name='message'
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className='w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none'
                          placeholder='Please describe your information management challenge or goals...'
                        />
                      </div>

                      {/* Submit Button */}
                      <div className='pt-4'>
                        <button
                          type='submit'
                          disabled={isSubmitting}
                          className='inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                                className='w-5 h-5 border-2 border-white/30 border-t-white rounded-full'
                              />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Inquiry
                              <Send className='w-4 h-4' />
                            </>
                          )}
                        </button>
                      </div>

                      {/* Privacy Note */}
                      <p className='text-xs text-muted'>
                        By submitting this form, you agree to our privacy
                        policy. We will use your information only to respond to
                        your inquiry and will not share it with third parties.
                      </p>
                    </form>
                  </>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className='space-y-8'>
              {/* Contact Methods */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className='bg-surface rounded-2xl border border-border p-6'>
                <h3 className='text-lg font-semibold text-primary mb-6'>
                  Contact Information
                </h3>
                <div className='space-y-6'>
                  {contactMethods.map((method, index) => {
                    const Icon = method.icon;
                    return (
                      <div key={index} className='flex items-start gap-4'>
                        <div className='p-2 bg-accent/10 rounded-lg shrink-0'>
                          <Icon className='w-5 h-5 text-accent' />
                        </div>
                        <div>
                          <div className='text-sm text-muted mb-1'>
                            {method.label}
                          </div>
                          <div className='font-medium text-foreground'>
                            {method.value}
                          </div>
                          <div className='text-sm text-secondary'>
                            {method.description}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className='bg-accent/5 rounded-2xl border border-accent/20 p-6'>
                <div className='flex items-center gap-3 mb-3'>
                  <Clock className='w-5 h-5 text-accent' />
                  <h3 className='text-lg font-semibold text-primary'>
                    Response Time
                  </h3>
                </div>
                <p className='text-secondary'>
                  We typically respond to inquiries within{' '}
                  <strong>1-2 business days</strong>. For urgent matters, please
                  indicate so in your message.
                </p>
              </motion.div>

              {/* Why Work With Us */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className='bg-primary rounded-2xl p-6 text-white'>
                <h3 className='text-lg font-semibold mb-6'>Why Work With Us</h3>
                <div className='space-y-4'>
                  {reasons.map((reason, index) => {
                    const Icon = reason.icon;
                    return (
                      <div key={index} className='flex items-start gap-3'>
                        <Icon className='w-5 h-5 text-accent-light shrink-0 mt-0.5' />
                        <div>
                          <div className='font-medium'>{reason.title}</div>
                          <div className='text-sm text-white/70'>
                            {reason.description}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className='py-16 lg:py-24 bg-surface'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <SectionHeader
            label='Common Questions'
            title='Frequently Asked Questions'
            description='Before reaching out, you might find answers to common questions about our services and approach.'
            alignment='center'
          />
          <div className='mt-10 grid sm:grid-cols-2 gap-6 text-left'>
            {[
              {
                q: 'What industries do you serve?',
                a: 'We work across sectors including financial services, healthcare, government, education, and professional services.',
              },
              {
                q: 'How long does a typical project take?',
                a: 'Project duration varies based on scope. Initial assessments take 4-6 weeks; full implementations range from 6-24 months.',
              },
              {
                q: 'Do you offer remote services?',
                a: 'Yes, we deliver most services remotely with on-site support available when needed.',
              },
              {
                q: "What's included in a consultation?",
                a: 'Initial consultations include a needs assessment, preliminary recommendations, and a proposed approach tailored to your situation.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='bg-background rounded-xl border border-border p-6'>
                <h4 className='font-semibold text-primary mb-2'>{faq.q}</h4>
                <p className='text-sm text-secondary'>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
