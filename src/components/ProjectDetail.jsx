import { ArrowLeft } from 'lucide-react'
import ProjectPreview from './ProjectPreview.jsx'
import ProjectLinks from './ProjectLinks.jsx'
import { projects } from '../data/content.js'

export default function ProjectDetail({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className="detail wrap">
      <a className="link" href="#projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</a>
      <h1 id="project-title" tabIndex={-1}>{project.title}</h1>
      <p className="detail-summary">{project.summary}</p>
      <ProjectPreview project={project} />
      <dl className="detail-list">
        <dt>The problem</dt>
        <dd>{project.problem}</dd>
        <dt>My contribution</dt>
        <dd>
          {project.contribution || <span className="pending">To be added: the parts you personally designed or built.</span>}
          {project.contributionNote && <><br /><span className="pending">{project.contributionNote}</span></>}
        </dd>
        <dt>What it covers</dt>
        <dd><ul className="ticks">{project.features.map((f) => <li key={f}>{f}</li>)}</ul></dd>
        <dt>Technologies</dt>
        <dd>{project.technologies.length ? project.technologies.join(', ') : <span className="pending">To be added</span>}</dd>
        <dt>Links</dt>
        <dd className="project-links">
          <ProjectLinks project={project} />
          {!project.demo && <span className="pending">No live demo yet</span>}
        </dd>
      </dl>
      <p>Next project: <a href={`#/projects/${next.slug}`}>{next.title}</a></p>
    </article>
  )
}
