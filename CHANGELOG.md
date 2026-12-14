# Changelog

All notable changes to this project are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-14

### Added

- `BauhausMascot` renders Bau as inline SVG with four poses, six expressions, two directions and a portrait variant.
- Button intent, nested density settings, vertical tabs, controlled accordions and optional `keepMounted` panels for drafts.
- Optional `portalContainer` for overlays, translated control labels and theme scopes for light and dark sections.
- A responsive gallery with 30 component families, a manual artwork selector, documentation search, and working Settings and native form examples.
- CommonJS and ESM entry points with separate TypeScript declarations, a UMD export and typed stylesheet imports.

### Changed

- Updated the default palette, typography, border widths and shadows. Use the public CSS variables to customize the theme.
- Compiled the scoped stylesheet with Tailwind 4 and kept React and React DOM as peers.
- Bundled icon, focus and class-merging helpers without requiring separate installations of their packages.
- Added package verification for React 18 and 19, server rendering, hydration, Next.js, TypeScript and three browser engines.

### Fixed

- Form labels, hints, errors and required states now propagate to compatible controls.
- Dialogs trap focus and restore it on close. Tooltip descriptions follow focus and preserve existing descriptions.
- Native controls submit and reset with their form. Tabs skip disabled triggers and support Home and End.
- Avatar images recover after a source change. Navigation wraps on narrow screens and long notification stacks scroll.

### Migration notes

- Compiled CSS now targets Safari 16.4+, Chrome 111+ and Firefox 128+; consumers still import the
  same stylesheet without installing Tailwind. Utilities use a `bui-` prefix. See [compiler compatibility](docs/tailwind-build.md).
- `Switch` now forwards its ref to a native `HTMLInputElement`, replacing the old button target.
  Update `useRef<HTMLButtonElement>` to `useRef<HTMLInputElement>` and avoid private DOM selectors.
  Checkbox and Radio refs also target inputs. Uncontrolled form reset restores defaults.
  Controlled fields require the caller to reset their state.
- `Progress` forwards its ref, attributes, handlers and styles to the actual `role="progressbar"`
  element, rather than its surrounding label/layout wrapper. Select or wrap a separate layout
  element when needed; do not rely on the old private DOM structure.
- Theme scopes support `data-bui-theme="light|dark"` and legacy `.dark`. Overlays accept
  optional `portalContainer`; assign a real container after mounting and keep it outside
  transformed/clipping ancestors. See [compatibility and examples](docs/compatibility.md).
- For `Accordion`, pass a string to `value` or `defaultValue` in single mode and an array of strings for `type="multiple"`.

## [0.1.1] - 2026-06-18

### Added

- Exported `Status` type (`'info' | 'success' | 'warning' | 'danger'`), shared by `Alert` and `Toast`.

### Changed

- Bundle the published type declarations into a single `dist/index.d.ts` (previously 32 per-file
  declarations), exposing only the intended public API surface.

### Fixed

- Demo site & docs: complete the four-shape logo mark by adding the yellow cross in the README
  banner, the footer and the Storybook intro, and add a favicon. (No change to the exported
  `ShapeLogo`, which already renders the full mark.)

## [0.1.0] - 2026-06-15

### Added

- Initial release: 29 accessible React + TypeScript components — geometric primitives
  (`Shape`, `ShapeLogo`, `GeometricPattern`), forms, feedback, navigation and overlays.
- Built-in light and dark theming driven by a single `.dark` class.
- Storybook with stories for every component, plus Introduction and Design-tokens pages and a
  dark-mode toolbar toggle.
- ESM + UMD builds with bundled type declarations and a self-contained `styles.css`.

[0.2.0]: https://github.com/xhu96/bauhaus-ui-library/releases/tag/v0.2.0
[0.1.1]: https://github.com/xhu96/bauhaus-ui-library/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/xhu96/bauhaus-ui-library/releases/tag/v0.1.0
