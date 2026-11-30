import { useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../data/content.js'

export default function CvButton({ className = 'btn btn-quiet' }) {
  const [notice, setNotice] = useState(false)
  const label = (<><Download size={17} aria-hidden="true" /> Download CV</>)

  if (profile.cv) {
    return <a className={className} href={profile.cv} download="Aikambe-Kishe-CV.pdf">{label}</a>
  }
  return (
    <span className="cv">
      <button type="button" className={className} onClick={() => setNotice(true)}>{label}</button>
      <span className="cv-notice" role="status">
        {notice && <>My CV is not online yet. <a href="#contact">Ask me for a copy</a></>}
      </span>
    </span>
  )
}
