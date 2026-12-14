import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, symlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

const script = new URL('../../scripts/assemble-pages.mjs', import.meta.url)
test('serve the release at the root, archive 0.1.1, preserve preview links and retain valid output', () => {
  const root = mkdtempSync(join(tmpdir(), 'bauhaus-pages-test-'))
  try {
    for (const folder of [
      'old/dist',
      'old/storybook-static',
      'release/dist-site',
      'release/storybook-static',
    ]) {
      mkdirSync(join(root, folder), { recursive: true })
      writeFileSync(join(root, folder, 'index.html'), `<html>${folder}</html>`)
    }
    const metadata = join(root, 'release/package.json')
    writeFileSync(metadata, JSON.stringify({ version: '0.2.0' }))
    const args = [
      script.pathname,
      '--legacy',
      join(root, 'old'),
      '--release',
      join(root, 'release'),
      '--sha',
      'a'.repeat(40),
      '--output',
      join(root, 'pages'),
      '--dirty',
    ]
    execFileSync(process.execPath, args)
    const readPage = (name) => readFileSync(join(root, 'pages', name), 'utf8')
    assert.equal(readPage('index.html'), '<html>release/dist-site</html>')
    assert.equal(readPage('storybook/index.html'), '<html>release/storybook-static</html>')
    assert.equal(readPage('0.1.1/index.html'), '<html>old/dist</html>')
    assert.equal(readPage('0.1.1/storybook/index.html'), '<html>old/storybook-static</html>')
    assert.equal(readPage('0.2.0dev/index.html'), readPage('index.html'))
    assert.equal(readPage('0.2.0dev/storybook/index.html'), readPage('storybook/index.html'))
    const manifest = JSON.parse(readPage('provenance.json'))
    assert.equal(manifest.legacy.sha, '073de432fc4a66a4425d018eed95776e75a5cc7e')
    assert.deepEqual(manifest.release, { version: '0.2.0', sha: 'a'.repeat(40), dirty: true })
    assert.equal(manifest.files.length, 6)
    for (const entry of manifest.files) {
      assert.equal(entry.sha256, createHash('sha256').update(readPage(entry.path)).digest('hex'))
    }
    writeFileSync(metadata, JSON.stringify({ version: '0.2.1' }))
    const output = execFileSync(process.execPath, args.slice(0, -1), { encoding: 'utf8' })
    assert.match(output, /Previous valid assembly retained/)
    assert.deepEqual(JSON.parse(readPage('provenance.json')).release, {
      version: '0.2.1',
      sha: 'a'.repeat(40),
      dirty: false,
    })
    assert.throws(
      () =>
        execFileSync(
          process.execPath,
          args.map((value, index) => (index === 6 ? 'main' : value)),
          { stdio: 'pipe' },
        ),
      /immutable commit SHA/,
    )
    writeFileSync(metadata, JSON.stringify({ version: '0.2.0-dev.2' }))
    assert.throws(() => execFileSync(process.execPath, args, { stdio: 'pipe' }), /stable package version/)
    writeFileSync(metadata, JSON.stringify({ version: '0.2.0' }))
    symlinkSync(join(root, 'old/dist/index.html'), join(root, 'release/dist-site/escape.html'))
    assert.throws(() => execFileSync(process.execPath, args, { stdio: 'pipe' }), /Symlinks are not allowed/)
    rmSync(join(root, 'release/dist-site/escape.html'))
    rmSync(join(root, 'release/dist-site/index.html'))
    assert.throws(() => execFileSync(process.execPath, args, { stdio: 'pipe' }))
    assert.equal(readPage('index.html'), '<html>release/dist-site</html>')
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
