export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const coreStrengths = [
  'Full-Stack Development',
  'Backend Development',
  'RESTful APIs',
  'Database Design',
  'AI-Powered Applications',
  'Fintech Applications',
  'Manual Software Testing',
  'Problem Solving',
];

export const techStack = {
  Languages: ['C#', 'SQL', 'JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'],
  Backend: ['ASP.NET Core', 'ASP.NET Identity', 'Entity Framework Core', 'MVC', 'REST APIs', 'CRUD'],
  Frontend: ['React', 'Bootstrap', 'Responsive UI'],
  Databases: ['SQL Server', 'MySQL', 'Supabase', 'Relational Database Design'],
  'Testing & Quality': ['Manual Testing', 'Test Case Design', 'Boundary-Value Testing', 'Defect Logging', 'Debugging'],
  Tools: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'Postman'],
  AI: ['Claude API', 'AI-Powered Applications', 'API Integration'],
};

export const experience = [
  {
    role: 'Software Development Candidate (Digital Associate)',
    company: 'CAPACITI',
    date: 'August 2026 – Present',
    location: 'Cape Town, South Africa',
    current: true,
    bullets: [
      'Taking part in a software development training programme, building practical, industry-aligned projects.',
      'Working with peers on project delivery using professional development workflows, including Git and GitHub.',
      'Strengthening full-stack skills through hands-on coaching and mentorship from experienced developers.',
    ],
  },
  {
    role: 'AI Skills Acceleration Programme Participant',
    company: 'CAPACITI',
    date: '2026',
    location: 'Cape Town, South Africa',
    current: false,
    bullets: [
      'Completed an AI skills programme, including the Google AI Essentials certificate.',
      'Developed an AI-powered workplace productivity application.',
    ],
  },
];

export const projectCategories = ['All', 'AI', 'Fintech', 'Healthcare', 'Web Development', 'Testing'];

export const projects = [
  {
    id: 'mawethu-app',
    title: 'Mawethu Gym Access',
    category: 'Web Development',
    badge: 'Web Application',
    description:
      'Gym management web application built with ASP.NET Core MVC and SQLite, with a React and TypeScript front end for the public landing page and an optional staff face scanner. Includes member and staff sign-in, email password recovery, and consent-based face enrolment and check-in with encrypted templates, deployed with Docker on Render. It was also the system under test for my manual QA project.',
    tech: ['ASP.NET Core MVC', 'Entity Framework Core', 'SQLite', 'React', 'TypeScript', 'Docker'],
    live: 'https://mawethugymaccess.onrender.com/',
    github: 'https://github.com/kamvaMaq/MawethuGymAccess',
    image: '/projects/mawethu.jpg',
  },
  {
    id: 'mawethu-testing',
    title: 'Mawethu Gym Access — Manual Software Testing',
    category: 'Testing',
    badge: 'QA / Testing · Dec 2026',
    description:
      'Created a test plan, then designed and executed 16 manual test cases covering key workflows, including authentication and form validation. Applied positive, negative and boundary-value scenarios, recorded expected and actual results with screenshot evidence, and logged five defects with severity classification.',
    tech: ['Manual Testing', 'Test Case Design', 'Boundary-Value Testing', 'Defect Logging'],
    live: null,
    github: 'https://github.com/kamvaMaq/-manual-testing-deliverables-for-Mawethu-Gym-Access',
    image: '/projects/mawethu.jpg',
  },
  {
    id: 'kamvai',
    title: 'Kamvai',
    category: 'AI',
    badge: 'AI / SaaS',
    description:
      'South African AI content studio for generating and refining blog posts, emails, code and images, featuring multilingual support, voice input, usage limits and PayShap payment flows.',
    tech: ['React', 'TypeScript', 'tRPC', 'Drizzle ORM', 'AI'],
    live: 'https://kamvai-ai-2bfeyzjj.manus.space',
    github: 'https://github.com/kamvaMaq/kamvai-repaired',
    image: '/projects/kamvai.jpg',
  },
  {
    id: 'afripay',
    title: 'Afri-Pay Bridge',
    category: 'Fintech',
    badge: 'Fintech',
    description:
      'Fintech web application enabling PayPal-to-South African bank transfers with authentication, OTP verification, PIN authentication, currency conversion and transaction workflows.',
    tech: ['JavaScript', 'HTML', 'CSS', 'OAuth'],
    live: 'https://kamvaMaq.github.io/afri-pay-bridge',
    github: 'https://github.com/kamvaMaq/afri-pay-bridge',
    image: '/projects/afripay.jpg',
  },
  {
    id: 'healthops',
    title: 'HealthOps — Ward Management System',
    category: 'Healthcare',
    badge: 'Healthcare',
    description:
      'Healthcare ward management application supporting administration, patient management and patient-care workflows. Contributed the SQL Server schema, CRUD operations for patient and staff records with Entity Framework Core, role-based access with ASP.NET Identity, and REST APIs connecting frontend and backend.',
    tech: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQL Server', 'ASP.NET Identity'],
    live: 'https://soit-iis.mandela.ac.za/GRP-03-25',
    github: null,
    image: '/projects/healthops.jpg',
  },
  {
    id: 'capabuddy',
    title: 'CAPA-Buddy',
    category: 'AI',
    badge: 'AI / Support',
    description:
      "AI-powered FAQ assistant that answers recurring questions during an AI training programme and flags repeated questions for staff review and approval, so the knowledge base improves over time. Built collaboratively as part of a team project.",
    tech: ['React', 'Supabase', 'Claude API', 'SendGrid'],
    live: 'https://capa-buddy-ask.lovable.app',
    github: 'https://github.com/NatashaNjili/CAPA-Buddy',
    image: '/projects/capabuddy.jpg',
  },
  {
    id: 'sentimentiq',
    title: 'INNO-Tech SentimentIQ',
    category: 'AI',
    badge: 'AI / Analytics',
    description:
      'Browser-first customer feedback analytics workspace that imports reviews and documents, classifies sentiment, analyzes scripts and transcripts, and presents results through a Dashboard, Reviews explorer, and Reports view. Built collaboratively as part of a team project.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    live: 'https://sentimentiq-yjipty6u.manus.space',
    github: 'https://github.com/sibusisomakaula/INNO-Tech-SentimentIQ',
    image: '/projects/sentimentiq.jpg',
  },
  {
    id: 'taxguard',
    title: 'TaxGuard SA',
    category: 'Fintech',
    badge: 'Fintech / Tax',
    description:
      'AI-assisted system that stores tax-related documents and helps users prepare if SARS contacts them, with a South African personal and small-business tax companion that explains filing obligations and tracks PAYE against estimates.',
    tech: ['React', 'TypeScript', 'Supabase', 'AI'],
    live: 'https://tax-guardian-sa.lovable.app',
    github: 'https://github.com/kamvaMaq/taxguard-boost',
    image: '/projects/taxguard.jpg',
  },
  {
    id: 'verseforge',
    title: 'VerseForge',
    category: 'AI',
    badge: 'AI / Creative',
    description:
      "AI poetry platform supporting South Africa's 11 official languages, text-to-speech, Google authentication and subscription functionality.",
    tech: ['React', 'Supabase', 'Claude API', 'Resend'],
    live: 'https://forge-and-rhyme.lovable.app',
    github: 'https://github.com/kamvaMaq/forge-and-rhyme',
    image: '/projects/verseforge.jpg',
  },
];

export const certifications = [
  {
    title: 'Software Testing & Quality Assurance',
    issuer: '',
    date: 'December 2026',
    credentialFile: null,
  },
  {
    title: 'Software Development',
    issuer: 'Coursera',
    date: 'October 2026',
    credentialFile: null,
  },
  {
    title: 'Southern Africa – Netherlands Cyber Security School (SANCS)',
    issuer: 'Stellenbosch University / The Hague Centre for Strategic Studies',
    date: 'April 2026',
    credentialFile: '/SANCS_Certificate_of_Participation.pdf',
  },
  {
    title: 'Professional Development',
    issuer: 'Coursera',
    date: 'September 2026',
    credentialFile: null,
  },
  {
    title: 'Google AI Essentials Specialization',
    issuer: 'Google',
    date: 'August 2026',
    credentialFile: null,
  },
  {
    title: 'Artificial Intelligence Bootcamp (AI)',
    issuer: 'Coursera',
    date: 'August 2026',
    credentialFile: null,
  },
  {
    title: 'CCNAv7: Introduction to Networks',
    issuer: 'Cisco',
    date: '2023',
    credentialFile: null,
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    date: '2022',
    credentialFile: null,
  },
];

export const stats = [
  { value: '2026', label: 'Graduate' },
  { value: `${projects.length}+`, label: 'Featured Projects' },
  { value: `${certifications.length}+`, label: 'Certifications' },
  { value: 'Full-Stack', label: 'Development' },
];

export const education = {
  degree: 'National Diploma in Information Technology',
  institution: 'Nelson Mandela University',
  date: 'Graduated April 2026',
  specialization: 'Software Development',
  coursework: [
    'Database Programming',
    'ASP.NET Core',
    'Entity Framework',
    'React',
    'Information Systems',
    'Software Development Life Cycle (SDLC)',
    'Cybersecurity',
    'Networking',
  ],
};

export const valueProps = [
  {
    number: '01',
    title: 'Problem Solving',
    description: 'Approaching technical challenges with structured thinking and practical solutions.',
  },
  {
    number: '02',
    title: 'Full-Stack Development',
    description: 'Building complete applications across frontend, backend and database layers.',
  },
  {
    number: '03',
    title: 'AI & Innovation',
    description: 'Exploring practical ways to integrate AI into useful software products.',
  },
  {
    number: '04',
    title: 'Continuous Learning',
    description: 'Constantly developing my technical and professional capabilities.',
  },
];

export const contact = {
  email: 'kmaqinana08@gmail.com',
  phone: '+27 73 913 4658',
  location: 'Cape Town, South Africa',
  linkedin: 'https://www.linkedin.com/in/kamva-maqinana-977933378/',
  github: 'https://github.com/kamvaMaq',
};
