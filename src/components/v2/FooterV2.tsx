import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Plus } from 'lucide-react';
import { portfolioIdentity } from '../../data/portfolioData';
import { motionTokens, springs } from '../../lib/motion-tokens';

export const FooterV2: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="pb-8 pt-4">
      <div className="container-custom">
        <div className="rounded-3xl bg-[#0D1017] text-white border border-gray-800/80 p-6 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <p className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {portfolioIdentity.name}
                <span className="text-primary-400">.</span>
              </p>
              <p className="text-sm text-gray-400" style={{ textWrap: 'pretty' }}>
                Full-Stack Developer building scalable React &amp; Next.js applications, booking
                platforms, and reliable digital products.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={portfolioIdentity.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href={portfolioIdentity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 hover:text-primary-400 hover:border-primary-400/50 transition-colors"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${portfolioIdentity.email}`}
                aria-label="Email"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-gray-300 hover:text-primary-400 hover:border-primary-400/50 transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
              </a>

              {/* Lusion-inspired circular back-to-top button */}
              <motion.button
                type="button"
                onClick={scrollToTop}
                whileHover={prefersReduced ? undefined : { scale: motionTokens.scale.pop }}
                whileTap={prefersReduced ? undefined : { scale: motionTokens.scale.press }}
                transition={springs.snappy}
                aria-label="Back to top"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-gray-950 hover:bg-primary-500 hover:text-white transition-colors ml-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </motion.button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
            <div className="flex items-center gap-3">
              <Plus size={12} aria-hidden="true" className="text-gray-600" />
              <span>&copy; {currentYear} {portfolioIdentity.name}. All rights reserved.</span>
            </div>

            <span className="font-mono uppercase tracking-wider text-gray-500">
              {portfolioIdentity.location}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
