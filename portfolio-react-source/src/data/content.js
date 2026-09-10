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
  'Software Architecture',
  'Problem Solving',
];

export const techStack = {
  Languages: ['C#', 'JavaScript', 'TypeScript', 'SQL', 'Python', 'HTML', 'CSS'],
  Backend: ['ASP.NET Core', 'Entity Framework Core', 'REST APIs', 'Node.js', 'Express', 'tRPC'],
  Frontend: ['React', 'Bootstrap', 'Responsive UI'],
  Databases: ['SQL Server', 'Supabase', 'MySQL'],
  Tools: ['Git', 'GitHub', 'Swagger/OpenAPI'],
  AI: ['Claude API', 'AI-Powered Applications', 'Generative AI', 'AI Assistants'],
};

export const experience = [
  {
    role: 'Candidate — Software Development',
    company: 'CAPACITI',
    date: 'August 2026 – Present',
    location: 'Cape Town, South Africa',
    current: true,
    description:
      "Participating in CAPACITI's software development programme, building practical industry-aligned projects while strengthening full-stack development skills through hands-on coaching, mentorship and project-based learning.",
  },
];

export const projectCategories = ['All', 'AI', 'Fintech', 'Healthcare', 'Web Development'];

export const projects = [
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
    title: 'HealthOps',
    category: 'Healthcare',
    badge: 'Healthcare',
    description:
      'Healthcare operations platform built with ASP.NET Core and React for booking appointments, managing patients, and tracking healthcare operations, backed by a SQL Server database and RESTful APIs.',
    tech: ['C#', 'ASP.NET Core', 'React', 'SQL Server', 'Entity Framework'],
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
      "AI-powered FAQ assistant designed to answer recurring questions during an AI training programme and route unanswered questions to staff. Built collaboratively as part of a team project.",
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
      'South African personal and small-business tax companion that explains filing obligations, tracks monthly PAYE against estimates, and helps side-hustlers and small business owners build an evidence-backed bookkeeping record ready for SARS.',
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
