import Section from './Section.jsx'
import { about } from '../data/content.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about" data-reveal>
        <p className="about-lead">{about.lead}</p>
        <div className="prose">
          {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </div>
      </div>
    </Section>
  )
}
