import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { portfolioIdentity } from '../../data/portfolioData';
import { motionTokens, springs } from '../../lib/motion-tokens';

const navLinks = [
  { name: 'Home', href: '#home-v2' },
  { name: 'About', href: '#about-v2' },
  { name: 'Experience', href: '#experience-v2' },
  { name: 'Projects', href: '#projects-v2' },
  { name: 'Skills', href: '#skills-v2' },
  { name: 'Contact', href: '#contact-v2' },
];

export const HeaderV2: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const scrollTo = (selector: string) => {
    setMenuOpen(false);
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-gray-200/70 dark:border-gray-800/70 bg-[#F0F1FA]/85 dark:bg-[#07090E]/85 backdrop-blur-md">
      <div className="container-custom h-14 flex items-center justify-between gap-3">
        {/* Left: Monogram */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo('#home-v2')}
            className="text-base sm:text-lg font-extrabold tracking-tight text-gray-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md px-1"
          >
            {portfolioIdentity.shortName}
            <span className="text-primary-500">.</span>
          </button>
        </div>

        {/* Right: ThemeToggle + LET'S TALK pill + MENU •• pill (Lusion inspired) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => scrollTo('#contact-v2')}
            className="hidden sm:inline-flex group items-center gap-2.5 h-9 px-4 rounded-full bg-[#0D1017] dark:bg-white text-white dark:text-gray-950 hover:bg-primary-500 dark:hover:bg-primary-500 dark:hover:text-white text-xs font-semibold tracking-wider uppercase transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <span className="inline-flex items-center justify-center w-0 overflow-hidden opacity-0 group-hover:w-3.5 group-hover:opacity-100 transition-[width,opacity] duration-200">
              <ArrowRight size={13} aria-hidden="true" />
            </span>
            <span>Let&apos;s Talk</span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-primary-400 dark:bg-primary-500 group-hover:w-0 group-hover:opacity-0 transition-[width,opacity] duration-200"
            />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-primary-400 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <motion.span
              aria-hidden="true"
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={springs.snappy}
              className="inline-flex items-center gap-1"
            >
              <span className="w-1 h-1 rounded-full bg-current" />
              <span className="w-1 h-1 rounded-full bg-current" />
            </motion.span>
          </button>
        </div>
      </div>

      {/* Lusion-Inspired Floating Multi-Card Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <div className="container-custom relative">
            <motion.div
              key="v2-floating-menu"
              initial={{ opacity: 0, y: prefersReduced ? 0 : -12, scale: prefersReduced ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -8, scale: prefersReduced ? 1 : 0.98 }}
              transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
              className="absolute right-4 top-3 w-[calc(100%-2rem)] sm:w-80 space-y-3 z-50"
            >
              {/* Card 1: Section Navigation */}
              <nav
                aria-label="Portfolio sections"
                className="rounded-2xl bg-white dark:bg-[#0D1017] border border-gray-200/90 dark:border-gray-800 p-3 shadow-2xl"
              >
                <ul className="space-y-1">
                  {navLinks.map((link) => {
                    const isHovered = hoveredNav === link.name;
                    return (
                      <li key={link.name}>
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredNav(link.name)}
                          onMouseLeave={() => setHoveredNav(null)}
                          onClick={() => scrollTo(link.href)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold tracking-wide uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                            isHovered
                              ? 'bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400'
                              : 'text-gray-800 dark:text-gray-200'
                          }`}
                        >
                          <span>{link.name}</span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className={`transition-[opacity,transform] duration-150 ${
                              isHovered ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-1'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Card 2: Resume Download */}
              <a
                href={portfolioIdentity.resumeUrl}
                download={portfolioIdentity.resumeFilename}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-2xl bg-[#0D1017] dark:bg-primary-600 text-white p-4 border border-gray-800 dark:border-primary-500 shadow-xl hover:bg-primary-600 dark:hover:bg-primary-500 transition-colors duration-200"
              >
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-300">
                    Latest CV
                  </p>
                  <p className="text-sm font-bold">Download Full-Stack Resume</p>
                </div>
                <Download size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
