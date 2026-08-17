const GITHUB = 'https://github.com/deeppatel123-stack'

export const PROJECTS = [
  {
    id: 'skillsync-ai',
    index: '01',
    title: 'SkillSync AI',
    tagline: 'AI-powered student opportunities management platform.',
    description:
      'A platform connecting students, colleges, companies and administrators for internships, jobs and hackathons — powered by the MERN stack with Django and machine learning services.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Django', 'Machine Learning'],
    features: [
      'Role-based access for Students, Colleges, Companies and Admin',
      'Opportunity posting and application management',
      'Django-based backend services',
      'Machine learning powered recommendation / classification',
      'Database-driven opportunity and user management'
    ],
    year: '2025',
    highlight: true,
    repoName: 'SkillSync-AI-Career-Intelligence-Platform',
    github: `${GITHUB}/SkillSync-AI-Career-Intelligence-Platform`,
    demo: null,
    architecture: [
      { label: 'React', sub: 'frontend' },
      { label: 'Node.js / Express', sub: 'REST APIs' },
      { label: 'Django + ML', sub: 'recommendations' },
      { label: 'MongoDB', sub: 'persistence' }
    ],
    caseStudy: {
      problem:
        'Students discover internships, jobs and hackathons through scattered channels, while colleges, companies and administrators manage opportunities without a shared workflow.',
      solution:
        'A single platform with role-based access for all four stakeholders — opportunity posting, applications and an ML-assisted recommendation layer over a unified data model.',
      architecture:
        'React frontend → Node.js / Express APIs and Django services → MongoDB persistence, with machine learning serving recommendation / classification.',
      built:
        'Role-based modules for Students, Colleges, Companies and Admin, opportunity posting and application flows, and the Django + ML integration layer.'
    }
  },
  {
    id: 'rental-management',
    index: '02',
    title: 'Rental Management System',
    tagline: 'Full-stack rental and property management application.',
    description:
      'A MERN application for managing users, properties and rentals — from REST APIs with full CRUD operations to a responsive React frontend backed by MongoDB.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'React frontend',
      'Node.js and Express backend',
      'REST APIs',
      'CRUD operations',
      'MongoDB database',
      'Property and rental management'
    ],
    year: '2025',
    highlight: false,
    repoName: 'Rental-Management-System',
    github: `${GITHUB}/Rental-Management-System`,
    demo: null,
    architecture: [
      { label: 'React', sub: 'frontend' },
      { label: 'Node.js / Express', sub: 'CRUD REST APIs' },
      { label: 'MongoDB', sub: 'users · properties · rentals' }
    ],
    caseStudy: {
      problem:
        'Managing properties and rentals manually — records for users, properties and agreements scattered across spreadsheets and notes.',
      solution:
        'A full-stack CRUD application where users, properties and rentals live in one database, managed through a React interface and REST APIs.',
      architecture:
        'React frontend → Node.js / Express REST APIs → MongoDB, with CRUD routes for users, properties and rental records.',
      built:
        'REST API endpoints with CRUD operations, MongoDB schemas for core entities, and a responsive React frontend for managing the data.'
    }
  },
  {
    id: 'cinewave',
    index: '03',
    title: 'CineWave',
    tagline: 'Dynamic movie web application built with Django.',
    description:
      'A Django-based movie web application with content management, a dynamic interface and SQLite for data persistence.',
    stack: ['Python', 'Django', 'SQLite'],
    features: [
      'Movie / content management',
      'Django backend',
      'SQLite database',
      'Dynamic web interface'
    ],
    year: '2024',
    highlight: false,
    repoName: 'CineWave',
    github: `${GITHUB}/CineWave`,
    demo: null,
    architecture: [
      { label: 'Django', sub: 'Python backend' },
      { label: 'SQLite', sub: 'persistence' },
      { label: 'Web interface', sub: 'dynamic pages' }
    ],
    caseStudy: {
      problem:
        'Movie information and content scattered across static sources, with no simple way to manage and present it dynamically.',
      solution:
        'A Django application with a dynamic web interface and SQLite-backed content management.',
      architecture: 'Django (Python) → SQLite database, serving a dynamic server-rendered interface.',
      built:
        'Django models and views for content management, SQLite persistence and a dynamic user-facing interface.'
    }
  },
  {
    id: 'gearguard',
    index: '04',
    title: 'GearGuard',
    tagline: 'Hackathon-built vehicle & equipment management platform.',
    description:
      'Built under strict hackathon time constraints to solve a real-world tracking problem — a full-stack MERN application for vehicles and equipment.',
    stack: ['React', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
    features: [
      'React frontend',
      'Node.js and Express.js backend',
      'REST APIs',
      'MongoDB database',
      'Built during a hackathon under time constraints'
    ],
    year: '2025',
    highlight: false,
    repoName: 'Gear-Guard',
    github: `${GITHUB}/Gear-Guard`,
    demo: null,
    architecture: [
      { label: 'React', sub: 'frontend' },
      { label: 'Node.js / Express', sub: 'REST APIs' },
      { label: 'MongoDB', sub: 'persistence' }
    ],
    caseStudy: {
      problem:
        'Real-world equipment and vehicle tracking that needed a working full-stack solution in a very short window.',
      solution:
        'A focused MERN application covering the core tracking workflow, scoped to what was shippable inside a hackathon.',
      architecture: 'React frontend → Node.js / Express REST APIs → MongoDB.',
      built:
        'End-to-end MERN application: frontend UI, REST API endpoints and MongoDB persistence, delivered within the hackathon timeline.'
    }
  },
  {
    id: 'docclassifier',
    index: '05',
    title: 'DocClassifier',
    tagline: 'Machine-learning-enabled document classification.',
    description:
      'An application for automated document categorization — combining a MERN backend with a machine learning model served through APIs.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Machine Learning'],
    features: [
      'Automated document classification',
      'ML model integration',
      'MERN backend',
      'Database management',
      'API-based model integration'
    ],
    year: '2026',
    highlight: false,
    repoName: null,
    github: GITHUB,
    demo: null,
    architecture: [
      { label: 'React', sub: 'frontend' },
      { label: 'Node.js / Express', sub: 'REST APIs' },
      { label: 'ML model', sub: 'classification API' },
      { label: 'MongoDB', sub: 'document storage' }
    ],
    caseStudy: {
      problem:
        'Manually sorting and categorizing documents is slow and error-prone at scale.',
      solution:
        'A machine-learning-enabled application that classifies documents automatically, with the model served to the app through APIs.',
      architecture:
        'React frontend → Node.js / Express backend → MongoDB, with an ML model exposed through an API for classification.',
      built:
        'API integration between the MERN application and the ML model, automated classification flow and database-backed document management.'
    }
  }
]
