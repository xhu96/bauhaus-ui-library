import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { componentCatalog } from './catalog'

type ComponentName = (typeof componentCatalog)[number][0]

export function Specimen({ name, children }: { name: ComponentName; children: ReactNode }) {
  const [, id] = componentCatalog.find(([title]) => title === name)!
  return (
    <article className="specimen" aria-label={name}>
      <div className="specimen-demo">{children}</div>
      <a href={`./storybook/?path=/docs/${id}--docs`} aria-label={`${name} documentation`}>
        <span>{name}</span>
        <ArrowUpRight aria-hidden />
      </a>
    </article>
  )
}
