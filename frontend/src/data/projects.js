const GITHUB = 'https://github.com/deeppatel123-stack'

export const PROJECTS = [
  {
    id: 'skillsync-ai',
    title: 'SkillSync AI',
    tagline: 'Student opportunities management platform.',
    description:
      'Full-stack platform connecting students, colleges, companies and admins for internships, jobs and hackathons. Role-based workflows for opportunity posting and applications, with Django and machine learning powering intelligent recommendations.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Django', 'Machine Learning'],
    year: '2025',
    highlight: true,
    highlights: [
      'Role-based workflows — Students, Colleges, Companies & Admin',
      'Opportunity posting & application management',
      'Django + ML powered recommendations'
    ],
    links: { github: `${GITHUB}/SkillSync-AI-Career-Intelligence-Platform` }
  },
  {
    id: 'rental-management',
    title: 'Rental Management System',
    tagline: 'Full-stack rental & property management.',
    description:
      'MERN application for managing users, properties and rentals. RESTful backend APIs with full CRUD operations, MongoDB persistence and a responsive React frontend.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    year: '2025',
    highlight: false,
    links: { github: `${GITHUB}/Rental-Management-System` }
  },
  {
    id: 'cinewave',
    title: 'CineWave',
    tagline: 'Movie web application built with Django.',
    description:
      'Dynamic movie web app built with Django and SQLite — content management, user-facing pages and a clean, data-driven interface.',
    stack: ['Python', 'Django', 'SQLite'],
    year: '2024',
    highlight: false,
    links: { github: `${GITHUB}/CineWave` }
  },
  {
    id: 'gearguard',
    title: 'GearGuard',
    tagline: 'Vehicle & equipment management platform.',
    description:
      'Hackathon-built MERN platform with a modern dashboard for equipment and vehicle tracking, user management and maintenance workflows served through REST APIs.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    year: '2025',
    highlight: false,
    links: { github: `${GITHUB}/Gear-Guard` }
  },
  {
    id: 'docclassifier',
    title: 'DocClassifier',
    tagline: 'ML-powered document classification.',
    description:
      'Hackathon project combining a MERN web application with a machine learning backend for automated document categorization through API integration and database-backed storage.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Machine Learning'],
    year: '2026',
    highlight: false,
    links: { github: GITHUB }
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    tagline: 'This site — a terminal-inspired developer portfolio.',
    description:
      'React + Vite portfolio with an interactive terminal hero, live GitHub integration, light/dark themes and a print-ready, ATS-friendly resume.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    year: '2026',
    highlight: false,
    links: { github: GITHUB }
  }
]