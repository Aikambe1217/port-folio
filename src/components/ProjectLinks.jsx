import { ArrowUpRight } from 'lucide-react'

function External({ href, children }) {
  return (
    <a className="link" href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

export default function ProjectLinks({ project }) {
  return (
    <>
      {project.github
        ? <External href={project.github}>GitHub repository</External>
        : <span className="pending">GitHub link to be added</span>}
      {project.demo && <External href={project.demo}>Live site</External>}
    </>
  )
}
