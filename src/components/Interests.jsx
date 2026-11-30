import { Plane, Map, Leaf, Volleyball, Compass } from 'lucide-react'
import Section from './Section.jsx'
import { interests } from '../data/content.js'

const icons = { plane: Plane, map: Map, leaf: Leaf, ball: Volleyball, compass: Compass }

export default function Interests() {
  return (
    <Section id="interests" title="Beyond technology" intro="Away from work, these are the things that hold my attention.">
      <ul className="interests" data-reveal>
        {interests.map(({ icon, title, text }) => {
          const Icon = icons[icon]
          return (
            <li key={title}>
              <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
