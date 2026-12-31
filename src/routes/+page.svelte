<script lang="ts">
	import { onMount } from 'svelte';
	import sampleImage from '../../docs/components/entry-card.webp';
	import {
		AppFooter,
		AppHeader,
		ConfirmDialog,
		EntryCard,
		GuideSection,
		MobileWarning,
		StarToast,
		TabBar,
		TwoPanelShell,
		createFooterStore,
		type EditorTab,
		type MenuGroup,
		type MoveDirection,
	} from '../lib/index.js';

	const footerStore = createFooterStore('smithui-demo:footer');
	onMount(footerStore.loadFromStorage);

	const tabs: EditorTab[] = [
		{ id: 'items', label: 'Items' },
		{ id: 'details', label: 'Details', group: 'more' },
		{ id: 'layout', label: 'Layout', group: 'appearance' },
	];
	const initialItems = () => [
		{ id: 1, label: 'First item' },
		{ id: 2, label: 'Second item' },
	];

	let activeTab = $state('items');
	let items = $state(initialItems());
	let nextId = 3;
	let note = $state('');
	let compact = $state(false);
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
		<AppHeader title="SmithUI" {menu} bind:menuButton primary={{ label: 'Add item', onSelect: addItem }} />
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
			{:else if activeTab === 'details'}
				<div class="editor-heading"><h2>Details</h2></div>
				<div class="editor-card editor-grid">
					<div class="editor-span">
						<label for="note">Note</label>
						<textarea id="note" bind:value={note}></textarea>
					</div>
					<label class="editor-span"><input type="checkbox" bind:checked={failDelete} /> Simulate a delete error</label>
				</div>
			{:else}
				<div class="editor-heading"><h2>Appearance</h2></div>
				<label><input type="checkbox" bind:checked={compact} /> Compact list</label>
				<label>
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
				<ul class="editor-card" style:gap={compact ? '0.25rem' : undefined}>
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
		<AppFooter hidden={$footerStore} onHide={toggleFooter}>
			<p class="font-medium text-gray-700">SmithUI demo</p>
		</AppFooter>
	{/snippet}
</TwoPanelShell>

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
