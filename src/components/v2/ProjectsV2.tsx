import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink, Lock, Plus } from 'lucide-react';
import { v2Projects, V2Project } from '../../data/portfolioData';
import { motionTokens, springs } from '../../lib/motion-tokens';

const filterCategories = ['All', 'Full-Stack', 'Next.js', 'Frontend'] as const;

const ProjectV2Card: React.FC<{ project: V2Project }> = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout={false}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={springs.snappy}
      className="group rounded-2xl bg-[#131823] border border-white/10 hover:border-primary-400/50 p-4 flex flex-col h-full transition-colors duration-200"
    >
      {/* Concentric image container */}
      <div className="relative overflow-hidden rounded-xl aspect-video bg-gray-950 mb-4">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover outline outline-1 -outline-offset-1 outline-white/10 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.featured && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-primary-500 text-white text-[11px] font-semibold shadow-md">
            Featured
          </span>
        )}
      </div>

      {/* Title & Subtitle */}
      <div className="mb-3">
        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{project.title}</h3>
        <p className="text-xs font-mono text-primary-400 mt-0.5">{project.subtitle}</p>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Expandable Description */}
      <div className="mb-4 flex-grow">
        <p
          className={`text-xs sm:text-sm text-gray-300/90 leading-relaxed whitespace-pre-line ${
            !expanded ? 'line-clamp-3' : ''
          }`}
          style={{ textWrap: 'pretty' }}
        >
          {project.description}
        </p>
        {project.description.length > 140 && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-1.5 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 rounded"
          >
            {expanded ? 'Read Less' : 'Read More'}
          </button>
        )}
      </div>

      {/* Footer Actions */}
      {(project.isPrivateRepo || project.liveUrl) && (
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10 mt-auto flex-wrap">
          {project.isPrivateRepo ? (
            <span
              title="Client production repository (Private)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-gray-400 text-xs font-medium"
            >
              <Lock size={12} aria-hidden="true" />
              Private Repo
            </span>
          ) : (
            <span />
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-gray-950 hover:bg-primary-500 hover:text-white text-xs font-semibold tracking-wide uppercase transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            >
              <span className="inline-flex items-center justify-center w-0 overflow-hidden opacity-0 group-hover/btn:w-3.5 group-hover/btn:opacity-100 transition-[width,opacity] duration-200">
                <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span>Live Site</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
};

export const ProjectsV2: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof filterCategories)[number]>('All');
  const prefersReduced = useReducedMotion();

  const filtered = v2Projects.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Full-Stack' || activeCategory === 'Frontend') {
      return p.category === activeCategory;
    }
    return p.tags.includes(activeCategory);
  });

  return (
    <section id="projects-v2" aria-label="Featured Projects" className="py-12 md:py-20">
      <div className="container-custom">
        {/* Framed Dark Showcase Stage matching HeroV2 */}
        <div className="rounded-3xl bg-[#0D1017] text-white border border-gray-800/80 shadow-2xl p-6 sm:p-10 lg:p-12 space-y-10">
          {/* Header + Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-400">
                Selected Work
              </p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Production Full-Stack Platforms &amp; Client Systems
              </h2>
              <p className="text-sm text-gray-400" style={{ textWrap: 'pretty' }}>
                Live booking engines, QR reward ecosystems, clinic schedulers, and enterprise
                dashboards.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {filterCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-[background-color,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
                      isActive
                        ? 'bg-primary-500 text-white border border-primary-400'
                        : 'bg-white/[0.05] text-gray-300 border border-white/10 hover:border-white/30'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: prefersReduced ? 0 : motionTokens.distance.sm }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -motionTokens.distance.sm }}
              transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project) => (
                <ProjectV2Card key={project.id} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Architectural + Crosshair Strip */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-gray-600">
            <Plus size={14} aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-400 tabular-nums">
              Showing {filtered.length} of {v2Projects.length} Projects
            </span>
            <Plus size={14} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};
