export type Project = {
  title: string;
  description: string;
  year: string;
  tags: string[];
  repo: string;
  demo?: string;
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: 'Rahmat Aditya Qudaedah',
  role: 'Software Engineer · Frontend Engineer',
  location: 'Jakarta, Indonesia · open to relocate',
  email: 'adityaqudaedah@gmail.com',
  phoneHref: 'tel:+6285973162728',
  phoneLabel: '+62 859-7316-2728',
  linkedin: 'https://www.linkedin.com/in/rahmatadityaqudaedah',
  cvUrl: '/rahmat-aditya-qudaedah-cv.pdf',
  github: ['https://github.com/adityaqudaedah', 'https://github.com/rahmat-jawasoft'],
  summary:
    "I'm a frontend-focused software engineer with 5+ years building React and Next.js products — from micro-frontends and data-heavy dashboards to SSO and supply-chain tools. I care about maintainable code and measurable UI improvements.",
  stats: ['5+ years experience', '7 featured projects', '2 GitHub profiles'],
  statItems: [
    { value: '5+', label: 'Years experience' },
    { value: '7', label: 'Featured projects' },
    { value: '2', label: 'GitHub profiles' }
  ]
};

export const education = {
  school: 'Universitas Gunadarma',
  degree: 'Bachelor of Computer Science',
  period: 'Aug 2018 – Sep 2022',
  gpa: '3.77 / 4.0',
  coursework: ['Algorithms', 'Data Structures', 'Object-Oriented Programming', 'Database', 'Operating Systems', 'Networking']
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Go', 'Java', 'SQL', 'GraphQL']
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js 13/14/15', 'HTML', 'CSS', 'Tailwind CSS', 'Ant Design', 'MUI', 'React Query', 'React Hook Form', 'Redux Toolkit']
  },
  {
    label: 'Backend & Data',
    items: ['Node.js', 'Go', 'CockroachDB', 'MongoDB', 'Supabase', 'Firebase', 'Apollo Client']
  },
  {
    label: 'Tools & Practices',
    items: ['Docker', 'Git', 'Webpack / CRACO', 'Keycloak', 'JWT', 'Zod', 'Axios', 'Postman', 'Thunder Client', 'Swagger / OpenAPI', 'JIRA', 'TestLink']
  }
];

export const experiences: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'JawaSoft',
    location: 'Jakarta, ID',
    period: 'Mar 2025 – Present',
    bullets: [
      'Implemented realtime Chat with My Shipmates for the TWS Member App and fixed Notebook new-message sending.',
      'Built the core UGC reporting and moderation system, People Search for Find Friends and the Profile “Today” Meal Card for Makan.',
      'Fixed the Enhanced/Notebook skin revert and reunion notifications, and added the ROH Return-to-App button in TWS.',
      'Migrated the TWS app repository from CodeCommit to GitHub, preserving the full commit history.',
      'Migrated the blog to the main GTM/GA4 property with CTA/promo events, signup key events and a GA4 funnel.'
    ]
  },
  {
    role: 'React Js Developer',
    company: 'PT. Electronic Data Interchange Indonesia',
    location: 'Jakarta, ID',
    period: 'Jul 2023 – Dec 2024',
    bullets: [
      'Implemented a micro-frontend architecture for existing modules by overriding Create React App with CRACO and Webpack.',
      'Improved and enhanced the export/import management app with React, Redux and Ant Design.',
      'Reduced 6,000+ lines of code by re-engineering components into React functional components.'
    ]
  },
  {
    role: 'Web Developer',
    company: 'PT. Semai Raya International',
    location: 'Jakarta, ID',
    period: 'Jun 2022 – Jun 2023',
    bullets: [
      "Built Semai ADIS, used by one of Indonesia's largest palm-oil companies to monitor CPO and PKO supply chains across 8 mills in East and Central Kalimantan.",
      'Delivered two dashboards in one month with histograms, pie charts, bar charts and complex filtering.',
      'Implemented Mapbox tracking to monitor delivery activity across 100+ trucks using live coordinates.',
      'Integrated Keycloak SSO through both the REST API and Keycloak JS.'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'PT. Mayar Kernel Supernova',
    location: 'Bandung, ID',
    period: 'Dec 2021 – Jun 2022',
    bullets: [
      'Built a payment and product-management platform used by 1,000+ digital creators with React, GraphQL and Apollo Client.',
      'Designed SQL joins over CockroachDB to power complex relational data in user dashboards.',
      'Improved the GraphQL playground by migrating it to React functional components.'
    ]
  },
  {
    role: 'Course Instructor',
    company: 'Lembaga Pengembangan Komputerisasi Universitas Gunadarma',
    location: 'Depok, ID',
    period: 'Sep 2020 – Sep 2022',
    bullets: [
      'Guided and taught 30+ students from basic to intermediate levels in MySQL, Oracle and Microsoft SQL Server.',
      'Graded student assignments and exams.'
    ]
  }
];

export const projects: Project[] = [
  {
    title: 'Makan',
    description:
      'Public web for Makan, a food diary that helps people decide what to order. Live at makanofficial.com with English and Indonesian pages, live Firestore aggregates and public Eat-or-Yeet standings.',
    year: '2026',
    tags: ['Next.js 16', 'React 19', 'next-intl', 'Firebase', 'Tailwind'],
    repo: 'https://github.com/jawasoft-services/makan-web',
    demo: 'https://www.makanofficial.com'
  },
  {
    title: 'dkriuk-apps',
    description:
      'Side project — an offline-first POS and finance PWA for a fried-chicken stall. Dexie/IndexedDB is the source of truth, with two-way Supabase sync (push queue and pull on refresh), store accounts with password recovery and device switching, PIN lock, backups, CSV export and WhatsApp receipts. Menus and stock are grouped by category with gram-level units; Indonesian UI, strict TypeScript, tested and ready for Cloudflare Pages.',
    year: '2026',
    tags: ['Side project', 'React 19', 'TypeScript', 'Supabase', 'Dexie'],
    repo: 'https://github.com/rahmat-jawasoft/dkriuk-apps'
  },
  {
    title: 'pokemon-awesome',
    description:
      'A Pokédex-style web app showing types, sprites, abilities, base stats and moves. Includes authentication state via React Context with localStorage persistence.',
    year: '2025',
    tags: ['Next.js 15', 'TypeScript', 'React Query', 'PokeAPI', 'Tailwind'],
    repo: 'https://github.com/adityaqudaedah/pokemon-awesome'
  },
  {
    title: 'order-management-app',
    description:
      'Order management mockup that lets admins create and edit multiple orders in a single submit, with automatic price calculation by product type and quantity.',
    year: '2024',
    tags: ['Next.js 14', 'TypeScript', 'React Query', 'React Hook Form', 'Tailwind'],
    repo: 'https://github.com/adityaqudaedah/order-management-app'
  },
  {
    title: 'Github-Repositories-Explorer',
    description:
      'Responsive repository search built on the GitHub API, with Zod validation and SWR data fetching.',
    year: '2023',
    tags: ['Next.js 13', 'TypeScript', 'Zod', 'SWR', 'GitHub API'],
    repo: 'https://github.com/adityaqudaedah/Github-Repositories-Explorer',
    demo: 'https://github-repositories-explorer-pearl.vercel.app'
  },
  {
    title: 'ask-by-rahmat',
    description:
      'Secreto-like question rooms: share a room link on any platform and collect anonymous questions, backed by Supabase.',
    year: '2022',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    repo: 'https://github.com/adityaqudaedah/ask-by-rahmat',
    demo: 'https://ask-by-rahmat.vercel.app'
  },
  {
    title: 'Ethereum-Evote',
    description:
      'Blockchain-based e-voting web app for a student executive board election simulation, with Solidity smart contracts and MetaMask.',
    year: '2022',
    tags: ['React', 'Solidity', 'Hardhat', 'Ethers.js', 'MetaMask'],
    repo: 'https://github.com/adityaqudaedah/Ethereum-Evote'
  }
];
