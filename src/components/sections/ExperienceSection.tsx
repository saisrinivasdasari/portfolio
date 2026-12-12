import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'Web Developer',
    company: 'Ananya Hi Solutions',
    location: 'Hyderabad',
    period: 'Feb 2026 – Present',
    type: 'Full-Time',
    highlights: [
      'Developed and deployed 15+ responsive business websites and 3 full-stack applications from development to production.',
      'Built booking & appointment workflows with availability validation, slot management, admin CRM dashboards, and role-based access.',
      'Integrated Razorpay payments with server-side signature verification, Firebase Phone OTP authentication, and JWT HTTP-only sessions.',
      'Implemented database-driven features using MongoDB/Mongoose, Drizzle ORM, and Turso/LibSQL, deploying across Vercel, Hostinger, and cPanel.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Vithi IT Solutions',
    location: 'Hyderabad',
    period: 'Feb 2025 – Aug 2025',
    type: 'Internship',
    highlights: [
      'Developed responsive, data-driven HRMS interfaces using React.js, Next.js, and Tailwind CSS for the Astona HRMS platform.',
      'Created reusable UI components and data-driven dashboards integrated with GraphQL APIs via Apollo Client.',
      'Collaborated with backend engineers to connect business logic and improve frontend performance across HR workflow modules.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'L&T Technology Services Ltd',
    location: 'Mysuru',
    period: 'Jan 2022 – May 2022',
    type: 'Internship',
    highlights: [
      'Developed a responsive movie ticket booking website using HTML5, CSS3, and JavaScript.',
      'Implemented interactive UI components, forms, and client-side validation to streamline user booking flows.',
    ],
  },
];

const certifications = [
  'Google Data Analytics Certificate',
  'Microsoft Power BI Course – Udemy',
  'Python and Pandas – Kaggle',
  'PwC Switzerland Power BI Job Simulation – Forage',
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="section">
      <div className="container-custom">
        <SectionHeading
          title="Experience & Education"
          subtitle="My professional journey building production web applications and full-stack platforms."
          centered
        />

        <div className="max-w-4xl mx-auto space-y-6 mb-14">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card border-l-4 border-l-primary-500"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Briefcase size={18} className="text-primary-500 shrink-0" />
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mt-0.5">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end text-sm text-gray-500 dark:text-gray-400 gap-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm list-disc list-inside">
                {exp.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Education</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">2018 – 2022</p>
              </div>
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">
              Bachelor of Technology – Computer Science & Engineering
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Lovely Professional University, Punjab
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                <Award size={22} />
              </div>
              <h3 className="text-lg font-bold">Certifications</h3>
            </div>
            <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
