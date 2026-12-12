import React from 'react';
// import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { ArrowRight, Calendar, Code, Map, User } from 'lucide-react';
import { Button } from '../ui/Button';

export const AboutSection: React.FC = () => {
  const { ref: ref1, inView: inView1 } = useScrollAnimation();
  const { ref: ref2, inView: inView2 } = useScrollAnimation({ delay: 200 });
  
  return (
    <section id="about" className="section bg-gray-50 dark:bg-gray-800/50">
      <div className="container-custom">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me better and discover my path in the world of development."
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div ref={ref1} className={`transition-all duration-700 ${inView1 ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              <img 
                src="/assets/Aboutpageimg.png" 
                // rounded-lg shadow-lg src="https://images.pexels.com/photos/5704849/pexels-photo-5704849.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                alt="About Me" 
                className="w-full h-[750px] rounded-lg shadow-md"
              />
              
              <div className="absolute -bottom-6 -right-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                <p className="font-bold text-xl text-primary-500">15+ Sites</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">& 3 Full-Stack Apps</p>
              </div>
            </div>
          </div>
          
          <div ref={ref2} className={`transition-all duration-700 delay-200 ${inView2 ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold mb-4">Full-Stack Developer Building End-to-End Web Applications</h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm a Full-Stack Developer at Ananya Hi Solutions in Hyderabad with hands-on experience building 15+ responsive business websites and 3 production full-stack applications using React.js, Next.js, TypeScript, and Tailwind CSS.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I specialize in designing REST & GraphQL APIs, relational and NoSQL database schemas (MongoDB, Drizzle ORM, Turso/LibSQL), JWT & Firebase Phone OTP authentication, and Razorpay payment workflows with server-side verification.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              From booking platforms and clinic schedulers to admin CRM dashboards and role-based portals, I deliver complete solutions from architecture to production deployment on Vercel, Hostinger, and cPanel.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-start">
                <div className="mr-3 mt-1 text-primary-500">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Name</h4>
                  <p className="text-gray-600 dark:text-gray-400">Dasari Sai Srinivas</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 text-primary-500">
                  <Map size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-gray-600 dark:text-gray-400">Hyderabad, TG</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 text-primary-500">
                  <Calendar size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Experience</h4>
                  <p className="text-gray-600 dark:text-gray-400">Full-Time + Internships</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 text-primary-500">
                  <Code size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Specialization</h4>
                  <p className="text-gray-600 dark:text-gray-400">React, Next.js, TypeScript</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              When I'm not shipping client platforms, I enjoy exploring scalable backend patterns, refining UI systems, and working directly with stakeholders to turn business workflows into clean, reliable software.
            </p>
            
            {/* <Button 
              variant="primary"
              icon={<ArrowRight size={16} />}
              onClick={() => window.open('src/srinivas_frontend_resume', '_blank')}
            >
              Download Resume
            </Button> */}
            <a 
              href="/Dasari_Sai_Srinivas_Fullstack_Resume.pdf" 
              download="Dasari_Sai_Srinivas_Fullstack_Resume.pdf" 
              style={{ textDecoration: 'none' }}
            >
              <Button 
                variant="primary" 
                icon={<ArrowRight size={16} />}
              >
                Download Resume
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};