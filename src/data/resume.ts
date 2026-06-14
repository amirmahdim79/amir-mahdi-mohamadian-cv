export interface ExperienceItem {
  role: string
  org: string
  context?: string
  period: string
  stack: string[]
  highlights: string[]
}

export interface Project {
  name: string
  tech: string[]
  description: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  degree: string
  school: string
  period: string
  note?: string
}

export interface TeachingItem {
  role: string
  org: string
  period: string
  description: string
}

export interface Credential {
  title: string
  meta: string
}

export interface Language {
  name: string
  level: string
}

export const personal = {
  name: 'Amir Mahdi Mohamadian',
  role: 'Senior Software Engineer',
  location: 'Tehran, Iran',
  summary:
    'Senior software engineer with 6+ years building production web applications, now focused on applied-AI platforms — multi-agent RAG systems, LLM data pipelines, and the infrastructure behind them. Comfortable across the stack and as a technical lead: mentoring teams, designing scalable architectures, and taking products from zero to production.',
}

export const contact = {
  email: 'amirmahdi.mohamadian79@gmail.com',
  phone: '+98 991 237 7345',
  website: 'https://amirmahdim79.github.io',
  github: 'https://github.com/amirmahdim79',
  linkedin: 'https://www.linkedin.com/in/amir-mahdi-mohamadian-b8a3ba22a',
}

export const languages: Language[] = [
  { name: 'Persian', level: 'Native' },
  { name: 'English', level: 'IELTS 7.5' },
]

export const experience: ExperienceItem[] = [
  {
    role: 'Senior Full-stack Developer',
    org: 'Simorq AI',
    context: 'AI-driven applications',
    period: 'Oct 2024 — Present',
    stack: ['FastAPI', 'Next.js', 'Weaviate', 'PostgreSQL', 'Redis', 'Docker', 'Traefik'],
    highlights: [
      'Built production AI assistants across legal, battery-research, and finance domains — multi-agent RAG (OCR, semantic chunking, embeddings, and hybrid BM25 + vector search) with citation tracking and Persian/Farsi support.',
      'Built Kara, a no-code workflow-orchestration platform that lets admins design AI workflows visually and embed them into source apps through a typed SDK.',
      'Authored shared internal packages — auth, multi-provider LLM with fallback, RAG, file storage, and citations — consumed across services.',
      'Stood up production infrastructure: Traefik reverse proxy with SSL, multi-server deployments, and an uptime, metrics, and log observability stack.',
    ],
  },
  {
    role: 'Co-Founder & Technical Team Lead',
    org: 'Teamyab',
    context: 'Smart job-finding & hiring platform',
    period: 'Apr 2022 — 2024',
    stack: ['JavaScript', 'React', 'Next.js', 'Node.js', 'Redux', 'MongoDB', 'CI/CD'],
    highlights: [
      'Mentored and oversaw a team of six developers; ran sprint planning and code-review sessions.',
      'Built Teamyab V1 (React) and V2 (Next.js) on an engineered, maintainable architecture.',
      'Introduced AI-powered features and personalized growth roadmaps for the team.',
    ],
  },
  {
    role: 'Senior Front-End Engineer',
    org: 'Shopino',
    context: 'Instagram product search engine',
    period: '2023',
    stack: ['TypeScript', 'Svelte', 'SvelteKit', 'SASS'],
    highlights: [
      'Learned Svelte and SvelteKit from scratch to meet product requirements.',
      'Rewrote the application for better quality and performance, and shipped new features.',
    ],
  },
  {
    role: 'Front-End Engineer',
    org: 'Digikala',
    context: 'Largest e-commerce & tech company in Iran',
    period: 'Sep 2022 — Mar 2023',
    stack: ['JavaScript', 'TypeScript', 'React', 'Redux', 'Tailwind', 'SASS'],
    highlights: [
      'Built features across product lines, notably the Delivery & Fulfillment Center.',
      'Developed new pages and features for Digikala Printer Tools V2 and V3.',
      'Contributed to code reviews and cross-functional collaboration.',
    ],
  },
  {
    role: 'Freelance Front-End Engineer',
    org: 'Baamtest',
    context: 'Online tests & assessments',
    period: 'Oct 2021 — May 2022',
    stack: ['JavaScript', 'React', 'Git'],
    highlights: [
      'Improved code quality, performance, and readability across the codebase.',
      'Developed and maintained new features, and tested the app for bugs and security issues.',
    ],
  },
  {
    role: 'Junior Front-End Engineer',
    org: 'Ganje',
    context: 'Smart lockers',
    period: 'Aug 2020 — Mar 2021',
    stack: ['jQuery', 'React', 'SASS', 'Bootstrap', 'Django'],
    highlights: [
      'Developed and maintained features; improved performance and readability.',
      'Learned Django to better understand the back end, and built a jQuery admin panel from scratch.',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'DashNotes',
    tech: ['Next.js', 'NestJS', 'PostgreSQL'],
    description: 'A developer-style daily task tracker, built as a PWA.',
  },
  {
    name: 'BroBank',
    tech: ['Next.js', 'PostgreSQL'],
    description: 'Personal-finance PWA that tracks expenses, income, and investments with real-time stats.',
  },
  {
    name: 'QToppia',
    tech: ['React', 'Node.js', 'GPT-3.5'],
    description: 'Turns everyday objects into interactive experiences, using QR codes as the interface.',
  },
  {
    name: 'QGames',
    tech: ['React', 'Node.js', 'Recommender'],
    description: 'Personalized board-game recommendations for game cafés, based on play history.',
  },
  {
    name: 'WITE',
    tech: ['JavaScript', 'GPT-3.5'],
    description: 'Live debugging tool for React and Node apps that streamlined the development workflow.',
  },
  {
    name: 'IEMDB',
    tech: ['Java Spring', 'React'],
    description: 'IMDb-style movie database with wishlists, CI/CD, JDBC, and GitHub OAuth (team of two).',
  },
]

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Svelte / Kit', 'Redux', 'Zustand', 'TypeScript', 'Vite', 'SASS', 'Tailwind', 'MUI'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'Express', 'FastAPI', 'Django', 'Flask', 'Pydantic', 'Celery', 'Prefect', 'REST', 'GraphQL', 'WebSockets'],
  },
  {
    category: 'AI & LLM',
    items: ['RAG', 'Multi-agent systems', 'LlamaIndex', 'OpenAI', 'Gemini', 'Weaviate', 'Embeddings', 'Hybrid search', 'NumPy', 'Pandas', 'scikit-learn', 'TensorFlow'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch', 'Weaviate', 'Kafka', 'Prisma', 'Supabase'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Traefik', 'Nginx', 'CI/CD', 'GitHub Actions', 'Git', 'pnpm', 'Turbo', 'MinIO / S3'],
  },
  {
    category: 'Languages',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Design',
    items: ['Figma', 'Photoshop', 'Illustrator', 'UI / UX'],
  },
]

export const education: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Engineering',
    school: 'University of Tehran',
    period: '2018 — 2024',
    note: 'GPA 15.58/20 · Thesis 20/20',
  },
  {
    degree: 'Diploma, Mathematics & Physics',
    school: 'Tehran',
    period: '2014 — 2018',
  },
]

export const teaching: TeachingItem[] = [
  {
    role: 'Front-End Instructor & Supervisor',
    org: 'University of Tehran ACM · Summer of Code',
    period: 'Jul 2022 — Oct 2023',
    description: 'Taught HTML, CSS, JavaScript, React, and software-architecture principles to 16 students across two summers.',
  },
  {
    role: 'Teaching Assistant',
    org: 'University of Tehran',
    period: '2021 — Present',
    description: 'Internet Engineering and Technical English — designed and graded projects and ran support sessions.',
  },
  {
    role: 'Undergraduate Thesis · ILAB',
    org: 'Supervisor: Prof. F. Taghiyareh',
    period: 'Apr 2023 — 2024',
    description: 'Built an AI-assisted research-lab management and student-supervision platform with a team of two. Grade 20/20; Best Undergraduate Project Award.',
  },
]

export const certifications: Credential[] = [
  { title: 'Supervised Machine Learning', meta: 'Andrew Ng · Stanford / Coursera' },
  { title: 'Advanced Learning Algorithms', meta: 'Andrew Ng · Stanford / Coursera' },
  { title: 'Introduction to Statistics', meta: 'Stanford · Coursera' },
  { title: 'Google UX Design', meta: 'Google · Coursera' },
  { title: 'CEH & Computer Networks', meta: 'Maktabkhooneh · 2025' },
]

export const honors: Credential[] = [
  { title: 'Best Undergraduate Project', meta: 'UT Thesis Project Day · 2024' },
  { title: 'ACM Student Chapter', meta: 'Member · 2020 — 2022' },
]
