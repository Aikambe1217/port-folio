import Section from './Section.jsx'
import ProjectPreview from './ProjectPreview.jsx'
import ProjectLinks from './ProjectLinks.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" tone="dark"
      intro="Systems for attendance, queues, examination materials, tourism and savings groups.">
      <div className="projects">
        {projects.map((project) => (
          <article key={project.slug} className="project" data-reveal>
            <a className="project-media" href={`#/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
              <ProjectPreview project={project} />
            </a>
            <div className="project-body">
              <h3><a href={`#/projects/${project.slug}`}>{project.title}</a></h3>
              <p>{project.summary}</p>
              <p className="project-tech">
                {project.technologies.length ? project.technologies.join(', ') : <span className="pending">Technologies to be added</span>}
              </p>
              <div className="project-links">
                <a className="btn btn-small" href={`#/projects/${project.slug}`} aria-label={`Read about ${project.title}`}>Read about it</a>
                <ProjectLinks project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
