import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { portfolioIdentity } from '../../data/portfolioData';
import { motionTokens, springs } from '../../lib/motion-tokens';

export const ContactV2: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(portfolioIdentity.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          _replyto: formData.email,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message. Please try again later.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      window.setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: <Mail size={18} aria-hidden="true" />,
      label: 'Email',
      value: portfolioIdentity.email,
      href: `mailto:${portfolioIdentity.email}`,
    },
    {
      icon: <Phone size={18} aria-hidden="true" />,
      label: 'Phone',
      value: portfolioIdentity.phone,
      href: portfolioIdentity.phoneHref,
    },
    {
      icon: <MapPin size={18} aria-hidden="true" />,
      label: 'Location',
      value: portfolioIdentity.location,
      href: 'https://maps.google.com/?q=Hyderabad,India',
    },
  ];

  return (
    <section
      id="contact-v2"
      aria-label="Contact"
      className="py-20 md:py-28 border-t border-gray-200/80 dark:border-gray-800/80"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-500">
                Get In Touch
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Build Something Reliable Together
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400" style={{ textWrap: 'pretty' }}>
                Open to Full-Stack Developer roles, Next.js product engineering, and freelance
                client builds.
              </p>
            </div>

            <div className="space-y-3">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Location' ? '_blank' : undefined}
                  rel={item.label === 'Location' ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 hover:border-primary-400 dark:hover:border-primary-500/60 transition-colors duration-150"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-500 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase text-gray-400">{item.label}</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate group-hover:text-primary-500 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={portfolioIdentity.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 hover:border-primary-400 text-xs font-semibold uppercase tracking-wider text-gray-800 dark:text-gray-200 transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={portfolioIdentity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 hover:border-primary-400 text-xs font-semibold uppercase tracking-wider text-gray-800 dark:text-gray-200 transition-colors"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right 7 Columns: Accessible Formspree Form */}
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: motionTokens.duration.normal,
              delay: prefersReduced ? 0 : 0.1,
              ease: motionTokens.easing.smooth,
            }}
            className="lg:col-span-7 rounded-3xl bg-white/95 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 p-6 sm:p-8 shadow-sm"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 size={28} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Message Sent!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
                  Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="v2-name"
                      className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="v2-name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Sai Srinivas"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="v2-email"
                      className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="v2-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="v2-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5"
                  >
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="v2-subject"
                    name="subject"
                    type="text"
                    required
                    aria-required="true"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Full-Stack Opportunity / Project Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="v2-message"
                    className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="v2-message"
                    name="message"
                    rows={4}
                    required
                    aria-required="true"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your role, project, or timeline..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={prefersReduced ? undefined : { scale: motionTokens.scale.press }}
                  transition={springs.snappy}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1017]"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
