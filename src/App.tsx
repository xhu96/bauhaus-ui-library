import { ArrowUpRight } from 'lucide-react'
import { ToastProvider } from './components/Toast'
import { Brand, repository, SiteHeader } from './site/SiteHeader'
import { Poster } from './site/Poster'
import { ComponentSheet } from './site/ComponentSheet'
import { Guide } from './site/Guide'

export default function App() {
  return (
    <ToastProvider>
      <div id="top" className="showcase">
        <a href="#main-content" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">
          <Poster />
          <ComponentSheet />
          <Guide />
        </main>
        <footer>
          <Brand />
          <a href="./examples/settings/">
            Settings example <ArrowUpRight aria-hidden />
          </a>
          <a href="./storybook/">
            Storybook <ArrowUpRight aria-hidden />
          </a>
          <a href={repository}>
            GitHub <ArrowUpRight aria-hidden />
          </a>
          <a href={repository + '/blob/main/LICENSE'}>MIT License</a>
        </footer>
      </div>
    </ToastProvider>
  )
}
