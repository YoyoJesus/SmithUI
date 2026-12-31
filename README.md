# SmithUI

Shared Svelte 5 components and Tailwind CSS v4 styles for the Toolsmith tools.

## Demo

Needs Node.js 22.17 or later. The demo page shows every component.

```sh
npm ci
npm run dev
```

## Use it in a tool

SmithUI is not published to npm, so each tool commits a packed copy in its `vendor/` directory.

1. In SmithUI, bump the version in `package.json`, then build and pack:

   ```sh
   npm run package
   npm pack --pack-destination /path/to/tool/vendor
   ```

2. In the tool, install the file, then commit it with `package.json` and the lockfile:

   ```sh
   npm install ./vendor/smithui-<version>.tgz
   ```

3. The first time, add the styles to `src/app.css`. They set global defaults for the page, inputs, labels and buttons, so remove the tool's own copies. Put any rules the tool keeps after these lines.

   ```css
   @import 'tailwindcss';
   @import 'smithui/styles.css';
   @source '../node_modules/smithui/dist/src';
   ```

## Components

Import everything from `smithui`. See [the demo page](src/routes/+page.svelte) for working examples.

### `AppHeader`

`title` is the page's `h1`, `brand` is the small line above it, and `links` sit beside the brand. Bind `menuButton` so you can move focus to it when the footer hides. Set `inert` until the page is ready, and use the children for messages below the bar. A menu item with `href` opens in a new tab, and a group's `class` can hide it at some widths.

<img src="docs/components/app-header.webp" width="820" alt="Header with the brand, a link, the title, a two-button control, an open More menu with grouped actions, and a blue Add item button">

### `AppFooter`

Set `name`, `version` and `repoUrl`, and put each extra credit in its own `<span>`. Dots separate them. `createFooterStore(key)` remembers whether the footer is hidden.

<img src="docs/components/app-footer.webp" width="1024" alt="Footer bar with the copyright, version and credits on the left, and GitHub and Hide footer buttons on the right">

### `TabBar`

Tabs with `group: 'more'` go in the More menu, and `group: 'appearance'` gets its own row. If the tabs control one panel, set `panelId` to that panel's `id` for ARIA tabs with arrow keys, and label the panel with `{panelId}-{tab id}`. Do not combine `panelId` with the More menu.

<img src="docs/components/tab-bar.webp" width="452" alt="Tab bar with Items selected, the More row open to show Details, and Layout in a separate Appearance row">

### `ColorField`

A swatch and a hex box for one color. `value` is always `#rrggbb`. A partly typed color is not saved.

<img src="docs/components/color-field.webp" width="480" alt="Color label with a hint, a dark blue swatch and a box with its hex value">

### `ConfirmDialog`

`onConfirm` returns `null` to close or an error message to stay open. It can return a promise.

<img src="docs/components/confirm-dialog.webp" width="560" alt="Dialog asking to delete sample data, with Cancel and red Delete sample data buttons">

### `EntryCard`

Use a keyed loop so focus follows a moved card. `onMove` receives `-1` or `1`. After a removal, focus goes to a neighboring card or the form's `editor-add` button. Set `removable` to `false` to disable Remove, for example on the last card.

<img src="docs/components/entry-card.webp" width="444" alt="Card numbered 2 with move up, move down and Remove buttons above a Name field">

### `MoveControls`

The move buttons on their own. Indexes start at zero.

<img src="docs/components/move-controls.webp" width="86" alt="Move up and move down buttons, with move up disabled for the first item">

### `GuideSection`

Goes below the editor. Pass list items to `steps`, `<div><dt><dd>` groups to `faq` and links to `links`. The children sit between the steps and the FAQ, with their own `h2`. The image shows at `width` pixels at most. `caption` can be a snippet, and `afterSteps` adds content below the steps.

<img src="docs/components/guide-section.webp" width="1024" alt="Section with numbered steps beside a sample image, a short text block, two questions side by side, and a row of links">

### `MobileWarning`

A dismissible warning for phones.

<img src="docs/components/mobile-warning.webp" width="390" alt="Yellow warning below the header at phone width, saying the site is designed for desktop, with a dismiss button">

### `PreviewPanel`

Shows Typst source or a compiled SVG with zoom, page and fullscreen controls. It fills its container's height from the `lg` breakpoint. `baseWidth` is the page width in pixels at 100% zoom, and `previewError` replaces the preview with a message. The SVG is inserted as HTML, so pass only output from the Typst renderer.

<img src="docs/components/preview-panel.webp" width="592" alt="Gray panel titled Sample Preview with zoom, fit, fullscreen and page buttons above the first page of a two-page document">

### `SegmentedControl`

Picks one of a few options, such as a mode in the header.

<img src="docs/components/segmented-control.webp" width="190" alt="Two joined buttons, Comfortable selected and Compact not selected">

### `StarToast`

The tool decides when to show it. `hasSeenStarPrompt` and `markStarPromptSeen` remember it.

<img src="docs/components/star-toast.webp" width="352" alt="Toast asking for a star on GitHub, with a Star on GitHub button and a dismiss button">

### `TwoPanelShell`

Pass `right` for a white panel, or `preview` for content with its own frame, such as `PreviewPanel`. Set `mobilePanel` to `left` or `right` to show one panel on phones, and `inert` until the page is ready.

<img src="docs/components/two-panel-shell.webp" width="1024" alt="Page with a header, an editor panel beside a preview panel, and a footer">

### Form styles

Inputs, selects, textareas, labels and file, color, checkbox, radio and range inputs are styled without classes. These rules are not in a cascade layer, so end a utility with `!` to override one. Add these classes for the rest:

| Class                                                     | Use                                                               |
| --------------------------------------------------------- | ----------------------------------------------------------------- |
| `editor-form`, `editor-heading`                           | A tab's form and its title row                                    |
| `editor-card`, `editor-section`                           | Gray and white section cards                                      |
| `editor-subheading`, `editor-description`, `editor-empty` | Card titles, help text and empty lists                            |
| `editor-grid`, `editor-grid-wide`, `editor-span`          | Two columns, two thirds to one third, and a field that spans both |
| `editor-add`, `editor-action`, `editor-action-danger`     | Small buttons                                                     |
| `editor-choice`                                           | A label or button that picks one option                           |
| `editor-check`                                            | A label with a checkbox                                           |

<img src="docs/components/form-styles.webp" width="498" alt="Gray card with text, select, date, file, range, color and checkbox fields">

### Helpers

`removeOwnedStorageKeys(storage, keys)` clears a tool's saved data and reports any failures.

## License

[GPL-3.0](LICENSE)
