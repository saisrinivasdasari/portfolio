import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard, Project } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

const projects: Project[] = [
  {
    id: 1,
    title: 'Kunnath Homes',
    subtitle: 'Booking & Hospitality Platform',
    category: 'Full-Stack',
    featured: true,
    image: '/assets/kunnath-homes.jpg',
    description:
      'Full-stack hospitality platform supporting farm stays, sports facilities, events, and memberships with customer-facing booking workflows and a central admin dashboard.\n\nImplemented date validation, availability checks, slot selection, Razorpay order creation with server-side signature verification, Firebase/JWT role-based access (customer, admin, staff), configurable coupon rules, and MongoDB/Mongoose persistence.',
    tags: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Mongoose', 'JWT', 'Firebase', 'Razorpay', 'Vercel'],
    liveUrl: 'https://www.kunnathhouse.com/',
    isPrivateRepo: true,
  },
  {
    id: 2,
    title: 'Arka Crete',
    subtitle: 'Coupon & Reward Management Platform',
    category: 'Full-Stack',
    featured: true,
    image: '/assets/arka-crete.jpg',
    description:
      'Full-stack platform covering product management, QR coupon redemption, customer wallets & rewards, wholesaler claims, and administration.\n\nImplemented Firebase Phone OTP for customer login, JWT admin sessions with HTTP-only cookies, QR coupon batch generation & validation, payout/claim settlements, Drizzle ORM with Turso/LibSQL, and Cloudinary media management.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'Turso/LibSQL', 'Firebase', 'JWT', 'Cloudinary'],
    liveUrl: 'https://www.arkacrete.com/',
    isPrivateRepo: true,
  },
  {
    id: 3,
    title: 'Barbie Skin & Laser Clinic',
    subtitle: 'Appointment Management Platform',
    category: 'Full-Stack',
    featured: true,
    image: '/assets/barbie-clinic.jpg',
    description:
      'Full-stack clinic scheduling and patient booking platform with dynamic appointment slot generation based on doctor availability, working hours, existing bookings, blocked slots, and leave schedules.\n\nBuilt Pending/Accepted/Completed/Cancelled/Rescheduled status workflows, an admin dashboard for treatments & doctors, relational schemas with Drizzle ORM and Turso/LibSQL, and JWT HTTP-only cookie authentication.',
    tags: ['Next.js', 'React', 'TypeScript', 'Drizzle ORM', 'Turso/LibSQL', 'JWT', 'Vercel'],
    liveUrl: 'https://barbieskinlaserclinic.com/',
    isPrivateRepo: true,
  },
  {
    id: 4,
    title: 'Astona – Business & HRMS Platform',
    subtitle: 'Enterprise HRMS & Analytics',
    category: 'Frontend',
    description:
      'Multi-company management system providing real-time analytics across employees, sales, purchases, and expenses, including Payroll, Attendance, Leave, and Performance modules.\n\nBuilt reusable UI components and data-driven dashboards using React.js, Next.js, Tailwind CSS, and GraphQL with Apollo Client.',
    image: '/assets/Astona.png',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL', 'Apollo Client'],
  },
  {
    id: 5,
    title: 'QR Gate – Admin Panel',
    subtitle: 'Institute Management & QR Tracking',
    category: 'Frontend',
    description:
      'Web-based admin panel for educational institutes to manage students, staff, wardens, and parents with Super Admin and Institute Admin access levels.\n\nDeveloped dynamic forms, validation, role assignments, and QR-based student tracking modules integrated with GraphQL APIs.',
    image: '/assets/QR.png',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL'],
  },
  {
    id: 6,
    title: 'Abhinav Bharath Dashboard',
    subtitle: 'Civic Engagement Analytics',
    category: 'Frontend',
    description:
      'Civic engagement admin dashboard tracking user behavior, content performance, leader activities, survey/manifesto tracking, and push notification metrics segmented by location and demographics.\n\nBuilt analytics reporting components and date/location filters using React, Tailwind CSS, and GraphQL.',
    image: '/assets/AB.png',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL'],
  },
  {
    id: 7,
    title: 'Hesh Motors – Electric Trike',
    subtitle: 'Responsive Brand & Product Website',
    category: 'Frontend',
    description:
      'Responsive website showcasing Hesh Motors’ flagship electric reverse trike with patented tilt-system technology.\n\nBuilt Home, Features, and Technology pages using HTML5, CSS3, JavaScript, GSAP, and ScrollReveal animations.',
    image: '/assets/hesh.png',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'ScrollReveal'],
  },
];

const categories = ['All', 'Full-Stack', 'Next.js', 'Frontend'];

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Full-Stack' || activeCategory === 'Frontend') {
      return project.category === activeCategory;
    }
    return project.tags.includes(activeCategory);
  });

  return (
    <section id="projects" className="section">
      <div className="container-custom">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production full-stack platforms, booking engines, and enterprise frontend dashboards."
          centered
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {filteredProjects.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ staggerChildren: 0.1 }}
              >
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <h3 className="text-xl font-medium text-gray-500">
                  No projects found in this category
                </h3>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
