import { contactEmail, contactPhone, contactWhatsappBaseUrl } from '../../lib/contactEmail';

export const profile = {
  name: 'Kishore',
  role: 'Full-Stack Developer',
  intro: 'I turn creative ideas into meaningful digital experiences.',
  about:
    "I'm Kishore, a Full-Stack Developer passionate about building useful and engaging digital experiences. I enjoy exploring new technologies, developing intelligent applications, and turning creative ideas into practical solutions.",
  interests:
    'My interests extend into mobile applications, artificial intelligence, automation, games, 3D interactive experiences, and connected devices.',
  email: contactEmail,
  phone: contactPhone,
  whatsappUrl: contactWhatsappBaseUrl,
};
export const navigation = [
  ['home', 'Home'],
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
] as const;
export const socials = [
  { name: 'GitHub', url: import.meta.env.VITE_KISHORE_GITHUB_URL, icon: 'github' },
  { name: 'LinkedIn', url: import.meta.env.VITE_KISHORE_LINKEDIN_URL, icon: 'linkedin' },
].filter((s): s is { name: string; url: string; icon: string } => Boolean(s.url));
export const qualities = [
  ['Problem Solving', 'Analyze, build and solve real-world problems.'],
  ['Creative Thinking', 'Turn ideas into unique digital experiences.'],
  ['Product Development', 'Design, develop and deliver useful products.'],
  ['Continuous Learning', 'Explore, learn and adapt to new technologies.'],
];
export const expertise = [
  [
    'Full-Stack Development',
    'Modern, responsive web applications, backend systems, APIs, and scalable digital platforms.',
  ],
  [
    'Mobile App Development',
    'Native Android and cross-platform mobile applications with practical, user-focused experiences.',
  ],
  [
    'AI & Automation',
    'Intelligent assistants, AI integrations, automated workflows, and productivity solutions.',
  ],
  [
    'Game Development',
    'Interactive gameplay, immersive environments, and creative digital entertainment.',
  ],
  [
    '3D & Interactive Experiences',
    'Interactive 3D environments, visualizations, and immersive interfaces.',
  ],
  [
    'IoT & Connected Devices',
    'Experimental hardware and software integrations for practical connected experiences.',
  ],
];
export const technologies = [
  {
    name: 'Web Development',
    tools: [
      ['React.js', 'react'],
      ['Next.js', 'nextdotjs'],
      ['Angular', 'angular'],
      ['JavaScript', 'javascript'],
      ['Tailwind CSS', 'tailwindcss'],
    ],
  },
  {
    name: 'Backend Development',
    tools: [
      ['Node.js', 'nodedotjs'],
      ['SQL', 'database'],
      ['MongoDB', 'mongodb'],
      ['PostgreSQL', 'postgresql'],
    ],
  },
  {
    name: 'Mobile Development',
    tools: [
      ['React Native', 'react'],
      ['Expo', 'expo'],
      ['Kotlin', 'kotlin'],
      ['Jetpack Compose', 'jetpackcompose'],
      ['Android Studio', 'androidstudio'],
    ],
  },
  {
    name: 'AI & Automation',
    tools: [
      ['Python', 'python'],
      ['Gemini API', 'googlegemini'],
      ['n8n', 'n8n'],
      ['Local AI tools', 'cpu'],
    ],
  },
  {
    name: 'Desktop Development',
    tools: [
      ['Electron', 'electron'],
      ['React', 'react'],
      ['Vite', 'vite'],
      ['SQLite', 'sqlite'],
    ],
  },
  {
    name: 'Tools & Deployment',
    tools: [
      ['Git', 'git'],
      ['GitHub', 'github'],
      ['Linux', 'linux'],
      ['Vercel', 'vercel'],
      ['Netlify', 'netlify'],
      ['Supabase', 'supabase'],
      ['Render', 'render'],
    ],
  },
];
export const projects = [
  {
    name: 'Nextgen Campus',
    privateSource: true,
    image: '/kishore-media/images/project-1.webp',
    category: 'Education · Web application',
    description:
      'Education ERP modules for online admissions, lesson plan approvals, and subject-hour attendance.',
    tags: ['ERP', 'Web application'],
    features: ['Online admissions', 'Lesson plan approvals', 'Subject-hour attendance'],
  },
  {
    name: 'Church Presenter',
    sourceUrl: 'https://github.com/kishorels/lmk-chruch',
    image: '/kishore-media/images/church-service.webp',
    category: 'Presentation · Desktop',
    description:
      'Desktop presentation software for Bible verses, worship songs, media, external displays, and remote control.',
    tags: ['Desktop', 'External displays', 'Media'],
    features: [
      'Scripture and song presentation',
      'External display output',
      'Media and remote control',
    ],
  },
  {
    name: 'Music App',
    privateSource: true,
    image: '/kishore-media/images/project-4.webp',
    category: 'Audio · Android',
    description:
      'An Android music application bringing local playback, online streaming, media controls, and background audio together.',
    tags: ['Android', 'Audio streaming'],
    features: [
      'Local music playback',
      'Online streaming integration',
      'Background audio and media controls',
    ],
  },
  {
    name: 'ANU AI',
    image: '/kishore-media/images/project-5.webp',
    category: 'Artificial intelligence · Concept',
    description:
      'An experimental personal AI assistant concept combining voice interaction, automation, and mobile and desktop integration.',
    tags: ['Voice AI', 'Automation'],
    features: ['Voice interaction', 'Personal automation', 'Mobile and desktop integration'],
    status: 'Experimental concept',
  },
  {
    name: 'Runverse',
    sourceUrl: 'https://github.com/kishorels/lmsk_LifeRush',
    image: '/kishore-media/images/project-6.webp',
    category: 'Game development · 3D',
    description:
      'A 3D endless runner featuring interactive environments, obstacles, characters, and gameplay mechanics.',
    tags: ['3D', 'Game mechanics'],
    features: ['Interactive environments', 'Characters and obstacles', 'Endless runner gameplay'],
  },
  {
    name: 'RideMap',
    image: '/kishore-media/images/project-7.webp',
    category: 'Navigation · Mobile',
    description:
      'An experimental bike navigation application exploring GPS tracking, map interfaces, and connected devices.',
    tags: ['GPS', 'Maps', 'IoT'],
    features: ['GPS tracking', 'Bike navigation interfaces', 'Connected-device integration'],
    status: 'Experimental application',
  },
  {
    name: 'LiveOffice',
    image: '/kishore-media/images/project-8.webp',
    category: 'Visualization · 3D',
    description:
      'An interactive miniature 3D office visualization prototype with employee avatars, activity states, and customizable environments.',
    tags: ['3D visualization', 'Avatars'],
    features: ['Employee avatars', 'Activity states', 'Customizable office environments'],
    status: 'Prototype',
  },
  {
    name: 'Resume Analyzer & ATS',
    sourceUrl: 'https://github.com/kishorels/ai_analyzer',
    sourceLabel: 'Frontend Code',
    image: '/kishore-media/images/resume-ats.webp',
    category: 'Automation · Resume review',
    description:
      'An n8n workflow that reviews a resume alongside a job description and highlights relevant experience and missing keywords.',
    tags: ['n8n', 'Resume analysis', 'ATS'],
    features: ['Resume analysis', 'Job description comparison', 'ATS keyword review'],
  },
  {
    name: 'CIN Automation',
    privateSource: true,
    image: '/kishore-media/images/project-9.webp',
    category: 'Automation · Data',
    description:
      'An n8n workflow for automated ZIP extraction, data processing, validation, and JSON generation.',
    tags: ['n8n', 'JSON', 'Data processing'],
    features: ['ZIP extraction', 'Data processing and validation', 'JSON generation'],
  },
  {
    name: 'Hospital Appointments',
    image: '/kishore-media/images/hospital-appointments.webp',
    category: 'Healthcare · Web application',
    description: 'Explore hospitals, see which doctors practise at each location, and check appointment availability and visit details in one place.',
    tags: ['Hospital directory', 'Doctor availability', 'Appointments'],
    features: ['Browse hospitals and their doctor directories', 'View doctor and hospital details', 'Check available appointments and visit information'],
  },
];
export const experience = [
  {
    company: 'Artic9',
    startMonth: '2026-08',
    description: 'Design 3D websites, build full-stack features, and develop an app for the CRM.',
  },
  {
    company: 'Ordinal Technology',
    role: 'Junior Developer',
    startMonth: '2025-07',
    endMonth: '2026-07',
    description:
      'Developed web applications and ERP modules, built responsive interfaces, and integrated APIs for client-oriented projects.',
  },
];
export const achievements = [
  { name: 'MERN Stack Course', detail: 'Udemy', type: 'Course' },
  { name: 'AWS Course', detail: 'Completed', type: 'Course' },
  { name: 'React JS Hackathon 2.0', detail: 'Runner-up', type: 'Hackathon' },
];
