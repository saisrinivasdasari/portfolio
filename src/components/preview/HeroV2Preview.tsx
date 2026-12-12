import React from 'react';
import { ThemeProvider } from '../../context/ThemeContext';
import { HeroV2 } from '../sections/HeroV2';
import { HeaderV2 } from '../v2/HeaderV2';
import { AboutV2 } from '../v2/AboutV2';
import { ExperienceV2 } from '../v2/ExperienceV2';
import { ProjectsV2 } from '../v2/ProjectsV2';
import { SkillsV2 } from '../v2/SkillsV2';
import { ContactV2 } from '../v2/ContactV2';
import { FooterV2 } from '../v2/FooterV2';

export const HeroV2Preview: React.FC = () => {
  const scrollToSection = (id: string) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F0F1FA] dark:bg-[#07090E] text-gray-900 dark:text-gray-100 transition-colors duration-200">
        <HeaderV2 />

        <main>
          <HeroV2
            onViewProjects={() => scrollToSection('projects-v2')}
            onContact={() => scrollToSection('contact-v2')}
          />
          <AboutV2 />
          <ExperienceV2 />
          <ProjectsV2 />
          <SkillsV2 />
          <ContactV2 />
        </main>

        <FooterV2 />
      </div>
    </ThemeProvider>
  );
};
