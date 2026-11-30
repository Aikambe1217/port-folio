// Hero artwork: a flight route through the four stages of solving a problem.
const route = 'M70 440 C70 360 300 380 290 290 S90 250 100 160 S250 60 330 60'

const stops = [
  { x: 70, y: 440, label: 'Understand the business', tx: 90, ty: 466, delay: 0 },
  { x: 290, y: 290, label: 'Analyse requirements', tx: 270, ty: 296, anchor: 'end', delay: 1.3 },
  { x: 100, y: 160, label: 'Design the system', tx: 120, ty: 166, delay: 2.5 },
  { x: 330, y: 60, label: 'Build the solution', tx: 368, ty: 106, anchor: 'end', delay: 3.6 },
]

export default function FlightPath() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <figure className="flight">
      <svg viewBox="0 0 400 500" role="img"
        aria-label={`How I approach a problem: ${stops.map((s) => s.label).join(', then ')}.`}>
        <path className="flight-route" d={route} />
        <path className="flight-trail" d={route} pathLength="1" />
        {stops.map((s) => (
          <g className="flight-stop" key={s.label} style={{ animationDelay: `${s.delay}s` }}>
            <circle cx={s.x} cy={s.y} r="7" />
            <text x={s.tx} y={s.ty} textAnchor={s.anchor}>{s.label}</text>
          </g>
        ))}
        <g transform={still ? 'translate(330 60)' : undefined}>
          <path className="flight-plane" d="M22 0 6-4-4-22h-6l4 18-10 1-5-7h-4l3 14-3 14h4l5-7 10 1-4 18h6L6 4Z" />
          {!still && <animateMotion dur="4s" fill="freeze" path={route} rotate="auto" calcMode="paced" />}
        </g>
      </svg>
      <figcaption>How I approach a problem</figcaption>
    </figure>
  )
}
