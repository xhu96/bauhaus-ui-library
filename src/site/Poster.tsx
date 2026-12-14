import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { HeroBoard } from '../components/HeroBoard'
import { BauhausMascot } from '../components/BauhausMascot'
import { actionStyles } from '../lib/actionStyles'

// Custom lettering built on a 110-unit x-height and a shared circular counter.
function Bowl({ x, reverse = false }: { x: number; reverse?: boolean }) {
  return (
    <g transform={reverse ? `translate(${x + 112} 0) scale(-1 1)` : `translate(${x} 0)`}>
      <path d="M0 44h36v108H0z" />
      <path
        fillRule="evenodd"
        d="M2 99a55 55 0 1 0 110 0 55 55 0 1 0-110 0M36 99a21 21 0 1 0 42 0 21 21 0 1 0-42 0"
      />
    </g>
  )
}

function Wordmark() {
  const u = 'M0 44h34v60a12 12 0 0 0 24 0V44h34v64a46 46 0 0 1-92 0Z'
  return (
    <h1>
      <span className="bui-sr-only">bauhaus</span>
      <svg viewBox="0 0 724 155" fill="currentColor" aria-hidden>
        <path d="M0 0h36v54H0z" />
        <Bowl x={0} />
        <Bowl x={117} reverse />
        <path d={u} transform="translate(235 0)" />
        <path d="M333 0h36v53q9-11 25-11c23 0 36 16 36 41v69h-36V93a12.5 12.5 0 0 0-25 0v59h-36Z" />
        <Bowl x={435} reverse />
        <path d={u} transform="translate(553 0)" />
        <path d="M723 54l-15 24q-13-9-23-9c-10 0-10 8 0 11l13 4q26 8 26 32c0 24-18 38-43 38q-19 0-34-12l15-25q13 10 25 10c11 0 11-9 1-12l-14-5q-25-8-25-31c0-22 18-37 41-37q19 0 33 12Z" />
      </svg>
    </h1>
  )
}

const plates = [
  <BauhausMascot
    key="sitting"
    pose="sitting"
    direction="left"
    expression="playful"
    scene
    label="Bau resting a paw on a cursor"
  />,
  <HeroBoard key="study" role="img" aria-label="A study of twenty geometric tiles" />,
  <BauhausMascot key="running" pose="running" scene expression="focused" label="Bau running" />,
]

function Plates() {
  const [index, setIndex] = useState(0)
  function step(delta: number) {
    setIndex((current) => (current + delta + plates.length) % plates.length)
  }
  return (
    <figure className="plates">
      <div className="plate" aria-live="polite" aria-atomic>
        {plates[index]}
      </div>
      <div className="plate-controls">
        <button aria-label="Previous artwork" onClick={() => step(-1)}>
          <ArrowLeft aria-hidden />
        </button>
        <button aria-label="Next artwork" onClick={() => step(1)}>
          <ArrowRight aria-hidden />
        </button>
      </div>
    </figure>
  )
}

export function Poster() {
  return (
    <section className="poster">
      <div className="poster-copy">
        <Wordmark />
        <p>A React component library built on the forms, colors, and principles of the Bauhaus.</p>
        <div className="poster-actions">
          <a className={actionStyles({ size: 'lg' })} href="#install">
            Get started <ArrowRight aria-hidden />
          </a>
          <a className={actionStyles({ variant: 'outline', size: 'lg' })} href="#components">
            Browse components
          </a>
        </div>
      </div>
      <Plates />
    </section>
  )
}
