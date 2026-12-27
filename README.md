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

| Component       | Good to know                                                                                   |
| --------------- | ---------------------------------------------------------------------------------------------- |
| `AppHeader`     | Bind `menuButton` so you can move focus to it when the footer hides.                           |
| `AppFooter`     | Put credits in the children. `createFooterStore(key)` remembers whether it is hidden.          |
| `TabBar`        | Tabs with `group: 'more'` go in the More menu, and `group: 'appearance'` gets its own row.     |
| `ConfirmDialog` | `onConfirm` returns `null` to close or an error message to stay open. It can return a promise. |
| `EntryCard`     | Use a keyed loop so focus follows a moved card. `onMove` receives `-1` or `1`.                 |
| `MoveControls`  | The move buttons on their own. Indexes start at zero.                                          |
| `MobileWarning` | A dismissible warning for phones.                                                              |
| `StarToast`     | The tool decides when to show it. `hasSeenStarPrompt` and `markStarPromptSeen` remember it.    |
| `TwoPanelShell` | Set `mobilePanel` to `left` or `right` to show one panel on phones.                            |

`removeOwnedStorageKeys(storage, keys)` clears a tool's saved data and reports any failures.

## License

[GPL-3.0](LICENSE)
