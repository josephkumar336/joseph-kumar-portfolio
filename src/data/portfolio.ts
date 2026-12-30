export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'Gen AI' | 'Automation & EdTech' | 'Web & App';
  tag: string;
  status: 'Internship Project' | 'Concept · Planned' | 'Team Project' | 'In Progress · Prototype';
  statusTone: 'built' | 'progress' | 'concept';
  description: string;
  featuresLabel: string;
  features: string[];
  techStack: string[];
  visualType:
    | 'compliance'
    | 'examiq'
    | 'hiresmart'
    | 'teacher'
    | 'worship'
    | 'cropconnect'
    | 'drishya';
  accent: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Professional' | 'Research Internship' | 'Virtual Internship';
  summary: string;
  projectTitle?: string;
  pointsLabel: string;
  points: string[];
  technologies?: string[];
  note?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  details: string[];
  highlight?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
  tag: string;
  accent: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  badge: string;
}

/**
 * Editable profile links & contact details.
 * Leave values empty ("") until you are ready to publish your real URLs/email.
 */
export const PROFILE = {
  name: 'Joseph Kumar',
  firstName: 'JOSEPH',
  lastName: 'KUMAR',
  headlineRoles: 'GEN AI DEVELOPER | AI ENGINEER | AUTOMATION ENTHUSIAST',
  shortRole: 'Generative AI Developer',
  heroStatement: 'Building intelligent solutions that solve real-world problems.',
  heroIntro:
    "I'm Joseph Kumar, an aspiring Generative AI Developer passionate about Artificial Intelligence, Large Language Models, intelligent automation, and building practical AI-powered applications. I combine engineering thinking with AI technologies to transform complex problems into smart, scalable solutions.",
  availabilityLine: 'Based in India | Open to Opportunities | Always Learning & Building',
  location: 'India',
  // Real verified contact details
  email: 'josephkumar9100@gmail.com',
  githubUrl: 'https://github.com/josephkumar336',
  linkedinUrl: 'https://www.linkedin.com/in/josephkumar-dev/',
  linkedinLabel: 'Joseph Kumar',
  resumeUrl: '/Joseph_Kumar_Resume.pdf',
  // Portrait images stored in /public/images/
  heroPortrait: '/images/joseph-hero-cutout.png',
  aboutPortrait: '/images/joseph-hero-suit.jpg',
  fallbackPortrait: '/images/joseph-hero-suit.jpg',
};

export const HERO_STATS = [
  { value: '8.5', label: 'B.Tech CGPA (Distinction)' },
  { value: '7', label: 'Projects & AI Concepts' },
  { value: '2', label: 'Research & Virtual Internships' },
  { value: '100%', label: 'SSC Score' },
];

export const ABOUT = {
  heading: 'Beyond Engineering. Into Intelligence.',
  paragraphs: [
    'I am a technology enthusiast with an academic background in Mechanical Engineering and a minor specialization in Artificial Intelligence and Machine Learning.',
    'My journey started with engineering fundamentals and gradually evolved into software development, Artificial Intelligence, Generative AI, and automation.',
    'I enjoy experimenting with emerging technologies and developing applications that make everyday processes smarter, faster, and more efficient.',
  ],
  focusAreas: [
    'Generative AI and Large Language Models',
    'Python and AI-powered application development',
    'Retrieval-Augmented Generation (RAG)',
    'LangChain and vector databases',
    'AI agents and workflow automation',
    'SQL, data processing and backend fundamentals',
  ],
  philosophy: "Don't just learn technology. Build something meaningful with it.",
  quickFacts: [
    { label: 'Degree', value: 'B.Tech — Mechanical Engineering' },
    { label: 'Minor', value: 'Artificial Intelligence & Machine Learning' },
    { label: 'College', value: 'CMR College of Engineering & Technology' },
    { label: 'CGPA', value: '8.5 · First Class with Distinction' },
    { label: 'Recognition', value: 'Best Outgoing Student Award (Mech)' },
    { label: 'Current Role', value: 'Assistant System Engineer Trainee, TCS' },
    { label: 'Based in', value: 'India' },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'CMR College of Engineering & Technology',
    degree: 'B.Tech — Mechanical Engineering',
    highlight: 'Best Outgoing Student Award',
    details: [
      'Minor Specialization: Artificial Intelligence and Machine Learning',
      'Academic Achievement: First Class with Distinction',
      'CGPA: 8.5 (as per latest shared academic update)',
      'Recognition: Mechanical Engineering — Best Outgoing Student Award',
    ],
  },
  {
    institution: 'SPR Junior College',
    degree: 'Intermediate — MPC',
    details: ['Stream: Mathematics, Physics & Chemistry (MPC)', 'Percentage: 78.2%'],
  },
  {
    institution: 'ZPHS Shamirpet',
    degree: 'Secondary School Certificate (SSC)',
    highlight: '100% Score',
    details: ['Percentage: 100%'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tcs',
    role: 'Assistant System Engineer Trainee',
    organization: 'Tata Consultancy Services (TCS)',
    period: 'July 2026 – Present',
    type: 'Professional',
    summary:
      'Working in a professional IT services environment, gaining exposure to enterprise technology, business processes, data validation and corporate development practices.',
    pointsLabel: 'Current focus areas',
    points: [
      'Enterprise technology and business process understanding',
      'Data validation and quality improvement',
      'Process automation and problem-solving',
      'Exploring AI-assisted productivity and automation',
    ],
    note: 'These represent active professional focus areas rather than claims of independently delivered production systems.',
  },
  {
    id: 'mceme',
    role: 'Engineering Intern',
    organization: 'MCEME — Indian Army',
    period: 'March 2025 – July 2025',
    type: 'Research Internship',
    projectTitle: 'Neutron Activation-Based Landmine Detection System',
    summary:
      'Collaborated within a multidisciplinary team of 10 engineering interns on applied detection concepts combining physics, instrumentation, and engineering design.',
    pointsLabel: 'Key exposure',
    points: [
      'Worked as part of a multidisciplinary team of 10 engineering interns',
      'Explored neutron activation-based detection concepts',
      'Gained exposure to Am-Be sources and HPGe detector systems',
      'Worked with Arduino-based components and CATIA',
    ],
    technologies: ['Arduino', 'CATIA', 'HPGe Detector Systems', 'Engineering Research'],
  },
  {
    id: 'infosys',
    role: 'Virtual Intern — Batch 6.0',
    organization: 'Infosys Springboard',
    period: 'Virtual Internship 6.0',
    type: 'Virtual Internship',
    projectTitle: 'AI-Powered Regulatory Compliance Checker for Contracts',
    summary:
      'Explored end-to-end Generative AI application workflows for analyzing legal contracts and surfacing regulatory compliance risks.',
    pointsLabel: 'Project focus',
    points: [
      'AI-powered contract analysis',
      'Regulatory compliance checking',
      'Risk identification for GDPR and DPDPA',
      'Clause analysis and PDF highlighting',
      'CSV-based compliance reporting',
    ],
    technologies: ['Python', 'LangChain', 'Groq Llama 3.3 70B', 'FAISS', 'Streamlit'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'compliance-checker',
    number: '01',
    title: 'AI-Powered Regulatory Compliance Checker',
    subtitle: 'AI / Generative AI',
    category: 'Gen AI',
    tag: 'RAG · NLP',
    status: 'Internship Project',
    statusTone: 'built',
    description:
      'An intelligent contract analysis platform designed to identify regulatory risks and simplify compliance checking against GDPR and DPDPA frameworks.',
    featuresLabel: 'Key features',
    features: [
      'PDF contract analysis',
      'AI-based clause identification',
      'Regulatory risk detection (GDPR & DPDPA)',
      'PDF highlighting',
      'CSV compliance reports',
    ],
    techStack: ['Python', 'LangChain', 'Groq Llama 3.3 70B', 'FAISS', 'Streamlit'],
    visualType: 'compliance',
    accent: '#FF3B30',
  },
  {
    id: 'examiq',
    number: '02',
    title: 'ExamIQ — AI-Powered Examination Platform',
    subtitle: 'AI / EdTech',
    category: 'Automation & EdTech',
    tag: 'EdTech · RAG',
    status: 'Concept · Planned',
    statusTone: 'concept',
    description:
      'An intelligent examination platform designed to provide customized assessments and AI-powered learning recommendations tailored to syllabi.',
    featuresLabel: 'Planned features',
    features: [
      'AI question generation',
      'Custom examination creation',
      'Timed assessments',
      'Adaptive testing',
      'AI-based performance recommendations',
      'PDF and syllabus-based RAG',
    ],
    techStack: ['Generative AI', 'RAG', 'PDF Processing', 'Adaptive Testing'],
    visualType: 'examiq',
    accent: '#FF6B35',
  },
  {
    id: 'hiresmart',
    number: '03',
    title: 'HireSmart AI — Recruitment Automation',
    subtitle: 'AI / Automation',
    category: 'Automation & EdTech',
    tag: 'Workflow AI',
    status: 'Concept · Planned',
    statusTone: 'concept',
    description:
      'An AI-powered recruitment assistant designed to simplify hiring workflows for HR teams and recruitment agencies.',
    featuresLabel: 'Planned features',
    features: [
      'Resume screening',
      'Job description matching',
      'Candidate skill-gap analysis',
      'Candidate ranking',
      'Application management',
      'Automated recruitment workflows',
    ],
    techStack: ['LLMs', 'Automation Workflows', 'NLP Matching', 'Screening'],
    visualType: 'hiresmart',
    accent: '#FF453A',
  },
  {
    id: 'ai-virtual-teacher',
    number: '04',
    title: 'AI Virtual Teacher',
    subtitle: 'AI / Education',
    category: 'Gen AI',
    tag: 'AI Avatars',
    status: 'Concept · Planned',
    statusTone: 'concept',
    description:
      'An AI-powered virtual teaching platform designed for schools, colleges and training institutes with localized curriculum support.',
    featuresLabel: 'Planned features',
    features: [
      'AI virtual human teachers',
      'Male and female teacher avatars',
      'Natural Indian English voice',
      'Telangana State Board curriculum',
      'Interactive classroom teaching',
      'AI-based student learning support',
    ],
    techStack: ['Conversational AI', 'Voice Synthesis', 'Avatar Systems', 'RAG'],
    visualType: 'teacher',
    accent: '#FF6B35',
  },
  {
    id: 'worshipflow',
    number: '05',
    title: 'WorshipFlow AI',
    subtitle: 'AI / Music Technology',
    category: 'Gen AI',
    tag: 'Audio AI',
    status: 'Concept · Planned',
    statusTone: 'concept',
    description:
      'An intelligent worship music assistance platform designed to support church music teams during preparation and live worship.',
    featuresLabel: 'Planned features',
    features: [
      'AI-assisted background music',
      'Instrument mixing',
      'Tempo and key control',
      'Worship atmosphere selection',
      'Live music control',
    ],
    techStack: ['Audio AI', 'Mixing Controls', 'Tempo & Key Engine'],
    visualType: 'worship',
    accent: '#FF5A36',
  },
  {
    id: 'cropconnect',
    number: '06',
    title: 'CropConnect',
    subtitle: 'Web Development',
    category: 'Web & App',
    tag: 'Team Build',
    status: 'Team Project',
    statusTone: 'built',
    description:
      'A collaborative agricultural platform connecting stakeholders through an accessible digital interface built by a four-member team.',
    featuresLabel: 'Role & highlights',
    features: [
      'Worked on frontend development',
      'Used Firebase for backend services',
      'Collaborated with a four-member team',
    ],
    techStack: ['HTML / CSS / JS', 'Firebase', 'Frontend Development'],
    visualType: 'cropconnect',
    accent: '#FF3B30',
  },
  {
    id: 'ilp-drishya',
    number: '07',
    title: 'ILP Drishya',
    subtitle: 'Application Development',
    category: 'Web & App',
    tag: 'Geo · Full-Stack',
    status: 'In Progress · Prototype',
    statusTone: 'progress',
    description:
      'An application focused on connecting vendors with fulfilment centres, combining geospatial data and prototype interfaces.',
    featuresLabel: 'Technology exposure',
    features: [
      'Vendor-to-fulfilment centre coordination workflow',
      'Geospatial exploration with PostgreSQL & PostGIS',
      'Interactive Streamlit prototype exploration',
    ],
    techStack: ['React', 'Spring Boot', 'PostgreSQL', 'PostGIS', 'Streamlit'],
    visualType: 'drishya',
    accent: '#FF6B35',
  },
];

export const HIGHLIGHT_STRIP = [
  { metric: 'GDPR+DPDPA', label: 'Compliance Focus', note: 'Infosys Springboard contract analyzer' },
  { metric: '70B', label: 'Groq Llama 3.3', note: 'Fast LLM inference explored with LangChain' },
  { metric: '10', label: 'Interns Team', note: 'Multidisciplinary MCEME Indian Army research' },
  { metric: '7', label: 'AI & Web Builds', note: 'Including internship work & active concepts' },
  { metric: '8.5', label: 'B.Tech CGPA', note: 'First Class with Distinction · CMRCET' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    description: 'Core languages used for problem-solving, scripting, and data querying.',
    items: ['Python', 'C', 'SQL'],
    tag: 'core',
    accent: '#FF3B30',
  },
  {
    category: 'Generative AI',
    description: 'Applied workflows for building retrieval-augmented and LLM-powered apps.',
    items: ['LLMs', 'RAG', 'LangChain'],
    tag: 'focus',
    accent: '#FF6B35',
  },
  {
    category: 'AI Models',
    description: 'High-speed inference platforms and open-weight foundation models explored.',
    items: ['Groq', 'Llama'],
    tag: 'llm',
    accent: '#FF3B30',
  },
  {
    category: 'Vector Database',
    description: 'Semantic indexing and similarity search for document-grounded answers.',
    items: ['FAISS'],
    tag: 'search',
    accent: '#FF6B35',
  },
  {
    category: 'Frontend',
    description: 'Interfaces built across academic, collaborative, and portfolio projects.',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
    tag: 'ui',
    accent: '#FF3B30',
  },
  {
    category: 'Backend / Tools',
    description: 'Rapid app prototyping and cloud-backed data services.',
    items: ['Firebase', 'Streamlit'],
    tag: 'apps',
    accent: '#FF6B35',
  },
  {
    category: 'Development Tools',
    description: 'Daily environments for coding, version control, and mobile exploration.',
    items: ['VS Code', 'GitHub', 'Android Studio'],
    tag: 'tools',
    accent: '#FF3B30',
  },
  {
    category: 'Other',
    description: 'Mechanical engineering design foundation and CAD modeling exposure.',
    items: ['CATIA', 'Engineering Design'],
    tag: 'cad',
    accent: '#FF6B35',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Best Outgoing Student Award',
    detail: 'Mechanical Engineering — CMR College of Engineering & Technology (CMRCET).',
    tag: 'Recognition',
  },
  {
    title: 'First Class with Distinction',
    detail: 'Awarded in B.Tech Mechanical Engineering with AI & ML Minor (CGPA 8.5).',
    tag: 'Academic',
  },
  {
    title: '100% in SSC',
    detail: 'Achieved a perfect score in Secondary School Certificate at ZPHS Shamirpet.',
    tag: 'Milestone',
  },
  {
    title: 'Infosys Springboard 6.0',
    detail: 'Completed Virtual Internship 6.0 focusing on AI-powered contract compliance.',
    tag: 'Internship',
  },
  {
    title: 'MCEME Research Internship',
    detail: 'Participated in multidisciplinary engineering research with the Indian Army.',
    tag: 'Research',
  },
  {
    title: 'AI Application Exploration',
    detail: 'Developed and explored multiple AI-powered application concepts across domains.',
    tag: 'Builder',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2022',
    title: 'Academic foundation',
    description:
      'Started the engineering journey and developed a foundation in technical problem-solving.',
    badge: 'Start',
  },
  {
    year: '2023–2024',
    title: 'Engineering & exploration',
    description:
      'Developed engineering knowledge and explored software and emerging technology.',
    badge: 'Explore',
  },
  {
    year: '2025',
    title: 'Practical project experience',
    description:
      'MCEME internship, engineering research, and AI-focused project development.',
    badge: 'Research',
  },
  {
    year: '2025–2026',
    title: 'AI development journey',
    description:
      'Worked on AI-powered compliance checking and explored Generative AI applications.',
    badge: 'Gen AI',
  },
  {
    year: '2026',
    title: 'Professional journey',
    description:
      'Started working at Tata Consultancy Services while continuing to develop AI and software engineering skills.',
    badge: 'Now',
  },
];

export const EXPLORING_TOPICS = [
  {
    title: 'Generative AI applications',
    note: 'Turning language models into reliable, domain-useful tools.',
  },
  {
    title: 'AI agents & multi-agent systems',
    note: 'Structured tool-using workflows that plan, verify, and execute tasks.',
  },
  {
    title: 'Business process automation',
    note: 'Reducing repetitive manual steps through smart pipelines.',
  },
  {
    title: 'Enterprise AI solutions',
    note: 'Practical, compliant, and scalable AI adoption for organizations.',
  },
  {
    title: 'RAG-based knowledge assistants',
    note: 'Grounded question answering over documents and internal knowledge.',
  },
  {
    title: 'AI-powered SaaS products',
    note: 'End-to-end product thinking from problem discovery to user interface.',
  },
];

export const TECH_MARQUEE = [
  'PYTHON',
  'LANGCHAIN',
  'GROQ',
  'LLAMA 3.3',
  'FAISS',
  'RAG',
  'STREAMLIT',
  'REACT',
  'SQL',
  'FIREBASE',
  'POSTGRESQL',
  'POSTGIS',
  'AI AGENTS',
  'CATIA',
];
