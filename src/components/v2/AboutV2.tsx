import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, Code2, Download, MapPin, User } from 'lucide-react';
import { engineeringDisciplines, portfolioIdentity } from '../../data/portfolioData';
import { motionTokens } from '../../lib/motion-tokens';

export const AboutV2: React.FC = () => {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 85%', 'end 55%'],
  });

  // Minh Pham-inspired scroll-linked text fill opacity
  const textOpacity = useTransform(scrollYProgress, [0, 1], [prefersReduced ? 1 : 0.25, 1]);

  return (
    <section
      id="about-v2"
      aria-label="About and Engineering Approach"
      className="relative py-20 md:py-28 border-t border-gray-200/80 dark:border-gray-800/80"
    >
      <div className="container-custom space-y-20">
        {/* Part 1: Scroll-Linked Manifesto + Interactive Sweep Rows */}
        <div ref={manifestoRef} className="relative max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-500">
              Engineering Approach
            </p>
            <motion.p
              style={{ opacity: textOpacity }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-snug text-gray-900 dark:text-white"
            >
              I build <span className="text-primary-500">end-to-end web products</span> that pair
              crisp, responsive interfaces with reliable server-side architecture.
            </motion.p>
          </div>

          <div className="border-t border-gray-300/70 dark:border-gray-800">
            {engineeringDisciplines.map((item) => {
              const isActive = hoveredRow === item.label;
              return (
                <div
                  key={item.label}
                  onMouseEnter={() => setHoveredRow(item.label)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={`relative overflow-hidden border-b border-gray-300/70 dark:border-gray-800 py-5 px-4 transition-colors duration-200 ${
                    isActive ? 'bg-primary-500 text-white' : ''
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {item.label}
                    </h3>
                    <p
                      className={`text-sm max-w-md transition-opacity duration-200 ${
                        isActive
                          ? 'text-white/95 opacity-100'
                          : 'text-gray-600 dark:text-gray-400 opacity-85'
                      }`}
                      style={{ textWrap: 'pretty' }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Personal Bio, Portrait & Resume Download */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Concentric Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl p-2 bg-white dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 shadow-lg max-w-md mx-auto">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img
                  src="/assets/Aboutpageimg.png"
                  alt="Dasari Sai Srinivas"
                  className="w-full h-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                />
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/90 border border-gray-200/70 dark:border-gray-800 px-3.5 py-2.5">
                  <p className="text-lg font-bold text-gray-900 dark:text-white tabular-nums">
                    15+ Sites
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Deployed to Production
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/90 border border-gray-200/70 dark:border-gray-800 px-3.5 py-2.5">
                  <p className="text-lg font-bold text-primary-500 tabular-nums">3 Apps</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Full-Stack Platforms
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Columns: Editorial Bio & Details */}
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: motionTokens.duration.normal,
              delay: prefersReduced ? 0 : 0.1,
              ease: motionTokens.easing.smooth,
            }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-500">
                About Me
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Full-Stack Developer Building End-to-End Web Applications
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
              <p style={{ textWrap: 'pretty' }}>
                I&apos;m a Full-Stack Developer at{' '}
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  Ananya Hi Solutions
                </span>{' '}
                in Hyderabad with hands-on experience building 15+ responsive business websites and
                3 production full-stack applications using React.js, Next.js, TypeScript, and
                Tailwind CSS.
              </p>
              <p style={{ textWrap: 'pretty' }}>
                I specialize in designing REST &amp; GraphQL APIs, relational and NoSQL schemas
                (MongoDB, Drizzle ORM, Turso/LibSQL), JWT &amp; Firebase Phone OTP authentication,
                and Razorpay payment workflows with server-side verification.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-[#0D1017] border border-gray-200/80 dark:border-gray-800">
                <User size={18} className="text-primary-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono uppercase text-gray-400">Name</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioIdentity.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-[#0D1017] border border-gray-200/80 dark:border-gray-800">
                <MapPin size={18} className="text-primary-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono uppercase text-gray-400">Location</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {portfolioIdentity.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-[#0D1017] border border-gray-200/80 dark:border-gray-800">
                <Calendar
                  size={18}
                  className="text-primary-500 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-mono uppercase text-gray-400">Experience</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Full-Time + Internships
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-[#0D1017] border border-gray-200/80 dark:border-gray-800">
                <Code2 size={18} className="text-primary-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono uppercase text-gray-400">Specialization</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    React, Next.js, TypeScript
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={portfolioIdentity.resumeUrl}
                download={portfolioIdentity.resumeFilename}
                className="group inline-flex items-center gap-3 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0D1017] dark:bg-white text-white dark:text-gray-950 hover:bg-primary-500 dark:hover:bg-primary-500 dark:hover:text-white font-semibold text-xs sm:text-sm tracking-wider uppercase transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
