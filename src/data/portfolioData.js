import avatar from '../assets/avatar.png';

export const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview', dockLabel: 'Hero', icon: 'person' },
  { id: 'featured', label: 'Featured', dockLabel: 'Featured', icon: 'terminal' },
  { id: 'projects', label: 'Projects', dockLabel: 'Projects', icon: 'folder_special' },
  { id: 'stack', label: 'Stack', dockLabel: 'Stack', icon: 'layers' },
  { id: 'feedback', label: 'Feedback', dockLabel: 'Reviews', icon: 'reviews' },
  { id: 'contact', label: 'Contact', dockLabel: 'Contact', icon: 'alternate_email' },
];

export const HERO_METRICS = [
  { value: '2', label: 'Years IT Industry Experience' },
  { value: '4+', label: 'Years as an IT Instructor' },
  { value: '500+', label: 'Students Trained' },
];

export const FEATURED_PROJECT = {
  windowTitle: 'sys_mon :: aetherium-prod',
  status: 'ONLINE',
  title: 'Receipts!',
  version: 'v1.0.0',
  description:
    '"Receipts!" is a full-stack personal finance tracker designed to give individuals complete clarity and control over their day-to-day cash flow, budgets, and savings milestones. Built with MongoDB, Express.js, React.js, Node.js, and Redis, the platform combines real-time multi-account balance tracking with automated recurring transactions, monthly spending guardrails, and interactive financial analytics—wrapped in a responsive, dual-theme (Light/Dark) interface.',
  impact: 'Eliminates manual spreadsheet reconciliation and prevents overspending through real-time category budget thresholds (80% warning and 100% exceeded alerts).',
  tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'JWT', 'Bcrypt'],
  liveUrl: 'https://receipts-financial-tracker.vercel.app/',
  repoUrl: 'https://github.com/LuisPauloSanGabriel/receipt-finance-tracker-app',
};

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'Testing', 'UI/UX'];

export const RECENT_PROJECTS = [
  {
    id: 'komugi-e-commerce',
    code: '[SYS_ARCH // 01]',
    title: 'Komugi E-Commerce',
    category: 'Full-Stack',
    description:
      'Komugi is a modern e-commerce platform designed to deliver a smooth and convenient online shopping experience. Featuring a clean, responsive interface and intuitive navigation, it allows users to browse products and explore an organized online store with ease. Simplified the buying process while helping small and medium enterprises transition from traditional selling methods to digital commerce.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bcrypt'],
    url: 'https://komugi-e-commerce-frontend.vercel.app/',
  },
  {
    id: 'e-commerce-api',
    code: '[SYS_ARCH // 02]',
    title: 'E-Commerce API Documentation',
    category: 'Testing',
    description:
      'Dynamic E-Commerce Workflow Management. The system features dynamic routes for order processing, real-time inventory updates, and secure user authentication. It also supports seamless automated order reporting and comprehensive product management. Documented Backend API published using Postman',
    tags: ['Postman', 'REST API', 'API Documentation', 'CRUD Operations', 'HTTP Methods', 'Authentication', 'Authorization' ],
    url: 'https://documenter.getpostman.com/view/45797389/2sB3QDwYbP',
  },
  {
    id: 'airline-booking',
    code: '[SYS_ARCH // 03]',
    title: 'Airline Booking System Mockup',
    category: 'UI/UX',
    description:
      'Side Project: Conceptual design showcasing an intuitive UI for flight search, seat selection, and booking confirmation, focusing on user experience and workflow efficiency.',
    tags: ['Figma', 'Mockup', 'UI/UX Design'],
    url: 'https://www.figma.com/design/ta1Uyf6skbKFJDAkKyhaqV/Skyward-Mockup?node-id=0-1&t=fqmLLYe141TLGVN1-1',
  },
];

export const TECH_STACK_CLUSTERS = [
  {
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'JavaScript', primary: false },
      { name: 'HTML', primary: false },
      { name: 'CSS', primary: false },
    ],
  },
  {
    title: 'Frontend & UI',
    icon: 'web',
    skills: [
      { name: 'React.js', primary: false },
      { name: 'Vue.js', primary: false },
      { name: 'Bootstrap 5', primary: false },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'database',
    skills: [
      { name: 'Node.js', primary: false },
      { name: 'Express.js', primary: false },
      { name: 'REST APIs', primary: false },
    ],
  },
  {
    title: 'Database & ODM',
    icon: 'database',
    skills: [
      { name: 'MongoDB', primary: false },
      { name: 'Mongoose', primary: false },
    ],
  },
  {
    title: 'Testing',
    icon: 'check',
    skills: [
      { name: 'Unit Testing', primary: false },
      { name: 'Mocha', primary: false },
      { name: 'Chai', primary: false },
    ],
  },
  {
    title: 'Tools & Collaboration',
    icon: 'construction',
    skills: [
      { name: 'Git', primary: false },
      { name: 'GitHub', primary: false },
      { name: 'Postman', primary: false },
      { name: 'Figma', primary: false },
      { name: 'Trello', primary: false },
    ],
  },
  {
    title: 'Deployment & Hosting',
    icon: 'cloud',
    skills: [
      { name: 'Vercel', primary: false },
      { name: 'Render', primary: false },
    ],
  },
  {
    title: 'Familar Technologies',
    icon: 'lightbulb',
    skills: [
      { name: 'MySQL', primary: false },
      { name: 'Python', primary: false },
      { name: 'Django', primary: false },
      { name: 'Java', primary: false },
      { name: 'Spring Boot', primary: false },
      { name: 'AWS', primary: false },
    ],
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    id: 'jethro-luigi',
    name: 'Jethro Luigi',
    role: 'Senior Product & UX Designer',
    initials: 'JL',
    quote:
      'Luis was a great instructor during our Full Web Dev class. Super chill and easy to talk to, which made learning a lot less stressful. He explains stuff clearly and makes sure everyone is keeping up before moving on. I also appreciate how he gives honest feedback but in way that motivates you to do better. Overall, solid 5/5 - learned a lot from him.' ,
  },
  {
    id: 'arjuna-das',
    name: 'Arjuna Das',
    role: 'Web Developer',
    initials: 'AD',
    quote:
      'My feedback would be that Sir Luis is an awesome instructor and kept the class engaged. He teaches the subjects well and try to help out when a student is lagging behind. He tries to explain it better so that everyone can understand. Im glad he was our instructor. Thank you so much for putting in the time and effort to teach us sir!!! 5/5',
  },
  {
    id: 'elton-jayk',
    name: 'Elton Jayk',
    role: 'Web Developer',
    initials: 'EJ',
    quote:
      `Sir Luis is very attentive and makes sure everyone understands the lessons before moving on. As a career shifter with no coding background, I really appreciate his clear and supportive way of teaching. I rate Sir Luis's teaching style to 5, the highest. `,
  },

];

export const CONTACT_CHANNELS = [
  {
    label: 'Email',
    handle: 'lp.sangabriel@gmail.com',
    icon: 'mail',
    href: 'mailto:lp.sangabriel@gmail.com',
  },
  /*{
    label: 'Calendly',
    handle: '30m Architecture Sync',
    icon: 'calendar_month',
    href: '#contact',
  },*/
  {
    label: 'GitHub',
    handle: '@LuisPauloSanGabriel',
    icon: 'code',
    href: 'https://github.com/LuisPauloSanGabriel',
  },
  {
    label: 'Discord',
    handle: 'lp.sangabriel03',
    icon: 'forum',
    href: 'https://discord.com/channels/@me',
  },
];

export const RESUME_CONFIG = {
  fileName: 'Photo.jpeg',
  downloadUrl: 'https://drive.google.com/file/d/1-N06eSlcwnA7IkHoEWkdtCfbv1_ZGp7u/view?usp=drive_link',
};

export const TERMINAL_COMMANDS = {
  whoami: 'Luis_Paulo_San_Gabriel :: Full-Stack Web Developer',
  status: 'SYSTEM ONLINE | Q2 Availability: OPEN (2 advisory / build slots remaining)',
  stack: 'Core: JavaScript, React, Vue.js, Node.js, Express.js, MongoDB',
  metrics: '2 Years of IT Industry Experience | 4+ Years as an IT Instructor | 500+ Students Trained',
  contact: 'Direct: lp.sangabriel@gmail.com | GitHub: @alexrivera-dev | Location: Sorsogon, Region V',
  resume: `Fetching ${RESUME_CONFIG.fileName} from Google Drive... Download initiated.`,
};

export const HERO_PROFILE = {
  name: 'LUIS PAULO SAN GABRIEL',
  location: 'Sorsogon City',
  roleTag: 'FULL-STACK WEB DEV',
  badgeLabel: 'SENIOR',
  timezone: 'GMT+8 :: PHT',
  portraitUrl:
    avatar,
  portraitAlt: 'Luis Paulo San Gabriel — FULL-STACK WEB DEVELOPER portrait',
  headline: 'Building full-stack solutions. Empowering future developers.',
  bio: 'JavaScript / Full-Stack Web Developer specializing in MERN and MEVN stacks, with professional experience building full-stack web applications and delivering web development training. Proficient in Node.js, Express.js, React.js, Vue.js, MongoDB, REST APIs, and authentication. IT Instructor with experience training 500+ students in web development and programming.',
};