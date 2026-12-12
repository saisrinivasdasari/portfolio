export interface V2Project {
  id: number;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Frontend';
  featured?: boolean;
  image: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  isPrivateRepo?: boolean;
}

export interface V2Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Internship';
  highlights: string[];
}

export interface V2SkillCategory {
  id: string;
  title: string;
  accentClass: string;
  skills: Array<{ name: string; level: number }>;
  badges: string[];
}

export const portfolioIdentity = {
  name: 'Dasari Sai Srinivas',
  shortName: 'DSS',
  role: 'Full-Stack Developer',
  stackHeadline: 'React.js • Next.js • TypeScript',
  location: 'Hyderabad, TG',
  email: 'saisrinivasdasari2003@gmail.com',
  phone: '+91 7396234805',
  phoneHref: 'tel:+917396234805',
  github: 'https://github.com/saisrinivasdasari',
  linkedin: 'https://www.linkedin.com/in/saisrinivas-dasari/',
  resumeUrl: '/Dasari_Sai_Srinivas_Fullstack_Resume.pdf',
  resumeFilename: 'Dasari_Sai_Srinivas_Fullstack_Resume.pdf',
  formspreeEndpoint: 'https://formspree.io/f/mgvzabaa',
};

export const engineeringDisciplines = [
  {
    label: 'FULL-STACK',
    detail:
      'Next.js App Router, REST & GraphQL APIs, role-based portals, and production Vercel, Hostinger, and cPanel deployments.',
  },
  {
    label: 'PAYMENTS & AUTH',
    detail:
      'Razorpay order creation with server-side signature verification, Firebase Phone OTP, and JWT HTTP-only cookie sessions.',
  },
  {
    label: 'DATA SYSTEMS',
    detail:
      'Relational & NoSQL schemas built with Drizzle ORM, Turso/LibSQL, MongoDB Atlas, Mongoose, and MySQL.',
  },
];

export const v2Experiences: V2Experience[] = [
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
      'Implemented database-driven features using MongoDB/Mongoose, Drizzle ORM, and Turso/LibSQL across Vercel, Hostinger, and cPanel.',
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

export const v2Education = {
  degree: 'Bachelor of Technology – Computer Science & Engineering',
  school: 'Lovely Professional University, Punjab',
  period: '2018 – 2022',
};

export const v2Certifications = [
  'Google Data Analytics Certificate',
  'Microsoft Power BI Course – Udemy',
  'Python and Pandas – Kaggle',
  'PwC Switzerland Power BI Job Simulation – Forage',
];

export const v2Projects: V2Project[] = [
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
    image: '/assets/Astona.png',
    description:
      'Multi-company management system providing real-time analytics across employees, sales, purchases, and expenses, including Payroll, Attendance, Leave, and Performance modules.\n\nBuilt reusable UI components and data-driven dashboards using React.js, Next.js, Tailwind CSS, and GraphQL with Apollo Client.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL', 'Apollo Client'],
  },
  {
    id: 5,
    title: 'QR Gate – Admin Panel',
    subtitle: 'Institute Management & QR Tracking',
    category: 'Frontend',
    image: '/assets/QR.png',
    description:
      'Web-based admin panel for educational institutes to manage students, staff, wardens, and parents with Super Admin and Institute Admin access levels.\n\nDeveloped dynamic forms, validation, role assignments, and QR-based student tracking modules integrated with GraphQL APIs.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL'],
  },
  {
    id: 6,
    title: 'Abhinav Bharath Dashboard',
    subtitle: 'Civic Engagement Analytics',
    category: 'Frontend',
    image: '/assets/AB.png',
    description:
      'Civic engagement admin dashboard tracking user behavior, content performance, leader activities, survey/manifesto tracking, and push notification metrics segmented by location and demographics.\n\nBuilt analytics reporting components and date/location filters using React, Tailwind CSS, and GraphQL.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript/ES6+', 'GraphQL'],
  },
  {
    id: 7,
    title: 'Hesh Motors – Electric Trike',
    subtitle: 'Responsive Brand & Product Website',
    category: 'Frontend',
    image: '/assets/hesh.png',
    description:
      'Responsive website showcasing Hesh Motors’ flagship electric reverse trike with patented tilt-system technology.\n\nBuilt Home, Features, and Technology pages using HTML5, CSS3, JavaScript, GSAP, and ScrollReveal animations.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'ScrollReveal'],
  },
];

export const v2SkillCategories: V2SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & UI Engineering',
    accentClass: 'bg-primary-500',
    skills: [
      { name: 'React.js & Next.js', level: 92 },
      { name: 'TypeScript & JavaScript (ES6+)', level: 88 },
      { name: 'Tailwind CSS & Shadcn UI', level: 92 },
      { name: 'Redux Toolkit & React Router', level: 85 },
    ],
    badges: ['HTML5', 'CSS3', 'Material UI', 'Bootstrap', 'Framer Motion'],
  },
  {
    id: 'backend',
    title: 'Backend & API Integration',
    accentClass: 'bg-secondary-600',
    skills: [
      { name: 'Next.js API Routes & Server Logic', level: 88 },
      { name: 'Node.js & Express.js', level: 84 },
      { name: 'REST APIs & Postman', level: 90 },
      { name: 'GraphQL, Apollo Client & React Query', level: 84 },
    ],
    badges: ['Server-Side Verification', 'Webhooks', 'Role-Based Workflows'],
  },
  {
    id: 'databases',
    title: 'Databases & ORMs',
    accentClass: 'bg-emerald-500',
    skills: [
      { name: 'MongoDB Atlas & Mongoose', level: 86 },
      { name: 'Drizzle ORM', level: 85 },
      { name: 'Turso / LibSQL & SQLite', level: 84 },
      { name: 'SQL & MySQL', level: 80 },
    ],
    badges: ['Schema Design', 'Relational Modeling', 'Audit Records'],
  },
  {
    id: 'auth-devops',
    title: 'Auth, Payments & Deployment',
    accentClass: 'bg-amber-500',
    skills: [
      { name: 'JWT, HTTP-only Cookies & RBAC', level: 88 },
      { name: 'Firebase Auth & Phone OTP', level: 86 },
      { name: 'Razorpay & Cloudinary', level: 88 },
      { name: 'Vercel, Hostinger, cPanel & Git', level: 90 },
    ],
    badges: ['bcrypt', 'DNS & SSL', 'Figma', 'VS Code'],
  },
];
