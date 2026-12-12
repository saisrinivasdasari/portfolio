import React, { useState } from 'react';
import { ExternalLink, Github, Globe, Lock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './Button';

export interface Project {
  id: number;
  title: string;
  subtitle?: string;
  category: 'Full-Stack' | 'Frontend';
  description: string;
  image?: string;
  accentGradient?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { title, subtitle, description, image, accentGradient, tags, liveUrl, githubUrl, isPrivateRepo, featured } = project;
  const [isExpanded, setIsExpanded] = useState(false);

  const domainLabel = liveUrl ? liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : null;

  return (
    <motion.div
      className="card h-full flex flex-col"
      whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative overflow-hidden rounded-lg mb-4 aspect-video bg-gray-100 dark:bg-gray-900">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col justify-between p-5 text-white bg-gradient-to-br ${
              accentGradient || 'from-primary-600 via-primary-500 to-secondary-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-medium">
                <Sparkles size={12} />
                {subtitle || 'Full-Stack Platform'}
              </span>
              {domainLabel && (
                <span className="inline-flex items-center gap-1 text-xs text-white/85 font-mono">
                  <Globe size={12} />
                  {domainLabel}
                </span>
              )}
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight leading-snug">{title}</p>
            </div>
          </div>
        )}

        {featured && (
          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-primary-500 text-white text-xs font-semibold shadow-md">
            Featured
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold mb-1">{title}</h3>
      {subtitle && (
        <p className="text-xs font-medium text-primary-600 dark:text-primary-400 mb-3">
          {subtitle}
        </p>
      )}

      <div className="flex flex-wrap gap-1.5 mb-3">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mb-4 flex-grow">
        <p
          className={`text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line ${
            !isExpanded ? 'line-clamp-3' : ''
          }`}
        >
          {description}
        </p>
        {description.split('\n').length > 3 || description.length > 140 ? (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-primary-500 hover:underline mt-1 text-sm font-medium"
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </button>
        ) : null}
      </div>

      {(githubUrl || isPrivateRepo || liveUrl) && (
        <div className="flex items-center gap-3 mt-auto pt-2 flex-wrap">
          {githubUrl && !isPrivateRepo && (
            <Button
              variant="outline"
              size="sm"
              icon={<Github size={16} />}
              onClick={() => window.open(githubUrl, '_blank', 'noopener,noreferrer')}
            >
              Code
            </Button>
          )}

          {isPrivateRepo && (
            <span
              title="Client production repository (Private)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-xs font-medium"
            >
              <Lock size={13} />
              Private Repo
            </span>
          )}

          {liveUrl && (
            <Button
              variant="primary"
              size="sm"
              icon={<ExternalLink size={16} />}
              onClick={() => window.open(liveUrl, '_blank', 'noopener,noreferrer')}
            >
              Live Site
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
};
