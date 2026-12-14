import { useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { BauhausMascot, type BauhausMascotExpression, type BauhausMascotPose } from './index'
import { BauWordmark } from './site/BauWordmark'
import { BauAnatomy } from './site/BauAnatomy'
import { SiteHeader } from './site/SiteHeader'

const expressions = ['curious', 'focused', 'happy', 'playful', 'proud', 'calm'] as const
const poses = [
  { pose: 'sitting', expression: 'playful', label: 'Sitting' },
  { pose: 'standing', expression: 'happy', label: 'Standing' },
  { pose: 'working', expression: 'happy', label: 'Working' },
  { pose: 'running', expression: 'focused', label: 'Running' },
] satisfies { pose: BauhausMascotPose; expression: BauhausMascotExpression; label: string }[]

export default function BauPage() {
  const [sample, setSample] = useState<(typeof poses)[number]>(poses[0])
  const [face, setFace] = useState<BauhausMascotExpression>()
  const pose = sample.pose
  const expression = face ?? sample.expression

  return (
    <div className="bau-page" id="top">
      <a className="bau-skip" href="#bau-main">
        Skip to content
      </a>
      <SiteHeader home="../" />

      <main id="bau-main">
        <section className="bau-hero">
          <div>
            <h1>
              <span className="bui-sr-only">BAU</span>
              <BauWordmark />
            </h1>
            <strong>The Bauhaus dog</strong>
            <p>Curious. Clever. Constructive.</p>
          </div>
          <BauhausMascot
            direction="left"
            scene
            pose={pose}
            expression={expression}
            label={`Bau — ${pose}, ${expression}`}
          />
        </section>
        <BauAnatomy />
        <section className="bau-section" aria-labelledby="bau-expressions-title">
          <h2 id="bau-expressions-title">Facial expressions</h2>
          <div className="bau-expression-rail">
            {expressions.map((value) => {
              const label = value[0].toUpperCase() + value.slice(1)
              return (
                <button
                  type="button"
                  key={value}
                  aria-label={label}
                  aria-pressed={expression === value}
                  onClick={() => setFace(value)}
                >
                  <BauhausMascot
                    direction="left"
                    variant="portrait"
                    expression={value}
                    label={`Bau — ${label}`}
                  />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="bau-section" aria-labelledby="bau-poses-title">
          <h2 id="bau-poses-title">Pose gallery</h2>
          <div className="bau-pose-grid">
            {poses.map((item) => (
              <button
                key={item.pose}
                type="button"
                aria-pressed={pose === item.pose}
                onClick={() => setSample(item)}
              >
                <span>{item.label}</span>
                <BauhausMascot
                  direction="left"
                  pose={item.pose}
                  scene
                  expression={item.pose === pose ? expression : (face ?? item.expression)}
                />
              </button>
            ))}
          </div>
        </section>

        <section className="bau-section bau-api" aria-labelledby="bau-api-title">
          <div className="bau-code">
            <h2 id="bau-api-title">Component API</h2>
            <code aria-live="polite">
              &lt;<b>BauhausMascot</b> <i>pose</i>=<span>"{pose}"</span> <i>expression</i>=
              <span>"{expression}"</span> <i>direction</i>=<span>"left"</span> <i>scene</i> /&gt;
            </code>
          </div>
          <div className="bau-api-controls" role="group" aria-label="Pose options">
            <h3>Pose options</h3>
            {poses.map((item) => (
              <button
                key={item.pose}
                type="button"
                aria-pressed={pose === item.pose}
                onClick={() => setSample(item)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>
        <p className="bau-release-note">
          Import <code>BauhausMascot</code> from <code>bauhaus-ui-library</code>.{' '}
          <a href="../storybook/?path=/docs/introduction--docs">Installation guide</a>
        </p>
      </main>

      <footer className="bau-footer">
        <a href="../">
          <ArrowLeft aria-hidden /> Back to library
        </a>
        <a href="../storybook/?path=/docs/foundations-bauhausmascot--docs">
          Docs <ArrowUpRight aria-hidden />
        </a>
      </footer>
    </div>
  )
}
