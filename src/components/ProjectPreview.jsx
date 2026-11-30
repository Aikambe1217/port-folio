// Shows a screenshot when provided, otherwise a labelled workflow outline.
export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="preview">
        <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="preview preview-flow">
      <ol aria-label={`${project.title} workflow outline`}>
        {project.flow.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <p>Outline of the main parts. Screenshot to be added.</p>
    </div>
  )
}
