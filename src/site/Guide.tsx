import { ArrowUpRight, Copy } from 'lucide-react'
import { version } from '../../package.json'
import { hex } from '../lib/types'
import { copyText } from '../lib/clipboard'
import { useToast } from '../components/Toast'

const commands = [
  [
    'install command',
    `npm install https://github.com/xhu96/bauhaus-ui-library/releases/download/v${version}/bauhaus-ui-library-${version}.tgz`,
  ],
  ['imports', "import { Button } from 'bauhaus-ui-library'\nimport 'bauhaus-ui-library/styles.css'"],
] as const

export function Guide() {
  const { toast } = useToast()
  async function copy(text: string) {
    try {
      await copyText(text)
      toast({ title: 'Copied to clipboard', status: 'success' })
    } catch {
      toast({ title: 'Copy failed', description: 'Select the text and copy it manually.', status: 'danger' })
    }
  }
  return (
    <>
      <section id="tokens" className="sheet">
        <h2>Foundations</h2>
        <div className="foundation-grid">
          <div>
            <h3>Color</h3>
            <div className="palette">
              {Object.entries(hex).map(([name, color]) => (
                <button key={name} aria-label={`Copy ${name} ${color}`} onClick={() => copy(color)}>
                  <span style={{ backgroundColor: color }} />
                  {color.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3>Geometry</h3>
            <svg
              viewBox="0 0 480 96"
              fill="currentColor"
              role="img"
              aria-label="Circle, square, triangle and arch"
            >
              <circle cx="48" cy="48" r="48" />
              <path d="M128 0h96v96h-96ZM256 0v96h96ZM384 96V48a48 48 0 0 1 96 0v48h-28V48a20 20 0 0 0-40 0v48Z" />
            </svg>
          </div>
        </div>
      </section>
      <section id="install" className="sheet">
        <h2>Installation</h2>
        <div className="installation">
          <div>
            <p>Use React 18 or 19. Import the stylesheet once at the root of your app.</p>
            <a href="./storybook/?path=/docs/introduction--docs">
              Installation guide <ArrowUpRight aria-hidden />
            </a>
          </div>
          <div className="instructions">
            {commands.map(([name, command]) => (
              <div key={name}>
                <code>{command}</code>
                <button aria-label={`Copy ${name}`} onClick={() => copy(command)}>
                  <Copy aria-hidden />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
