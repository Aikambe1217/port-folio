import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education" title="Education" tone="tinted">
      <div className="education" data-reveal>
        <div>
          <h3>University of Dar es Salaam</h3>
          <p>Bachelor of Science in Business Information Technology</p>
          <p className="muted">
            Awarded <time dateTime="2026-10-13">13 October 2026</time>
          </p>
        </div>
        <div>
          <h3>Bachelor's Degree</h3>
          <p className="muted">Second Upper Division with Honors</p>
        </div>
      </div>

      <div className="education" data-reveal>
        <div>
          <h3>Arusha Science High School</h3>
          <p>PMC's - Physics, Mathematics and Computer Science</p>
          <p className="muted">
            Graduated <time dateTime="2026-10-13">May 2023</time>
          </p>
        </div>
        <div>
          <h3>ACSEE</h3>
          <p className="muted">Division I of point 7</p>
        </div>
      </div>

      <div className="education" data-reveal>
        <div>
          <h3>St. Joseph Boys' Science Secondary School</h3>
          <p className="muted">
            Completed <time dateTime="2026-10-13">November 2020</time>
          </p>
        </div>
        <div>
          <h3>CSEE</h3>
          <p className="muted">Division I of 11 points</p>
        </div>
      </div>

      <div className="education" data-reveal>
        <div>
          <h3>Uhuru Peak School </h3>
          <p className="muted">
            Completed <time dateTime="2026-10-13">September 2016</time>
          </p>
        </div>
        <div>
          <h3>PSLE</h3>
        </div>
      </div>
    </Section>
  );
}
