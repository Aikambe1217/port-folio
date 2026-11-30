import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Interests from './components/Interests.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useReveal } from './hooks/useReveal.js'
import { projects } from './data/content.js'

export default function App() {
  const hash = useHashRoute()
  const slug = hash.startsWith('#/projects/') ? hash.slice('#/projects/'.length) : null
  const project = projects.find((p) => p.slug === slug)
  const firstRender = useRef(true)

  useReveal(project?.slug)

  useEffect(() => {
    document.title = project
      ? `${project.title} | Aikambe Fidelis Kishe`
      : 'Aikambe Fidelis Kishe | Business IT Graduate'
    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('project-title')?.focus({ preventScroll: true })
    } else if (hash.length > 1) {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView(firstRender.current ? { behavior: 'instant' } : undefined)
    }
    firstRender.current = false
  }, [hash, project])

  function skip(e) {
    e.preventDefault()
    document.getElementById('main').focus()
  }

  return (
    <>
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {project ? (
          <ProjectDetail project={project} />
        ) : (
          <>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Interests />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
