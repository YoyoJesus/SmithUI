<script lang="ts">
	import { onMount } from 'svelte';
	import sampleImage from '../../docs/components/entry-card.webp';
	import {
		AppFooter,
		AppHeader,
		ColorField,
		ConfirmDialog,
		EntryCard,
		GuideSection,
		MobileWarning,
		PreviewPanel,
		SegmentedControl,
		StarToast,
		TabBar,
		TwoPanelShell,
		createFooterStore,
		type CompiledPreview,
		type EditorTab,
		type MenuGroup,
		type MoveDirection,
	} from '../lib/index.js';

	const footerStore = createFooterStore('smithui-demo:footer');
	onMount(footerStore.loadFromStorage);

	const tabs: EditorTab[] = [
		{ id: 'items', label: 'Items' },
		{ id: 'fields', label: 'Fields' },
		{ id: 'details', label: 'Details', group: 'more' },
		{ id: 'layout', label: 'Layout', group: 'appearance' },
	];
	const initialItems = () => [
		{ id: 1, label: 'First item' },
		{ id: 2, label: 'Second item' },
	];

	const documentTabs: EditorTab[] = [
		{ id: 'preview', label: 'Preview' },
		{ id: 'code', label: 'Code' },
	];
	// Shaped like the Typst renderer's output: one group per page, stacked in a single SVG.
	const samplePages = ['First page', 'Second page'];
	const samplePreview: CompiledPreview = {
		svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612 1584">${samplePages
			.map(
				(text, index) =>
					`<g class="typst-page" transform="translate(0, ${index * 792})"><text x="72" y="96" font-size="28">${text}</text></g>`,
			)
			.join('')}</svg>`,
		pages: samplePages.map(() => ({ width: 612, height: 792 })),
	};

	let activeTab = $state('items');
	let documentTab = $state('preview');
	let items = $state(initialItems());
	let nextId = 3;
	let note = $state('');
	const densities = [
		{ id: 'comfortable', label: 'Comfortable' },
		{ id: 'compact', label: 'Compact' },
	] as const;
	const sizes = [
		{ id: 'small', label: 'Small', hint: 'Fits a pocket' },
		{ id: 'large', label: 'Large', hint: 'Fits a folder' },
	];
	let density = $state<(typeof densities)[number]['id']>('comfortable');
	let size = $state('small');
	let color = $state('#22327f');
	let mobilePanel = $state<'left' | 'right'>();
	let confirmOpen = $state(false);
	let failDelete = $state(false);
	let toastOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();
	let menu = $derived<MenuGroup[]>([
		{
			label: 'View',
			items: [
				{
					label: $footerStore ? 'Show footer' : 'Hide footer',
					hint: 'Toggle the credits below the panels',
					onSelect: toggleFooter,
				},
				{ label: 'Show star prompt', onSelect: () => (toastOpen = true) },
				{ label: 'More free tools', hint: 'Opens Toolsmith in a new tab', href: 'https://www.toolsmith.online/' },
			],
		},
		{
			label: 'Your data',
			items: [
				{
					label: 'Delete sample data',
					hint: 'Clear the items and the note',
					danger: true,
					onSelect: () => (confirmOpen = true),
				},
			],
		},
	]);

	function toggleFooter() {
		footerStore.toggle();
		footerStore.saveToStorage();
		menuButton?.focus();
	}

	function addItem() {
		items.push({ id: nextId, label: `Item ${nextId}` });
		nextId += 1;
		activeTab = 'items';
	}

	function move(index: number, direction: MoveDirection) {
		const [item] = items.splice(index, 1);
		items.splice(index + direction, 0, item);
	}

	async function clear() {
		await new Promise((resolve) => setTimeout(resolve, 300));
		if (failDelete) return 'Sample data could not be deleted.';
		items = [];
		note = '';
		return null;
	}
</script>

<svelte:head>
	<title>SmithUI demo</title>
</svelte:head>

<TwoPanelShell {mobilePanel}>
	{#snippet header()}
		<AppHeader
			brand="SmithUI"
			title="Shared components"
			{menu}
			bind:menuButton
			primary={{ label: 'Add item', onSelect: addItem }}
		>
			{#snippet links()}<a href="#guide">How it works</a>{/snippet}
			{#snippet viewActions()}<SegmentedControl
					label="List density"
					options={densities}
					bind:value={density}
				/>{/snippet}
		</AppHeader>
		<MobileWarning />
	{/snippet}

	{#snippet left()}
		<TabBar {tabs} bind:activeTab />
		<div class="editor-form">
			{#if activeTab === 'items'}
				<div class="editor-heading"><h2>Sample items</h2></div>
				{#each items as item, index (item.id)}
					<EntryCard
						{index}
						count={items.length}
						label={item.label}
						onMove={(direction) => move(index, direction)}
						onRemove={() => (items = items.filter(({ id }) => id !== item.id))}
					>
						<label for="item-{item.id}">Name</label>
						<input id="item-{item.id}" bind:value={item.label} />
					</EntryCard>
				{:else}
					<p class="editor-empty">No items. Use Add item to create one.</p>
				{/each}
			{:else if activeTab === 'fields'}
				<div class="editor-heading"><h2>Fields</h2></div>
				<section class="editor-card" aria-labelledby="sample-fields">
					<h3 id="sample-fields" class="editor-subheading">Inputs</h3>
					<div class="editor-grid">
						<div>
							<label for="sample-text">
								Text <span class="font-normal text-gray-500">(optional)</span>
							</label>
							<input id="sample-text" placeholder="Jane Doe" />
						</div>
						<div>
							<label for="sample-select">Select</label>
							<select id="sample-select"><option>First option</option><option>Second option</option></select>
						</div>
						<div>
							<label for="sample-date">Date</label>
							<input id="sample-date" type="date" />
						</div>
						<div>
							<label for="sample-file">File</label>
							<input id="sample-file" type="file" />
						</div>
						<div class="editor-span">
							<label for="sample-range">Range</label>
							<input id="sample-range" type="range" />
						</div>
						<div class="editor-span">
							<ColorField label="Color" hint="Pick one or type a hex value" bind:value={color} />
						</div>
						<label class="editor-check editor-span"><input type="checkbox" /> Checkbox</label>
					</div>
				</section>
				<fieldset class="editor-card">
					<legend class="sr-only">Size</legend>
					<p class="editor-subheading" aria-hidden="true">Size</p>
					<div class="editor-grid">
						{#each sizes as option (option.id)}
							<label class="editor-choice">
								<input type="radio" value={option.id} bind:group={size} class="mt-0.5" />
								<span>
									<span class="block">{option.label}</span>
									<span class="block text-xs font-normal text-gray-500">{option.hint}</span>
								</span>
							</label>
						{/each}
					</div>
				</fieldset>
			{:else if activeTab === 'details'}
				<div class="editor-heading"><h2>Details</h2></div>
				<div class="editor-card editor-grid">
					<div class="editor-span">
						<label for="note">Note</label>
						<textarea id="note" bind:value={note}></textarea>
					</div>
					<label class="editor-check editor-span">
						<input type="checkbox" bind:checked={failDelete} /> Simulate a delete error
					</label>
				</div>
			{:else}
				<div class="editor-heading"><h2>Appearance</h2></div>
				<label class="editor-check">
					<input
						type="checkbox"
						checked={mobilePanel !== undefined}
						onchange={(event) => (mobilePanel = event.currentTarget.checked ? 'left' : undefined)}
					/>
					One panel at a time on phones
				</label>
				{#if mobilePanel}
					<button type="button" class="editor-action self-start lg:hidden" onclick={() => (mobilePanel = 'right')}>
						Open preview
					</button>
				{/if}
			{/if}
		</div>
	{/snippet}

	{#snippet right()}
		<div class="editor-form">
			<div class="editor-heading">
				<h2>Preview</h2>
				{#if mobilePanel}
					<button type="button" class="editor-action lg:hidden" onclick={() => (mobilePanel = 'left')}>
						Back to editor
					</button>
				{/if}
			</div>
			{#if items.length}
				<ul class="editor-card" style:gap={density === 'compact' ? '0.25rem' : undefined}>
					{#each items as item (item.id)}
						<li>{item.label}</li>
					{/each}
				</ul>
			{:else}
				<p class="editor-empty">No items to preview.</p>
			{/if}
			{#if note}<p class="editor-description">{note}</p>{/if}
		</div>
	{/snippet}

	{#snippet footer()}
		<AppFooter
			hidden={$footerStore}
			onHide={toggleFooter}
			name="SmithUI"
			version="Demo"
			repoUrl="https://github.com/YoyoJesus/SmithUI"
		>
			<span>by <a href="https://asternberg.xyz" target="_blank" rel="noopener noreferrer">Austin Sternberg</a></span>
			<span>The footer choice is saved in this browser.</span>
		</AppFooter>
	{/snippet}
</TwoPanelShell>

<section aria-label="Document preview" class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
	<TabBar tabs={documentTabs} bind:activeTab={documentTab} panelId="sample-document" />
	<div id="sample-document" role="tabpanel" aria-labelledby="sample-document-{documentTab}" class="lg:h-[40rem]">
		<PreviewPanel
			showCode={documentTab === 'code'}
			typstCode={samplePages.join('\n#pagebreak()\n')}
			preview={samplePreview}
			isPreviewLoading={false}
			documentLabel="Sample"
		/>
	</div>
</section>

<GuideSection
	id="guide"
	title="How to use the demo"
	image={{ src: sampleImage, alt: 'Card numbered 2 with a Name field', width: 444, height: 168 }}
	caption="An entry card from this page."
>
	{#snippet steps()}
		<li>Select <strong>Add item</strong> to create an entry card.</li>
		<li>Move or remove cards in the editor panel.</li>
		<li>Check the list in the preview panel.</li>
	{/snippet}

	<h2>What the demo covers</h2>
	<p>Every component is on this page with sample data.</p>

	{#snippet faq()}
		<div>
			<dt>Are the items saved?</dt>
			<dd>No. Reloading the page restores the sample items.</dd>
		</div>
		<div>
			<dt>Does the footer stay hidden?</dt>
			<dd>Yes. That choice is kept in this browser's local storage.</dd>
		</div>
	{/snippet}

	{#snippet links()}
		<a href="https://github.com/YoyoJesus/SmithUI">SmithUI on GitHub</a>
		<a href="https://www.toolsmith.online/" target="_blank" rel="noopener noreferrer">More free tools</a>
	{/snippet}
</GuideSection>

<ConfirmDialog bind:open={confirmOpen} title="Delete sample data?" confirmLabel="Delete sample data" onConfirm={clear}>
	<p>This clears the sample items and the note.</p>
</ConfirmDialog>
<StarToast bind:open={toastOpen} title="SmithUI" repoUrl="https://github.com/YoyoJesus/SmithUI" />
