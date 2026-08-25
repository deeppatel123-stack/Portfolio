export const STACK_GROUPS = [
  {
    id: 'languages',
    label: 'Programming',
    items: [
      { name: 'Python', icon: 'SiPython', color: '#3776AB', desc: 'General-purpose language for scripting, backends and ML' },
      { name: 'Java', icon: 'SiOpenjdk', color: '#F89820', desc: 'Object-oriented language for enterprise backends' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E', desc: 'Language of the web — frontend and backend' }
    ]
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: 'SiHtml5', color: '#E34F26', desc: 'Structure for the web' },
      { name: 'CSS', icon: 'SiCss', color: '#1572B6', desc: 'Styling and layout for the web' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E', desc: 'Interactivity and logic in the browser' },
      { name: 'React.js', icon: 'SiReact', color: '#61DAFB', desc: 'Component-based UI development' },
      { name: 'Bootstrap', icon: 'SiBootstrap', color: '#7952B3', desc: 'Responsive UI framework' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4', desc: 'Utility-first CSS framework' },
      { name: 'Streamlit', icon: 'SiStreamlit', color: '#FF4B4B', desc: 'Python framework for data apps' },
      { name: 'Vite', icon: 'SiVite', color: '#646CFF', desc: 'Fast build tool for modern web apps' }
    ]
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', color: '#5FA04E', desc: 'JavaScript runtime for backend services' },
      { name: 'Express.js', icon: 'SiExpress', color: '#000000', darkColor: '#FFFFFF', desc: 'Minimal Node.js web framework' },
      { name: 'Django', icon: 'SiDjango', color: '#092E20', darkColor: '#44B78B', desc: 'Python web framework for backend systems' },
      { name: 'Spring Boot', icon: 'SiSpringboot', color: '#6DB33F', desc: 'Java framework for REST APIs and backend services' },
      { name: 'FastAPI', icon: 'SiFastapi', color: '#009688', desc: 'High-performance Python web framework for APIs' }
    ]
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248', desc: 'NoSQL database for application data' },
      { name: 'MySQL', icon: 'SiMysql', color: '#4479A1', desc: 'Relational database' },
      { name: 'PostgreSQL', icon: 'SiPostgresql', color: '#4169E1', desc: 'Advanced relational database' },
      { name: 'SQLite', icon: 'SiSqlite', color: '#003B57', darkColor: '#7EC5E0', desc: 'Embedded lightweight database' }
    ]
  },
  {
    id: 'data',
    label: 'Data / ML',
    items: [
      { name: 'NumPy', icon: 'SiNumpy', color: '#013243', darkColor: '#4DABCF', desc: 'Numerical computing for Python' },
      { name: 'Pandas', icon: 'SiPandas', color: '#150458', darkColor: '#9A87F5', desc: 'Data analysis and manipulation' },
      { name: 'Matplotlib', icon: 'lucide:LineChart', color: '#11557C', darkColor: '#5B9BD5', desc: 'Plotting and visualization for Python' },
      { name: 'Scikit-learn', icon: 'SiScikitlearn', color: '#F7931E', desc: 'Machine learning in Python' },
      { name: 'BeautifulSoup', icon: 'lucide:Soup', color: '#6E7580', desc: 'Python library for web scraping' },
      { name: 'Requests', icon: 'lucide:Webhook', color: '#6E7580', desc: 'Python HTTP library' }
    ]
  },
  {
    id: 'tools',
    label: 'Tools & Libraries',
    items: [
      { name: 'Git', icon: 'SiGit', color: '#F05032', desc: 'Version control for source code' },
      { name: 'GitHub', icon: 'SiGithub', color: '#181717', darkColor: '#E6EDF3', desc: 'Code hosting and collaboration' },
      { name: 'Postman', icon: 'SiPostman', color: '#FF6C37', desc: 'API testing and development' },
      { name: 'Figma', icon: 'SiFigma', color: '#F24E1E', desc: 'Interface design and prototyping' },
      { name: 'Canva', icon: 'lucide:Palette', color: '#00C4CC', desc: 'Design tool for quick visual assets' }
    ]
  }
]

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data / ML' },
  { id: 'tools', label: 'Tools' }
]
