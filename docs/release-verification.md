# Release verification

Use Node 24 from `.nvmrc` in a clean checkout. These steps build and test local files. Publishing to npm and deploying Pages are separate operations.

## Build and test the library

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run typecheck:browser
npm run build:lib
npm test
npm run api:check
npm run test:pages
npm audit
npm audit --omit=dev
```

Run `build:lib` before the unit tests because the hydration tests import the compiled package. Check the public API report and any compatibility changes against [the consumer guide](compatibility.md).

## Test the installation archive

```sh
npm run package:smoke -- --retain
npx playwright install chromium firefox webkit
```

Use the `RETAINED_FIXTURES` directory printed by the smoke test in the following commands.

```sh
export CONSUMER_FIXTURES=/absolute/path/from/smoke
npm run test:browser
ls "$CONSUMER_FIXTURES/package/"
```

The smoke script packs the existing `dist/` with scripts disabled. It checks the file list, installs that archive into fresh React 18 and 19 projects, tests ESM, CommonJS and UMD rendering, checks TypeScript declarations and CSS, builds hydration fixtures, and builds a Next.js App Router example. The consumer suite opens those fixtures on port 4192 in Chromium, Firefox and WebKit. Stop any server using old fixtures before rerunning the suite.

Keep the tested archive from `$CONSUMER_FIXTURES/package/` and record its checksum. A separate `npm pack` runs `prepack`, rebuilding the package. If the archive changes, repeat the consumer checks.

## Verify the site and Storybook

```sh
npm run build
npm run build-storybook
npm run test:catalog
npm run test:showcase
```

The showcase suite serves `dist-site/` and `storybook-static/` together on port 4191. The catalog check requires the freshly built Storybook index. The browser tests exercise examples, keyboard navigation, responsive layouts and selected accessibility checks. Manual checks with assistive technology complement these tests.

The shared workflow in `.github/workflows/verify.yml` also runs the packed runtime checks on its Node version matrix.

## Assemble GitHub Pages locally

Build the archived site in a separate checkout of `073de432fc4a66a4425d018eed95776e75a5cc7e` (v0.1.1) using its lockfile and `npm ci`, `npm run build`, and `npm run build-storybook`. Run the assembly from the verified release checkout.

```sh
node scripts/assemble-pages.mjs \
  --legacy /absolute/path/to/frozen-checkout \
  --release "$PWD" \
  --sha "$(git rev-parse HEAD)" \
  --output "$PWD/pages-output"
```

For an uncommitted local build, append `--dirty` to record that the build differs from the base commit. The script reads the stable version from the release checkout's `package.json`. It rejects prerelease versions, symbolic links inside build inputs, overlapping paths and missing entry pages. Validation failures preserve the last assembly.

| Path under the project site             | Content                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------- |
| `/` and `/storybook/`                   | Current release and its documentation                                   |
| `/0.1.1/` and `/0.1.1/storybook/`       | Archived release and its documentation                                  |
| `/0.2.0dev/` and `/0.2.0dev/storybook/` | Copies of the current builds for existing bookmarks                     |
| `/provenance.json`                      | Release versions, source commits, dirty flag and SHA-256 file inventory |

The archived homepage retains its original absolute links to the live Storybook. Open `/0.1.1/storybook/` under the project site for the archived component examples.

## Deployment and rollback

The manual `deploy.yml` workflow defaults to preparation only. It uses the verified build for the triggering commit and rebuilds the legacy site from its fixed commit. Before enabling publication, check for any competing deployment on the default branch that could overwrite the site.

The workflow retains `pages-assembly-SHA-RUN_ID` for 90 days. To roll back, verify the retained artifact against its manifest and deploy the whole assembly together. If it has expired, use the exact two commits recorded in the manifest and repeat verification.
