<img src="https://raw.githubusercontent.com/xhu96/bauhaus-ui-library/v0.2.0/assets/banner.svg" width="100%" alt="Bauhaus UI" />

# Bauhaus UI

A React component library built around a small set of shapes, a grid and three primary colors.
The same circle, square and triangle show up in the controls, the pattern generator and Bau, the library’s dog.

[Release 0.2.0](https://github.com/xhu96/bauhaus-ui-library/releases/tag/v0.2.0) · [Components](#components) · [Upgrading from 0.1.1](#migrating-from-011) · [Run locally](#run-the-showcase-locally)

## Installation

Install the package from the GitHub release in a React 18 or 19 project. Use matching versions of React and React DOM and Node.js 20 or later.

```bash
npm install https://github.com/xhu96/bauhaus-ui-library/releases/download/v0.2.0/bauhaus-ui-library-0.2.0.tgz
```

Import the stylesheet once at your app’s entry point. The package includes the compiled CSS and TypeScript declarations. You can use it without installing Tailwind.

```tsx
import { Button, FormField, Input, Switch } from 'bauhaus-ui-library'
import 'bauhaus-ui-library/styles.css'

export function PrintSettings() {
  return (
    <form style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
      <FormField label="Copies" required>
        <Input name="copies" type="number" min={1} defaultValue={3} />
      </FormField>
      <FormField label="Print in color">
        <Switch name="color" defaultChecked />
      </FormField>
      <Button type="reset" variant="outline">
        Restore defaults
      </Button>
    </form>
  )
}
```

Try changing the number of copies and switching off color. **Restore defaults** resets both fields through the browser’s native form handling.

## Components

| Group                  | Components                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| **Foundations**        | `Shape`, `ShapeLogo`, `GeometricPattern`, `BauhausMascot`                                        |
| **Core**               | `Button`, `Card` (+ `CardHeader`/`CardTitle`/`CardDescription`/`CardBody`/`CardFooter`)          |
| **Form**               | `FormField`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`/`RadioGroup`, `Switch`, `Slider` |
| **Display & feedback** | `Badge`, `Tag`, `Avatar`, `Alert`, `Progress`, `Spinner`, `Divider`, `Tooltip`                   |
| **Navigation**         | `Tabs`, `Accordion`, `Navbar`, `Pagination`, `Breadcrumb`                                        |
| **Overlay**            | `Modal`, `Drawer`, `Toast` (`ToastProvider` + `useToast`)                                        |

For a working example, see [Workspace Settings](https://github.com/xhu96/bauhaus-ui-library/blob/v0.2.0/src/examples/SettingsExample.tsx).
It uses `keepMounted` on tab panels to preserve edits while you switch tabs. Hidden panels stay mounted, so their effects keep running.

## Bau

<img src="https://raw.githubusercontent.com/xhu96/bauhaus-ui-library/v0.2.0/assets/bau.svg" width="180" align="right" alt="Bau resting a paw on a cursor" />

`BauhausMascot` renders inline SVG. The four poses share a single head with six expressions.
The `scene` prop adds a baseline and, in the sitting pose, a pointer under Bau’s paw.

```tsx
import { BauhausMascot } from 'bauhaus-ui-library'

export function Bau() {
  return <BauhausMascot pose="sitting" expression="playful" direction="left" scene width={240} />
}
```

Use `variant="portrait"` for just the head. Pass a `label` when the illustration conveys information. Otherwise it stays hidden from screen readers.

<br clear="right" />

## Theming

Set `data-bui-theme="dark"` on the document or a single section. A nested `data-bui-theme="light"` switches back to the light palette. The legacy `.dark` class still works.

Override tokens after the stylesheet import. Colors use space-separated RGB channels, so the same token works with different opacities.

```css
.print {
  --bui-border-width: 3px;
  --bui-shadow-offset: 4px;
  --bui-blue: 12 59 147;
}
```

| Token           | Light     | Dark      |
| --------------- | --------- | --------- |
| `--bui-red`     | `#ED301C` | `#ED301C` |
| `--bui-blue`    | `#123DCC` | `#123DCC` |
| `--bui-yellow`  | `#FFCA00` | `#FFCA00` |
| `--bui-paper`   | `#F7F5ED` | `#161412` |
| `--bui-surface` | `#FFFFFF` | `#26231F` |
| `--bui-ink`     | `#141411` | `#F7F5ED` |

For text on paper, use `--bui-red-ink`, `--bui-blue-ink` or `--bui-yellow-ink`.
The demo uses Outfit Variable. The library loads no fonts. Set `--bui-font-display`, `--bui-font-sans` and `--bui-font-mono` to use your own.

## Migrating from 0.1.1

- `Switch` now renders a native checkbox with switch semantics. Use `useRef<HTMLInputElement>(null)` for the input ref and update selectors that targeted a button.
- `Progress` forwards refs and DOM props to the element with `role="progressbar"`.
- For `Accordion`, use a string for `value` and `defaultValue` in single mode and an array of strings in multiple mode.
- Native form reset restores uncontrolled defaults. Reset controlled values in application state.
- The compiled stylesheet targets Safari 16.4+, Chrome 111+ and Firefox 128+. Utilities now use the `bui-` prefix. Revisit overrides for the new palette, 2px borders and flat surfaces.

See the [migration notes](https://github.com/xhu96/bauhaus-ui-library/blob/main/CHANGELOG.md#migration-notes) and [consumer examples](https://github.com/xhu96/bauhaus-ui-library/blob/main/docs/compatibility.md).

## Run the showcase locally

Use Node 24 to match CI. The build tools also support Node 20.19+ and 22.12+.

```bash
git clone --branch v0.2.0 https://github.com/xhu96/bauhaus-ui-library.git
cd bauhaus-ui-library
npm ci
npm run build
npm run build-storybook
npm run preview:showcase
```

Open `http://127.0.0.1:4191/`. Use the arrows to switch between Bau, the
original geometric grid and Bau in motion. **View all** expands eight examples to all 30
component families. The search and diagonal arrows open the local Storybook docs.

- `/bau/` shows the SVG mascot in four poses and six expressions.
- `/examples/settings/` combines forms, tabs, validation, discard confirmation and member search. The example saves changes in browser storage.
- `src/examples/Onboarding.tsx` demonstrates installation and native form submission.

The preview server reads the built files. Rebuild after edits, or run `npm run dev` and
`npm run storybook` in separate terminals. Vite redirects documentation links to the
local Storybook development server on port 6006.

## Packaging

Run `npm pack` to build a local archive. It includes ES modules, CommonJS, a UMD build, types and CSS.
For the UMD build, provide `React` and `ReactDOM` as browser globals.

See [Contributing](https://github.com/xhu96/bauhaus-ui-library/blob/main/CONTRIBUTING.md) for development commands and [Release checks](https://github.com/xhu96/bauhaus-ui-library/blob/main/docs/release-verification.md) for the package and browser tests.

## License

[MIT](https://github.com/xhu96/bauhaus-ui-library/blob/main/LICENSE)
