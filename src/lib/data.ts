import type { ThemeId, ProfileData, NavItem } from '@/types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experiences', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const PROFILE_DATA: ProfileData = {
  name: 'Chit Swe',
  title: 'Full Stack Developer',
  introduction:
    'Backend-focused Full Stack Developer building resilient APIs, web applications, and cross-platform software with C#, .NET Core, Flutter, and React.js.',
  roleBadge: 'Full Stack Specialist',
  dossierNumber: 'DEV-2026',
  avatarUrl: '/images/profile.png',
  resumeUrl: '/file/sudochitswe.pdf',
  contact: {
    email: 'chitswe.dev@gmail.com',
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/sudochitswe',
    github: 'https://github.com/sudo-chitswe',
    mastodon: 'https://burma.social/@sudo_chitswe',
  },
};

export const THEME_PROFILES: Record<ThemeId, Partial<ProfileData>> = {
  modern: {
    name: 'Chit Swe',
    title: 'Full Stack Developer',
    roleBadge: 'Full Stack Specialist',
    avatarUrl: '/images/profile.png',
  },
  brutalism: {
    name: 'CHIT SWE',
    title: 'FULL STACK ENGINEER',
    introduction:
      'PRAGMATIC, BACKEND-FOCUSED SOFTWARE ENGINEER. BUILDING HIGH-THROUGHPUT ROBUST APPLICATIONS WITH C#, .NET CORE, AND MODERN FRONTENDS.',
    roleBadge: '[VERIFIED ENGINEER]',
    avatarUrl: '/images/profile.png',
  },
  retro: {
    name: 'Chit Swe',
    title: 'Full Stack Developer // SysAdmin',
    introduction:
      'Backend hacker & full-stack architect dialing into high-throughput systems. Specializing in C#, .NET, Linux, and reactive web/mobile experiences.',
    roleBadge: '[ROOT_ACCESS_GRANTED]',
    avatarUrl: '/images/profile.png',
  },
  soviet: {
    name: 'Comrade Chit Swe',
    title: 'Chief Engineer of Digital Infrastructure',
    introduction:
      'Honored specialist in distributed backend architecture and cloud systems for the collective. Laboring tirelessly to construct unbreakable, high-throughput computational machinery.',
    roleBadge: 'ORDER OF CODE EXCELLENCE',
    dossierNumber: 'CCCP-DEV-2026',
    avatarUrl: '/images/soviet/profile.png',
  },
  halloween: {
    name: 'Chit Swe',
    title: 'Code Necromancer & Full Stack Engineer',
    introduction:
      'Crafting resilient, high-throughput backend infrastructure, robust distributed microservices, and engaging web applications.',
    avatarUrl: '/images/halloween/profile.png',
  },
  christmas: {
    name: 'Chit Swe',
    title: 'Full Stack Architect & Engineer',
    introduction:
      'Architecting resilient distributed software systems, high-performance web platforms, and reliable digital experiences.',
    avatarUrl: '/images/christmas/profile.png',
  },
};

export function getProfileData(theme: ThemeId = 'modern'): ProfileData {
  const override = THEME_PROFILES[theme] || {};
  return {
    ...PROFILE_DATA,
    ...override,
    contact: {
      ...PROFILE_DATA.contact,
      ...(override.contact || {}),
    },
    socialLinks: {
      ...PROFILE_DATA.socialLinks,
      ...(override.socialLinks || {}),
    },
  };
}

export const SKILLS_BY_LEVEL = {
  Expert: ['C#', '.NET Core', 'RDBMS', 'Git'],
  Intermediate: [
    'HTML',
    'CSS',
    'Flutter',
    'Linux',
    'React.js',
    'Dart',
    'JavaScript',
    'Firebase',
  ],
  Beginner: ['Docker', 'Tableau', 'Azure'],
};

export const SOFT_SKILLS = [
  'Communication',
  'Creative Thinking',
  'Innovation',
  'Open-Mindedness',
  'Flexibility',
  'Responsibility',
  'Willingness to Learn',
  'Teamwork',
  'Leadership',
];

export const EXPERIENCE_DATA = [
  {
    company: 'Apex Integra Co.,Ltd.',
    role: 'Full Stack Developer',
    years: '2022 - 2025',
    description:
      'Architected and delivered web applications, mobile apps, and enterprise APIs using .NET Core, React.js, Flutter, and MSSQL. Collaborated with cross-functional teams and modernized legacy systems into cloud-ready solutions.',
  },
];

export const CERTIFICATES_DATA = [
  {
    id: 'cert-1',
    title: 'Level 4 Diploma in Computing',
    issuer: 'NCC Education (UK)',
    year: '2024',
    description:
      'Foundational diploma covering Computer Systems, Object-Oriented Programming, and Web Design.',
    skills: ['C#', 'Web Development', 'Computer Systems'],
    credentialUrl: '',
  },
  {
    id: 'cert-2',
    title: 'KBZ Pay Mini App Developer Training',
    issuer: 'KBZ Pay',
    year: '2024',
    description: 'Mini App Developer Training Certificate.',
    skills: ['KBZ Pay API', 'JavaScript', 'Super App Integration'],
    credentialUrl: 'https://drive.google.com/file/d/1mLy6w4TRgTVAbbE9Shdjm0THrhvvonI0/view?usp=sharing',
  },
  {
    id: 'cert-3',
    title: 'Level 5 Diploma in Computing',
    issuer: 'NCC Education (UK)',
    year: '2025',
    description:
      'Advanced diploma covering Software Engineering, Database Development, Cyber Security, and Agile Methodologies.',
    skills: ['Software Engineering', 'Database Systems', 'Agile'],
    credentialUrl: '',
  },
  {
    id: 'cert-4',
    title: 'Basics of Leadership Styles & Theories',
    issuer: 'UniAthena',
    year: '2025',
    description:
      'Covers basic leadership styles, theories, and principles including Situational Leadership.',
    skills: ['Leadership', 'Teamwork', 'Communication'],
    credentialUrl: 'https://uniathena.com/verify/certificate?certID=5902-4649-0060',
  },
  {
    id: 'cert-5',
    title: 'Data Analytics Essential',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    description:
      'Covers data cleaning, transformation, exploration, visualization, and storytelling through hands-on projects.',
    skills: ['Data Cleaning', 'Data Transformation', 'Data Visualization', 'Data Storytelling', 'Data Analysis'],
    credentialUrl: 'https://www.credly.com/badges/c79d253e-d6f9-449e-baaf-c872558d3132',
  },
];

export const COMPANY_PROJECTS_DATA = [
  {
    id: 'bcms2',
    title: 'BCMS 2',
    description:
      'Outsourced project at GUI Solutions Pte Ltd (Singapore) modernizing the Buffet Catering Management System from a monolith into cloud-native microservices on Azure.',
    technologies: ['C#', '.NET Core', 'WinForm', 'MSSQL', 'Azure', 'Docker', 'Blazor'],
    imageUrlId: 'project4',
    startDate: 'Jun 2023',
    endDate: 'Apr 2025',
  },
  {
    id: 'c4e-rewards',
    title: 'C4E Rewards',
    description:
      'Mobile application for a customer loyalty and rewards program supporting customer engagement and retention.',
    technologies: ['Flutter', 'Dart', 'Odoo'],
    imageUrlId: 'project3',
    startDate: 'Mar 2023',
    endDate: 'Feb 2024',
  },
  {
    id: 'eload-manager',
    title: 'E-Load Manager',
    description:
      'System for managing and tracking electronic mobile top-ups for distributors and retailers.',
    technologies: ['.NET Core', 'React.js', 'Flutter', 'Dart', 'Firebase', 'MSSQL'],
    imageUrlId: 'project2',
    startDate: 'Jan 2023',
    endDate: 'Jun 2023',
  },
  {
    id: 'golf-network',
    title: 'Golf Network Myanmar',
    description:
      'Social and utility platform for golfers in Myanmar featuring course information, event management, and community tools.',
    technologies: ['.NET Core', 'React.js', 'Flutter', 'Dart', 'Firebase', 'MSSQL'],
    imageUrlId: 'project1',
    startDate: 'Feb 2022',
    endDate: 'Jan 2023',
  },
];

export const PERSONAL_PROJECTS_DATA = [
  {
    id: 'personal-project-10',
    title: 'ChaYay (ချရေး)',
    description: 'Lightweight markdown editor built with Flutter for cross-platform use.',
    technologies: ['Flutter', 'Fluent UI'],
    githubUrl: 'https://github.com/sudo-chitswe/chayay',
    demoUrl: 'https://sudo-chitswe.github.io/chayay/',
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/chayay-release/master/screenshot.png',
  },
  {
    id: 'personal-project-1',
    title: 'Kyi Poh',
    description: 'Movie discovery front-end using public movie APIs to browse and display film details.',
    technologies: ['React.js', 'JavaScript', 'CSS', 'HTML', 'Movie APIs'],
    githubUrl: 'https://github.com/sudo-chitswe/kyipoh-web',
    demoUrl: 'https://kyipoh.vercel.app',
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/kyipoh-web/refs/heads/master/screenshot.png',
  },
  {
    id: 'personal-project-9',
    title: 'Myan Feeds',
    description: 'RSS feed reader fetching and displaying news articles from Myanmar sources.',
    technologies: ['Next.js', 'RSS'],
    githubUrl: 'https://github.com/sudo-chitswe/myanfeeds',
    demoUrl: 'https://myanfeeds.vercel.app/',
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/myanfeeds/refs/heads/master/screenshot.png',
  },
  {
    id: 'personal-project-2',
    title: 'TruthLine',
    description: 'Website providing verified news articles and fact-checking tools to combat misinformation (Hackathon project).',
    technologies: ['.NET MVC', 'Razor Pages', 'MariaDB', 'Bootstrap'],
    githubUrl: 'https://github.com/sudo-chitswe/TruthLine',
    demoUrl: undefined,
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/TruthLine/refs/heads/master/screenshot.png',
  },
  {
    id: 'personal-project-3',
    title: 'CSMF',
    description: 'Web-based loan management system streamlining operations for microfinance institutions.',
    technologies: ['.NET MVC', 'Razor Pages', 'MariaDB', 'Bootstrap', 'Hangfire'],
    githubUrl: 'https://github.com/sudo-chitswe/CSMF',
    demoUrl: undefined,
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/CSMF/refs/heads/master/screenshot.png',
  },
  {
    id: 'personal-project-4',
    title: 'Foodify',
    description: 'Culinary platform for exploring, sharing, and discovering recipes and cooking tips.',
    technologies: ['Laravel', 'Blade', 'PHP', 'MariaDB', 'Bootstrap'],
    githubUrl: 'https://github.com/sudo-chitswe/foodify-laravel',
    demoUrl: undefined,
    imageUrl: 'https://raw.githubusercontent.com/sudo-chitswe/foodify-laravel/refs/heads/master/screenshot.png',
  },
  {
    id: 'personal-project-5',
    title: 'DotBlog Web API',
    description: 'Blog REST API built with .NET 8 and JWT authentication.',
    technologies: ['.NET 8', 'C#', 'Entity Framework Core', 'MSSQL', 'JWT'],
    githubUrl: 'https://github.com/sudo-chitswe/DotBlog',
    demoUrl: undefined,
    imageUrl: undefined,
  },
  {
    id: 'personal-project-6',
    title: 'Kfitness Web API',
    description: 'RESTful API for a fitness application managing user workouts and progress tracking.',
    technologies: ['PHP', 'MariaDB', 'Composer'],
    githubUrl: 'https://github.com/sudo-chitswe/kfitness',
    demoUrl: undefined,
    imageUrl: undefined,
  },
  {
    id: 'personal-project-7',
    title: 'Kfitness Mobile',
    description: 'Native Android fitness application managing user workouts and progress tracking.',
    technologies: ['Kotlin', 'Android Studio', 'Volley'],
    githubUrl: 'https://github.com/sudo-chitswe/KFitnessMobile',
    demoUrl: undefined,
    imageUrl: undefined,
  },
  {
    id: 'personal-project-8',
    title: 'NCC Fitness Tracker',
    description: 'Desktop fitness tracker built with .NET Framework WinForms.',
    technologies: ['.NET Framework', 'C#', 'WinForm', 'MSSQL'],
    githubUrl: 'https://github.com/sudo-chitswe/NCCFitnessTracker',
    demoUrl: undefined,
    imageUrl: undefined,
  },
];

export const EDUCATION_DATA = [
  {
    id: 1,
    institution: 'Lovely Professional University',
    degree: 'B.Tech Computer Science & Engineering',
    years: '2025 - 2029',
  },
  {
    id: 2,
    institution: 'NCC Education',
    degree: 'Level 5 Diploma in Computing',
    years: '2024 - 2025',
  },
  {
    id: 3,
    institution: 'NCC Education',
    degree: 'Level 4 Diploma in Computing',
    years: '2023 - 2024',
  },
];
