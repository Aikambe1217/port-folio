import CvButton from './CvButton.jsx'
import FlightPath from './FlightPath.jsx'
import { profile } from '../data/content.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>Hello, I’m Aikambe.</h1>
          <p className="hero-role">Business Information Technology graduate with an interest in systems and technology.</p>
          <p className="hero-intro">I enjoy understanding how businesses work, identifying challenges and using technology and data to develop practical solutions.</p>
          <div className="actions">
            <a className="btn" href="#projects">View my projects</a>
            <a className="btn btn-quiet" href="#contact">Get in touch</a>
            <CvButton className="btn btn-text" />
          </div>
          <p className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
        <FlightPath />
      </div>
    </section>
  )
}
