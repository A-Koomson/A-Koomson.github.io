import { MotionConfig } from 'framer-motion'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { GoatCounter } from './components/GoatCounter'
import { Layout } from './components/Layout'
import { ThemeProvider } from './hooks/useTheme'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'
import { SkillsPage } from './pages/SkillsPage'
import { YouTubePage } from './pages/YouTubePage'

// Hash routing is only used for standalone previews; the live site keeps clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER === '1' ? HashRouter : BrowserRouter

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <GoatCounter />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about">
                <Route index element={<AboutPage />} />
              </Route>
              <Route path="services">
                <Route index element={<ServicesPage />} />
              </Route>
              <Route path="projects">
                <Route index element={<ProjectsPage />} />
                <Route path=":projectId">
                  <Route index element={<ProjectDetailPage />} />
                </Route>
              </Route>
              <Route path="skills">
                <Route index element={<SkillsPage />} />
              </Route>
              <Route path="experience">
                <Route index element={<ExperiencePage />} />
              </Route>
              <Route path="youtube">
                <Route index element={<YouTubePage />} />
              </Route>
              <Route path="contact">
                <Route index element={<ContactPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Router>
      </MotionConfig>
    </ThemeProvider>
  )
}
