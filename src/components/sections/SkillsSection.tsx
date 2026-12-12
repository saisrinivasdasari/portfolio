import React from 'react';
import { motion } from 'framer-motion';
import { SkillBar } from '../ui/SkillBar';
import { SectionHeading } from '../ui/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Code, Database, Server, ShieldCheck } from 'lucide-react';

interface SkillCategory {
  icon: React.ReactNode;
  title: string;
  skills: Array<{ name: string; level: number }>;
  color: string;
  badges?: string[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: <Code size={24} />,
    title: 'Frontend & UI Engineering',
    color: 'bg-primary-500',
    skills: [
      { name: 'React.js & Next.js', level: 92 },
      { name: 'TypeScript & JavaScript (ES6+)', level: 88 },
      { name: 'Tailwind CSS & Shadcn UI', level: 92 },
      { name: 'Redux Toolkit & React Router', level: 85 },
    ],
    badges: ['HTML5', 'CSS3', 'Material UI', 'Bootstrap', 'Framer Motion'],
  },
  {
    icon: <Server size={24} />,
    title: 'Backend & API Integration',
    color: 'bg-secondary-600',
    skills: [
      { name: 'Next.js API Routes & Server Logic', level: 88 },
      { name: 'Node.js & Express.js', level: 84 },
      { name: 'REST APIs & Postman', level: 90 },
      { name: 'GraphQL, Apollo Client & React Query', level: 84 },
    ],
    badges: ['Server-Side Verification', 'Webhooks', 'Role-Based Workflows'],
  },
  {
    icon: <Database size={24} />,
    title: 'Databases & ORMs',
    color: 'bg-emerald-500',
    skills: [
      { name: 'MongoDB Atlas & Mongoose', level: 86 },
      { name: 'Drizzle ORM', level: 85 },
      { name: 'Turso / LibSQL & SQLite', level: 84 },
      { name: 'SQL & MySQL', level: 80 },
    ],
    badges: ['Schema Design', 'Relational Modeling', 'Audit Records'],
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Auth, Payments & Deployment',
    color: 'bg-amber-500',
    skills: [
      { name: 'JWT, HTTP-only Cookies & RBAC', level: 88 },
      { name: 'Firebase Auth & Phone OTP', level: 86 },
      { name: 'Razorpay & Cloudinary', level: 88 },
      { name: 'Vercel, Hostinger, cPanel & Git', level: 90 },
    ],
    badges: ['bcrypt', 'DNS & SSL', 'Figma', 'VS Code'],
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="section bg-gray-50 dark:bg-gray-800/50">
      <div className="container-custom">
        <SectionHeading
          title="Technical Skills"
          subtitle="Full-stack capabilities spanning modern frontend frameworks, APIs, databases, payments, and production deployment."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCategoryProps {
  category: SkillCategory;
  index: number;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ category, index }) => {
  const { ref, inView } = useScrollAnimation({ delay: index * 100 });

  return (
    <motion.div
      ref={ref}
      className={`card transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center mb-6">
        <div className={`p-3 rounded-lg mr-4 text-white ${category.color}`}>
          {category.icon}
        </div>
        <h3 className="text-xl font-bold">{category.title}</h3>
      </div>

      <div>
        {category.skills.map((skill) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={category.color}
          />
        ))}
      </div>

      {category.badges && category.badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700/60">
          {category.badges.map((badge) => (
            <span
              key={badge}
              className="px-2.5 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {badge}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
