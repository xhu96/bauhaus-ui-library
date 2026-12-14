import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { Modal, ModalBody } from '../components/Modal'
import { Input } from '../components/Input'
import { componentCatalog } from './catalog'
import { applySiteTheme, readSiteTheme } from './theme'
import '../styles/site-header.css'

export const repository = 'https://github.com/xhu96/bauhaus-ui-library'

export function Brand({ home = '#top' }: { home?: string }) {
  return (
    <a href={home} className="site-brand" aria-label="Bauhaus UI home">
      <svg viewBox="0 0 96 32" aria-hidden>
        <circle cx="16" cy="16" r="16" fill="rgb(var(--bui-red))" />
        <path fill="rgb(var(--bui-blue))" d="M32 0h32v32H32z" />
        <path fill="rgb(var(--bui-yellow))" d="M64 32 80 0l16 32Z" />
      </svg>
      bauhaus ui
    </a>
  )
}

function SearchDialog({ home, close }: { home: string; close: () => void }) {
  const [query, setQuery] = useState('')
  const results = componentCatalog.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Modal size="lg" open onClose={close} aria-label="Component documentation" closeLabel="Close search">
      <ModalBody className="site-search">
        <Input
          type="search"
          autoFocus
          aria-label="Search all components"
          placeholder="Search all components"
          leftIcon={<Search aria-hidden />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status">
          {results.length
            ? `${results.length} ${results.length === 1 ? 'component' : 'components'}`
            : `No components match “${query}”.`}
        </p>
        <ul>
          {results.map(([name, id]) => (
            <li key={id}>
              <a href={`${home}storybook/?path=/docs/${id}--docs`}>
                {name} <ArrowUpRight aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </ModalBody>
    </Modal>
  )
}

export function SiteHeader({ home = './' }: { home?: string }) {
  const [theme, setTheme] = useState(readSiteTheme)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  const dark = theme === 'dark'
  const prefix = home === './' ? '' : home

  useEffect(() => {
    if (menu) firstLink.current?.focus()
  }, [menu])

  function toggleTheme() {
    const next = dark ? 'light' : 'dark'
    applySiteTheme(next)
    setTheme(next)
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menu) {
          setMenu(false)
          menuToggle.current?.focus()
        }
      }}
    >
      <Brand home={prefix || '#top'} />
      <nav
        aria-label="Primary navigation"
        id="site-navigation"
        data-open={menu}
        onClick={() => setMenu(false)}
        onBlur={({ currentTarget, relatedTarget }) => {
          if (
            relatedTarget &&
            relatedTarget !== menuToggle.current &&
            !currentTarget.contains(relatedTarget)
          ) {
            setMenu(false)
          }
        }}
      >
        <a ref={firstLink} href={prefix + '#components'}>
          Components
        </a>
        <a href={prefix + '#tokens'}>Foundations</a>
        <a href={home + 'bau/'} aria-current={prefix ? 'page' : undefined}>
          Bau
        </a>
        <a href={home + 'storybook/'}>
          Docs <ArrowUpRight aria-hidden />
        </a>
      </nav>
      <div className="site-tools">
        <button
          aria-label="Search components"
          aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus()
            setMenu(false)
            setSearch(true)
          }}
        >
          <Search aria-hidden />
        </button>
        <a href={repository} target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 .6A11.7 11.7 0 0 0 8.3 23.4c.6.1.8-.25.8-.57v-2.2c-3.3.72-4-1.4-4-1.4-.54-1.35-1.32-1.7-1.32-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.8 1.2 1.8 1.2 1.04 1.8 2.74 1.27 3.42.98.1-.76.4-1.27.75-1.57-2.62-.3-5.37-1.31-5.37-5.81 0-1.28.46-2.34 1.21-3.16-.12-.3-.52-1.5.12-3.12 0 0 .99-.32 3.23 1.2a11.2 11.2 0 0 1 5.88 0c2.24-1.52 3.22-1.2 3.22-1.2.65 1.62.25 2.82.13 3.12a4.53 4.53 0 0 1 1.21 3.16c0 4.52-2.76 5.5-5.39 5.8.42.37.8 1.1.8 2.2v3.22c0 .32.21.69.81.57A11.7 11.7 0 0 0 12 .6Z" />
          </svg>
        </a>
        <button aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={toggleTheme}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" />
            <path d="M12 2a10 10 0 0 0 0 20Z" fill="currentColor" />
          </svg>
        </button>
        <button
          ref={menuToggle}
          className="site-toggle"
          aria-label="Toggle navigation"
          aria-controls="site-navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {search && <SearchDialog home={home} close={() => setSearch(false)} />}
    </header>
  )
}
