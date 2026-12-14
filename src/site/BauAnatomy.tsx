import { BauhausMascot } from '../components/BauhausMascot'
import '../styles/bau-anatomy.css'

// The drawing scales the 132-unit head and 86-unit haunch by the same 1.32.
function Proportions() {
  return (
    <svg
      className="bau-measurements"
      viewBox="0 0 600 564"
      role="img"
      aria-label="The haunch is 0.65 times the diameter of the head."
    >
      <g transform="translate(54 0)">
        <BauhausMascot pose="sitting" expression="playful" direction="left" width={520} height={520} />
      </g>
      <path
        d="M78 53h28m-14 0v174m-14 0h28M369 489v25m0-12h114m0-13v25"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <g fill="currentColor" fontSize="38">
        <text x="0" y="152">
          1.0u
        </text>
        <text x="426" y="551" textAnchor="middle">
          0.65u
        </text>
      </g>
    </svg>
  )
}

const left = [
  ['Far ear', 'Black fold'],
  ['Muzzle', 'Ivory arc'],
  ['Tag', 'Yellow circle'],
  ['Raised paw', 'Ivory tip'],
  ['Pointer', 'Red arrow'],
]
const right = [
  ['Near ear', 'Yellow triangle'],
  ['Patch', 'Blue arc'],
  ['Back', '45° diagonal'],
  ['Tail', 'Yellow curve'],
  ['Haunch', 'Blue circle'],
]

function Key({ parts }: { parts: string[][] }) {
  return (
    <dl>
      {parts.map(([name, shape]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{shape}</dd>
        </div>
      ))}
    </dl>
  )
}

export function BauAnatomy() {
  return (
    <section className="bau-section bau-anatomy" aria-labelledby="bau-anatomy-title">
      <div>
        <h2 id="bau-anatomy-title">Anatomy &amp; proportions</h2>
        <Proportions />
      </div>
      <div className="bau-parts">
        <Key parts={left} />
        <svg className="bau-leaders" viewBox="0 0 1190 520" aria-hidden="true">
          <g transform="translate(335 0)">
            <BauhausMascot
              pose="sitting"
              expression="playful"
              direction="left"
              scene
              width={520}
              height={520}
            />
          </g>
          <path
            d="M242 52H360L432 51M242 156H390L426 175M242 260H442L503 285M242 364H364L406 337M242 468H355L401 432
               M928 52H805L681 75M928 156H756L645 149M928 260H782L688 264M928 364H864L818 350M928 468H845L757 421"
            stroke="currentColor"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
        </svg>
        <Key parts={right} />
      </div>
    </section>
  )
}
