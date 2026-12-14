import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
// Identical public shape, distinct declaration module identities for TS5.5 NodeNext.
copyFileSync(new URL('index.d.ts', dist), new URL('index.d.cts', dist))
// Allow the documented CSS import with noUncheckedSideEffectImports enabled.
writeFileSync(new URL('style.css.d.ts', dist), 'export {}\n')

// Include the notices for code bundled into the JS and the compiled stylesheet.
const licenses = [
  'clsx/license',
  'lucide-react/LICENSE',
  'tabbable/LICENSE',
  'tailwind-merge/LICENSE.md',
  'tailwindcss/LICENSE',
]
const notices = licenses.map((file) => {
  const text = readFileSync(new URL(`../node_modules/${file}`, import.meta.url), 'utf8')
  return `${file.split('/')[0]}\n\n${text.trim()}\n`
})
writeFileSync(new URL('THIRD_PARTY_NOTICES.txt', dist), notices.join('\n'))
