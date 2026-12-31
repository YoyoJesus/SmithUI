<script lang="ts">
	import { nextMenuIndex } from '../menu-navigation.js';
	import { groupTabs, type EditorTab } from '../tab-groups.js';

	let {
		tabs,
		activeTab = $bindable(),
		panelId,
	}: { tabs: readonly EditorTab[]; activeTab: string; panelId?: string } = $props();

	const id = $props.id();
	let groups = $derived(groupTabs(tabs));
	let moreOpen = $state(false);
	let nav = $state<HTMLElement>();
	let moreButton = $state<HTMLButtonElement>();
	let activeInMore = $derived(groups.more.find((tab) => tab.id === activeTab));

	// The disclosure stays open until the person closes it, so picking a section never shifts the layout.
	function onMoreKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !moreOpen || !nav?.contains(document.activeElement)) return;
		event.preventDefault();
		moreOpen = false;
		moreButton?.focus();
	}

	const tabKeys: Record<string, string> = { ArrowRight: 'ArrowDown', ArrowLeft: 'ArrowUp', Home: 'Home', End: 'End' };

	// With a panel, arrow keys move between tabs and select them, following the WAI-ARIA tabs pattern.
	function onTabKeydown(event: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		const buttons = Array.from(nav?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []);
		const next = nextMenuIndex(tabKeys[event.key], buttons.indexOf(event.currentTarget), buttons.length);
		if (next === null) return;
		event.preventDefault();
		buttons[next].focus();
		buttons[next].click();
	}
</script>

{#snippet tabButton(tab: EditorTab)}
	<button
		type="button"
		class="tab text-sm {activeTab === tab.id
			? 'bg-white text-blue-700 shadow-sm ring-1 ring-blue-200'
			: 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'}"
		onclick={() => (activeTab = tab.id)}
		{...panelId
			? {
					role: 'tab',
					id: `${panelId}-${tab.id}`,
					'aria-selected': activeTab === tab.id,
					'aria-controls': panelId,
					tabindex: activeTab === tab.id ? 0 : -1,
					onkeydown: onTabKeydown,
				}
			: { 'aria-current': activeTab === tab.id ? 'true' : undefined }}
	>
		{tab.label}
	</button>
{/snippet}

<svelte:window onkeydown={onMoreKeydown} />

<nav
	bind:this={nav}
	class="mb-5 space-y-2 border-b border-gray-200 pb-4"
	role={panelId ? 'tablist' : undefined}
	aria-label="Editor sections"
>
	<div class="track" role={panelId ? 'presentation' : 'group'} aria-label={panelId ? undefined : 'Content'}>
		{#each groups.primary as tab (tab.id)}
			{@render tabButton(tab)}
		{/each}
		{#if groups.more.length > 0}
			<button
				bind:this={moreButton}
				type="button"
				class="tab text-sm inline-flex items-center gap-1 {activeInMore && !moreOpen
					? 'bg-white text-blue-700 shadow-sm ring-1 ring-blue-200'
					: 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'}"
				aria-expanded={moreOpen}
				aria-controls={moreOpen ? `${id}-more` : undefined}
				onclick={() => (moreOpen = !moreOpen)}
			>
				More{#if activeInMore && !moreOpen}<span class="sr-only">, current section:</span>
					<span aria-hidden="true">·</span>
					{activeInMore.label}{/if}
				<svg
					class="disclosure-chevron h-4 w-4"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<path stroke-linecap="round" stroke-linejoin="round" d="m5 7.5 5 5 5-5" />
				</svg>
			</button>
		{/if}
	</div>
	{#if moreOpen}
		<div id={`${id}-more`} class="track more-track" role="group" aria-label="More content sections">
			{#each groups.more as tab (tab.id)}
				{@render tabButton(tab)}
			{/each}
		</div>
	{/if}
	{#if groups.appearance.length > 0}
		<div
			class="flex items-center gap-2"
			role={panelId ? 'presentation' : 'group'}
			aria-labelledby={panelId ? undefined : `${id}-appearance`}
		>
			<p id={`${id}-appearance`} class="appearance-label" aria-hidden={panelId ? 'true' : undefined}>Appearance</p>
			<div class="track">
				{#each groups.appearance as tab (tab.id)}
					{@render tabButton(tab)}
				{/each}
			</div>
		</div>
	{/if}
</nav>

<style>
	.disclosure-chevron {
		transform: rotate(0deg);
	}

	button[aria-expanded='true'] .disclosure-chevron {
		transform: rotate(180deg);
	}

	/* The global button rule in app.css is unlayered, so sizes are set here rather than with utilities. */
	.appearance-label {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.025em;
		text-transform: uppercase;
		color: var(--color-gray-500);
	}

	.track {
		display: flex;
		flex-wrap: wrap;
		gap: 0.125rem;
		border-radius: 0.5rem;
		background-color: var(--color-gray-100);
		padding: 0.125rem;
	}

	.tab {
		padding: 0.3125rem 0.625rem;
		white-space: nowrap;
	}

	.tab:focus-visible {
		outline: 2px solid var(--color-blue-500);
		outline-offset: 1px;
	}

	/* Keep the disclosed row at its final size throughout the entrance. */
	@media (prefers-reduced-motion: no-preference) {
		.tab {
			transition:
				background-color 140ms ease-out,
				color 140ms ease-out,
				box-shadow 140ms ease-out,
				transform 100ms ease-out;
		}

		.tab:active {
			transform: translateY(1px);
		}

		.disclosure-chevron {
			transition: transform 160ms ease-out;
		}

		.more-track {
			animation: sections-reveal 160ms ease-out;
		}
	}

	@keyframes sections-reveal {
		from {
			opacity: 0;
			transform: translateY(-3px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tab {
			transition: none;
		}
	}
</style>
