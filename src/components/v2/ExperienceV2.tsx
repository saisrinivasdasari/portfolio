import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { v2Certifications, v2Education, v2Experiences } from '../../data/portfolioData';
import { motionTokens } from '../../lib/motion-tokens';

export const ExperienceV2: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience-v2"
      aria-label="Experience and Education"
      className="py-20 md:py-28 border-t border-gray-200/80 dark:border-gray-800/80"
    >
      <div className="container-custom space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-500">
            Career Timeline
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Experience, Education &amp; Certifications
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400" style={{ textWrap: 'pretty' }}>
            Shipping production full-stack applications, HRMS platforms, and responsive client
            websites.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-5">
          {v2Experiences.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: motionTokens.duration.normal,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: motionTokens.easing.smooth,
              }}
              className="group rounded-3xl bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 hover:border-primary-400/70 dark:hover:border-primary-500/60 p-6 sm:p-8 shadow-sm transition-colors duration-200"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-800/80">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Briefcase size={18} className="text-primary-500 shrink-0" aria-hidden="true" />
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/60">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-primary-600 dark:text-primary-400">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs font-mono text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar size={13} aria-hidden="true" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600 dark:text-gray-400">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0"
                    />
                    <span style={{ textWrap: 'pretty' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
            className="rounded-3xl bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200/70 dark:border-primary-800/60 flex items-center justify-center text-primary-500">
                <GraduationCap size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Education</h3>
                <p className="text-xs font-mono text-gray-500 dark:text-gray-400 tabular-nums">
                  {v2Education.period}
                </p>
              </div>
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">
              {v2Education.degree}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{v2Education.school}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: motionTokens.duration.normal,
              delay: prefersReduced ? 0 : 0.08,
              ease: motionTokens.easing.smooth,
            }}
            className="rounded-3xl bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200/70 dark:border-primary-800/60 flex items-center justify-center text-primary-500">
                <Award size={20} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Certifications</h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {v2Certifications.map((cert) => (
                <li key={cert} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" aria-hidden="true" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
