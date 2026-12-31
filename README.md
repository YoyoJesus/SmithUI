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

3. The first time, add the styles to `src/app.css`. They set global defaults for the page, inputs, labels and buttons, so remove the tool's own copies.

   ```css
   @import 'tailwindcss';
   @import 'smithui/styles.css';
   @source '../node_modules/smithui/dist/src';
   ```

## Components

Import everything from `smithui`. See [the demo page](src/routes/+page.svelte) for working examples.

### `AppHeader`

Bind `menuButton` so you can move focus to it when the footer hides.

<img src="docs/components/app-header.webp" width="640" alt="Header with the tool title, an open More menu with grouped actions, and a blue Add item button">

### `AppFooter`

Put credits in the children. `createFooterStore(key)` remembers whether it is hidden.

<img src="docs/components/app-footer.webp" width="1024" alt="Footer bar with a credit line on the left and a Hide footer button on the right">

### `TabBar`

Tabs with `group: 'more'` go in the More menu, and `group: 'appearance'` gets its own row.

<img src="docs/components/tab-bar.webp" width="452" alt="Tab bar with Items selected, the More row open to show Details, and Layout in a separate Appearance row">

### `ConfirmDialog`

`onConfirm` returns `null` to close or an error message to stay open. It can return a promise.

<img src="docs/components/confirm-dialog.webp" width="560" alt="Dialog asking to delete sample data, with Cancel and red Delete sample data buttons">

### `EntryCard`

Use a keyed loop so focus follows a moved card. `onMove` receives `-1` or `1`.

<img src="docs/components/entry-card.webp" width="444" alt="Card numbered 2 with move up, move down and Remove buttons above a Name field">

### `MoveControls`

The move buttons on their own. Indexes start at zero.

<img src="docs/components/move-controls.webp" width="86" alt="Move up and move down buttons, with move up disabled for the first item">

### `GuideSection`

Goes below the editor. Pass list items to `steps`, `<div><dt><dd>` groups to `faq` and links to `links`. The children sit between the steps and the FAQ, with their own `h2`. The image shows at `width` pixels at most.

<img src="docs/components/guide-section.webp" width="1024" alt="Section with numbered steps beside a sample image, a short text block, two questions side by side, and a row of links">

### `MobileWarning`

A dismissible warning for phones.

<img src="docs/components/mobile-warning.webp" width="390" alt="Yellow warning below the header at phone width, saying the site is designed for desktop, with a dismiss button">

### `StarToast`

The tool decides when to show it. `hasSeenStarPrompt` and `markStarPromptSeen` remember it.

<img src="docs/components/star-toast.webp" width="352" alt="Toast asking for a star on GitHub, with a Star on GitHub button and a dismiss button">

### `TwoPanelShell`

Set `mobilePanel` to `left` or `right` to show one panel on phones.

<img src="docs/components/two-panel-shell.webp" width="1024" alt="Page with a header, an editor panel beside a preview panel, and a footer">

### Helpers

`removeOwnedStorageKeys(storage, keys)` clears a tool's saved data and reports any failures.

## License

[GPL-3.0](LICENSE)
