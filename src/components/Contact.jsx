import Section from './Section.jsx'
import ContactForm from './ContactForm.jsx'
import { profile } from '../data/content.js'

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch" tone="dark">
      <div className="contact">
        <div>
          <p className="contact-lead">Have a project in mind, an opportunity to discuss, or just want to connect? I’d be happy to hear from you.</p>
          <dl>
            <dt>Email</dt>
            <dd>{profile.email
              ? <a href={`mailto:${profile.email}`}>{profile.email}</a>
              : <span className="pending">Email address to be added</span>}</dd>
            <dt>Phone</dt>
            <dd>{profile.phone
              ? <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              : <span className="pending">Phone number to be added</span>}</dd>
            <dt>Elsewhere</dt>
            <dd className="project-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </dd>
          </dl>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
