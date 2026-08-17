export const STACK_GROUPS = [
  {
    id: 'languages',
    label: 'Programming',
    items: [
      { name: 'Python', icon: 'SiPython', desc: 'General-purpose language for scripting, backends and ML' },
      { name: 'Java', icon: 'SiOpenjdk', desc: 'Object-oriented language for enterprise backends' },
      { name: 'JavaScript', icon: 'SiJavascript', desc: 'Language of the web — frontend and backend' }
    ]
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: 'SiHtml5', desc: 'Structure for the web' },
      { name: 'CSS', icon: 'SiCss', desc: 'Styling and layout for the web' },
      { name: 'JavaScript', icon: 'SiJavascript', desc: 'Interactivity and logic in the browser' },
      { name: 'React.js', icon: 'SiReact', desc: 'Component-based UI development' },
      { name: 'Bootstrap', icon: 'SiBootstrap', desc: 'Responsive UI framework' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', desc: 'Utility-first CSS framework' },
      { name: 'Streamlit', icon: 'SiStreamlit', desc: 'Python framework for data apps' }
    ]
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', desc: 'JavaScript runtime for backend services' },
      { name: 'Express.js', icon: 'SiExpress', desc: 'Minimal Node.js web framework' },
      { name: 'Django', icon: 'SiDjango', desc: 'Python web framework for backend systems' },
      { name: 'Spring Boot', icon: 'SiSpringboot', desc: 'Java framework for REST APIs and backend services' }
    ]
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb', desc: 'NoSQL database for application data' },
      { name: 'MySQL', icon: 'SiMysql', desc: 'Relational database' },
      { name: 'PostgreSQL', icon: 'SiPostgresql', desc: 'Advanced relational database' },
      { name: 'SQLite', icon: 'SiSqlite', desc: 'Embedded lightweight database' }
    ]
  },
  {
    id: 'tools',
    label: 'Tools & Libraries',
    items: [
      { name: 'BeautifulSoup', icon: 'lucide:Soup', desc: 'Python library for web scraping' },
      { name: 'Requests', icon: 'lucide:Webhook', desc: 'Python HTTP library' },
      { name: 'Git', icon: 'SiGit', desc: 'Version control for source code' },
      { name: 'GitHub', icon: 'SiGithub', desc: 'Code hosting and collaboration' },
      { name: 'Figma', icon: 'SiFigma', desc: 'Interface design and prototyping' },
      { name: 'Canva', icon: 'lucide:Palette', desc: 'Design tool for quick visual assets' }
    ]
  }
]

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools' }
]
