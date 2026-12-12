import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Code2, Database, Server, ShieldCheck } from 'lucide-react';
import { v2SkillCategories, V2SkillCategory } from '../../data/portfolioData';
import { motionTokens } from '../../lib/motion-tokens';

const iconMap: Record<string, React.ReactNode> = {
  frontend: <Code2 size={20} aria-hidden="true" />,
  backend: <Server size={20} aria-hidden="true" />,
  databases: <Database size={20} aria-hidden="true" />,
  'auth-devops': <ShieldCheck size={20} aria-hidden="true" />,
};

const SkillCategoryV2Card: React.FC<{ cat: V2SkillCategory; idx: number }> = ({ cat, idx }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.md }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: motionTokens.duration.normal,
        delay: prefersReduced ? 0 : idx * 0.08,
        ease: motionTokens.easing.smooth,
      }}
      className="rounded-3xl bg-white/90 dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 p-6 sm:p-8 flex flex-col justify-between space-y-6"
    >
      <div>
        <div className="flex items-center gap-3.5 mb-6">
          <div
            className={`w-10 h-10 rounded-xl ${cat.accentClass} text-white flex items-center justify-center shadow-sm`}
          >
            {iconMap[cat.id]}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            {cat.title}
          </h3>
        </div>

        {/* Proficiency bars animated via scaleX (transform-only per motion-foundations) */}
        <div className="space-y-4">
          {cat.skills.map((skill, sIdx) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800/90 overflow-hidden">
                <motion.div
                  initial={{ scaleX: prefersReduced ? skill.level / 100 : 0 }}
                  animate={
                    isInView || prefersReduced ? { scaleX: skill.level / 100 } : { scaleX: 0 }
                  }
                  transition={{
                    duration: prefersReduced ? motionTokens.duration.fast : motionTokens.duration.slow,
                    delay: prefersReduced ? 0 : 0.1 + sIdx * 0.06,
                    ease: motionTokens.easing.smooth,
                  }}
                  style={{ transformOrigin: 'left' }}
                  className={`h-full w-full rounded-full ${cat.accentClass}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-gray-800/80">
        {cat.badges.map((badge) => (
          <span
            key={badge}
            className="px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 text-xs"
          >
            {badge}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export const SkillsV2: React.FC = () => {
  return (
    <section
      id="skills-v2"
      aria-label="Technical Skills"
      className="py-20 md:py-28 border-t border-gray-200/80 dark:border-gray-800/80"
    >
      <div className="container-custom space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-500">
            Capabilities
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Full-Stack Technical Architecture
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400" style={{ textWrap: 'pretty' }}>
            Modern frontend frameworks, server-side APIs, relational &amp; document databases, and
            production deployment tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {v2SkillCategories.map((cat, idx) => (
            <SkillCategoryV2Card key={cat.id} cat={cat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
