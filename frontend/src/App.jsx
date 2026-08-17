import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Profile from './sections/Profile'
import Projects from './sections/Projects'
import Stack from './sections/Stack'
import Experience from './sections/Experience'
import Achievements from './sections/Achievements'
import GitHub from './sections/GitHub'
import Resume from './sections/Resume'
import Contact from './sections/Contact'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-paper font-body text-carbon transition-colors duration-300 dark:bg-surface dark:text-ink">
      <CustomCursor />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Profile />
        <Projects />
        <Stack />
        <Experience />
        <Achievements />
        <GitHub />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
