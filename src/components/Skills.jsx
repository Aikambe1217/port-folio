import { Workflow, Database, PanelsTopLeft, Code, Wrench } from 'lucide-react'
import Section from './Section.jsx'
import { skillGroups } from '../data/content.js'

const icons = { workflow: Workflow, database: Database, layout: PanelsTopLeft, code: Code, wrench: Wrench }

export default function Skills() {
  return (
    <Section id="skills" title="Skills and technologies">
      <div>
        {skillGroups.map(({ title, icon, note, items }) => {
          const Icon = icons[icon]
          return (
            <div className="skill-row" key={title} data-reveal>
              <Icon className="skill-icon" size={26} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{note}</p>
              </div>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
