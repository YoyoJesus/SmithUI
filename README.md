# SmithUI

Shared Svelte 5 components and Tailwind CSS v4 styles for Toolsmith. The library uses TypeScript and Svelte runes and is licensed under GPL-3.0.

## Demo

Use Node.js 22.17 or later.

```sh
npm ci
npm run dev
```

The demo includes reorderable cards, form fields, panel previews, a collapsible footer, a mobile warning, and a star prompt. Open **More → Details** in the section navigation to enable a simulated delete error. Use **More → Delete sample data** in the header to try confirmation, cancellation, and the empty state.

## Install in a tool

From a checkout of SmithUI, build and pack it. Replace `/path/to/tool` with the consuming project's path and create its `vendor` directory first.

```sh
npm ci
npm run package
npm pack --pack-destination /path/to/tool/vendor
```

From the tool project, install the resulting file and commit the tarball alongside the updated `package.json` and lockfile.

```sh
npm install ./vendor/smithui-0.2.0.tgz
```

Use Svelte 5.20 or later and Tailwind CSS v4. In the tool's `src/app.css`, add the import and source directive after the existing Tailwind import. Adjust the source path if the stylesheet lives elsewhere.

```css
@import 'tailwindcss';
@import 'smithui/styles.css';
@source '../node_modules/smithui/dist/src';
```

Import the stylesheet once from the root layout. SmithUI styles include global defaults for the page, form inputs, labels, and buttons. Remove duplicate copies of these defaults when migrating a tool.

SmithUI is private and this package is distributed as a tarball. Vercel or another build host needs access to the consuming repository and its committed tarball. An environment that generates the tarball from source also needs authenticated read access to the private SmithUI repository. Keep that credential in the host's secret store.

## Components

Import these names from `smithui`. The snippets below use application-owned functions and state.

```svelte
<AppHeader
	title="Example tool"
	menu={[{ label: 'View', items: [{ label: 'Show footer', onSelect: showFooter }] }]}
	primary={{ label: 'Add item', onSelect: addItem }}
	bind:menuButton
/>

<AppFooter {hidden} onHide={hideFooter}>
	<p>Example tool</p>
</AppFooter>

<TabBar
	tabs={[
		{ id: 'items', label: 'Items' },
		{ id: 'details', label: 'Details', group: 'more' },
	]}
	bind:activeTab
/>

<ConfirmDialog bind:open title="Delete item?" confirmLabel="Delete item" onConfirm={deleteItem}>
	<p>This removes the selected item.</p>
</ConfirmDialog>

<EntryCard {index} {count} label="item" onMove={moveItem} onRemove={removeItem}>
	<label for="name">Name</label>
	<input id="name" bind:value={name} />
</EntryCard>

<MoveControls {index} {count} label="item" onMove={moveItem} />
<MobileWarning />
<StarToast bind:open={starOpen} title="Example tool" {repoUrl} />

<TwoPanelShell>
	{#snippet header()}<AppHeader title="Example tool" menu={[]} />{/snippet}
	{#snippet left()}<p>Editor</p>{/snippet}
	{#snippet right()}<p>Preview</p>{/snippet}
	{#snippet footer()}<AppFooter hidden={false} onHide={hideFooter}>Credits</AppFooter>{/snippet}
</TwoPanelShell>
```

- **AppHeader and AppFooter** share the header menu and a hideable footer. Provide credits through the footer's children and optional `attribution` snippet. In the hide callback, focus the header's bound `menuButton` so keyboard users can show the footer again. `createFooterStore(key)` provides optional browser persistence.
- **TabBar** keeps primary sections visible and puts `more` sections behind a disclosure. Use `group: 'appearance'` for the separate appearance row. Render the current panel based on `activeTab`.
- **ConfirmDialog** traps Tab, dismisses on Escape, and restores focus to the opener. Return `null` from `onConfirm` to close or return an error message to keep the dialog open. It can also return a promise, and the dialog stays open with its buttons disabled until it settles. `removeOwnedStorageKeys(storage, keys)` reports storage removals and failures for keys passed by the tool.
- **EntryCard and MoveControls** provide numbered cards and keyboard-friendly ordering. Indexes are zero-based. The move callback receives `-1` or `1`. Render cards in a keyed loop so focus follows the reordered card.
- **MobileWarning and StarToast** provide a dismissible phone warning and a GitHub star prompt. The tool supplies the repo URL and prompt timing. `hasSeenStarPrompt(storage, key)` and `markStarPromptSeen(storage, key)` provide optional persistence.
- **TwoPanelShell** stacks panels on narrow screens and scrolls them independently on desktop. Set `mobilePanel` to `left` or `right` to show only that panel on narrow screens. Put form content inside `.editor-form` and use `.editor-card`, `.editor-heading`, and `.editor-grid` for the shared form layouts.

## Source

Extracted from ResumeSmith, EmailSmith, CardSmith, CertSmith, and ProjectSmith. ResumeSmith supplied the visual reference. Its `aria-current` section navigation and More disclosure match CertSmith and ProjectSmith. CardSmith and EmailSmith use ARIA tablists with arrow-key navigation. SmithUI uses the ResumeSmith navigation and takes section groups from the caller. The footer supports ResumeSmith's optional attribution layout and the simpler credits used elsewhere.

PDF and Typst previews, product forms, template and import flows, backups, and tool-specific data and storage keys stay in the tools. Prompt timing and data deletion rules also belong to each tool. See [LICENSE](LICENSE) for the GPL-3.0 terms.
