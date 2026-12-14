import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'

const argv = process.argv.slice(2)
const option = (name) => argv[argv.indexOf(name) + 1]
for (const name of ['--legacy', '--release', '--sha', '--output'])
  assert(argv.includes(name) && option(name), `Required ${name}`)
const legacy = resolve(option('--legacy'))
const release = resolve(option('--release'))
const output = resolve(option('--output'))
const sha = option('--sha')
assert(/^[a-f0-9]{40}$/.test(sha), 'Release provenance must be a full immutable commit SHA')
const { version } = JSON.parse(readFileSync(join(release, 'package.json'), 'utf8'))
assert(/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version), 'Expected a stable package version')
const builds = [
  { site: join(release, 'dist-site'), docs: join(release, 'storybook-static'), paths: ['', '0.2.0dev'] },
  { site: join(legacy, 'dist'), docs: join(legacy, 'storybook-static'), paths: ['0.1.1'] },
]
const inputs = builds.flatMap(({ site, docs }) => [site, docs])
for (const input of inputs) {
  assert(
    lstatSync(input).isDirectory() && !lstatSync(input).isSymbolicLink(),
    'Inputs must be real directories',
  )
  assert(existsSync(join(input, 'index.html')), `Missing built entry: ${input}/index.html`)
  assert(
    output !== input && !output.startsWith(input + sep) && !input.startsWith(output + sep),
    'Output cannot contain or overlap inputs',
  )
}
assert(output !== release && output !== legacy && output !== dirname(output), 'Unsafe output directory')
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex')
function inventory(root, folder = root) {
  return readdirSync(folder)
    .sort()
    .flatMap((name) => {
      const path = join(folder, name)
      const stat = lstatSync(path)
      assert(!stat.isSymbolicLink(), `Symlinks are not allowed in Pages inputs: ${path}`)
      if (stat.isDirectory()) return inventory(root, path)
      assert(stat.isFile(), `Unsupported Pages input: ${path}`)
      return [{ path: relative(root, path).split(sep).join('/'), sha256: digest(readFileSync(path)) }]
    })
}
// Validate every input before touching a previous valid assembly.
inputs.forEach((input) => inventory(input))
mkdirSync(dirname(output), { recursive: true })
const workspace = mkdtempSync(join(dirname(output), '.pages-staging-'))
// With errorOnExist, even the root of the first copy must be new.
const staging = join(workspace, 'site')
let previous
try {
  // Keep old preview links working, including nested pages and Storybook queries.
  const copyOptions = { recursive: true, force: false, errorOnExist: true }
  for (const { site, docs, paths } of builds) {
    for (const prefix of paths) {
      cpSync(site, join(staging, prefix), copyOptions)
      cpSync(docs, join(staging, prefix, 'storybook'), copyOptions)
    }
  }
  const manifest = {
    schema: 2,
    legacy: { version: '0.1.1', sha: '073de432fc4a66a4425d018eed95776e75a5cc7e' },
    release: { version, sha, dirty: argv.includes('--dirty') },
    files: inventory(staging),
  }
  writeFileSync(join(staging, 'provenance.json'), JSON.stringify(manifest, null, 2) + '\n')
  writeFileSync(join(staging, '.nojekyll'), '')
  if (existsSync(output)) {
    assert(
      existsSync(join(output, 'provenance.json')),
      'Refusing to replace an output without assembly provenance',
    )
    previous = `${output}.previous-${digest(readFileSync(join(output, 'provenance.json'))).slice(0, 12)}-${Date.now()}`
    renameSync(output, previous)
  }
  renameSync(staging, output)
  if (previous) console.log(`Previous valid assembly retained: ${previous}`)
  console.log(
    `Pages assembled locally: ${output} (${version}, ${sha})${manifest.release.dirty ? ' (dirty local proof)' : ''}`,
  )
} catch (error) {
  if (previous && !existsSync(output)) renameSync(previous, output)
  throw error
} finally {
  rmSync(workspace, { recursive: true, force: true })
}
