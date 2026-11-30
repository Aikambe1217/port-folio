import Section from './Section.jsx';
import { experiences } from '../data/content.js';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" tone="tinted">
      {experiences.map((job) => {
        // A job may have one `period` or several `periods`.
        const periods = job.periods ?? [job.period];
        const place = job.office ?? job.department;
        return (
          <div className="job" key={job.organisation} data-reveal>
            <ol className="timeline" aria-label={`Dates at ${job.organisation}`}>
              {periods.map((period) => (
                <li key={period}>{period}</li>
              ))}
            </ol>
            <div>
              <h3>{job.organisation}</h3>
              <p className="job-role">{[job.role, place].filter(Boolean).join(', ')}</p>
              <ul className="ticks">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </Section>
  );
}
