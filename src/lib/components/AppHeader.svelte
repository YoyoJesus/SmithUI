<script lang="ts">
	import { tick, type Snippet } from 'svelte';
	import type { HeaderAction, MenuGroup, MenuItem } from '../controls.js';
	import { nextMenuIndex } from '../menu-navigation.js';

	let {
		title,
		brand,
		links,
		menu,
		primary,
		titleActions,
		viewActions,
		inert = false,
		children,
		menuButton = $bindable(),
	}: {
		title: string;
		brand?: string;
		links?: Snippet;
		menu: readonly MenuGroup[];
		primary?: HeaderAction;
		titleActions?: Snippet;
		viewActions?: Snippet;
		inert?: boolean;
		children?: Snippet;
		menuButton?: HTMLButtonElement;
	} = $props();

	const id = $props.id();
	let groups = $derived(menu.filter((group) => group.items.length));
	let menuOpen = $state(false);
	let menuPanel = $state<HTMLDivElement>();

	// Items hidden by a breakpoint are skipped so the arrow keys only reach what is shown.
	function menuItems() {
		return Array.from(menuPanel?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []).filter(
			(item) => item.getClientRects().length > 0,
		);
	}

	async function openMenu(focus: 'first' | 'last' = 'first') {
		menuOpen = true;
		await tick();
		const items = menuItems();
		items[focus === 'first' ? 0 : items.length - 1]?.focus();
	}

	function closeMenu(restoreFocus = true) {
		if (!menuOpen) return;
		menuOpen = false;
		if (restoreFocus) menuButton?.focus();
	}

	// Focus returns to the trigger before the action runs, so a dialog it opens restores focus there.
	function choose(action: () => void) {
		closeMenu();
		action();
	}

	function itemColors({ danger }: MenuItem) {
		return danger ? 'text-red-700 hover:bg-red-50 focus:bg-red-50' : 'text-gray-900 hover:bg-gray-100 focus:bg-blue-50';
	}

	function onMenuButtonKeydown(event: KeyboardEvent) {
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();
		void openMenu(event.key === 'ArrowDown' ? 'first' : 'last');
	}

	function onMenuKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			closeMenu();
			return;
		}
		// Tab leaves the menu from the trigger's place in the tab order.
		if (event.key === 'Tab') {
			closeMenu();
			return;
		}
		const items = menuItems();
		const next = nextMenuIndex(event.key, items.indexOf(document.activeElement as HTMLElement), items.length);
		if (next === null) return;
		event.preventDefault();
		items[next].focus();
	}

	function isInsideMenu(target: EventTarget | null) {
		return target instanceof Node && (menuPanel?.contains(target) || menuButton?.contains(target));
	}

	$effect(() => {
		if (!menuOpen) return;
		const dismiss = (event: PointerEvent) => {
			if (!isInsideMenu(event.target)) closeMenu(false);
		};
		document.addEventListener('pointerdown', dismiss);
		return () => document.removeEventListener('pointerdown', dismiss);
	});
</script>

{#snippet itemText(item: MenuItem)}
	<span class="block text-sm font-medium">{item.label}</span>
	{#if item.hint}<span class="block text-xs {item.danger ? 'text-red-600' : 'text-gray-500'}">{item.hint}</span>{/if}
{/snippet}

<header class="relative z-30 bg-white shadow-sm">
	<div class="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
		<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
			<div class="flex flex-wrap items-center gap-x-3 gap-y-2 lg:gap-x-4">
				<div>
					{#if brand || links}
						<div
							class="flex flex-wrap items-center gap-x-3 text-sm [&_a]:rounded-sm [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-blue-600"
						>
							{#if brand}<p class="font-semibold text-gray-600">{brand}</p>{/if}
							{@render links?.()}
						</div>
					{/if}
					<h1 class="text-xl font-bold text-gray-900 lg:text-2xl">{title}</h1>
				</div>
				<div {inert}>
					{@render titleActions?.()}
				</div>
			</div>
			<div class="relative ml-auto flex items-center gap-2 max-sm:w-full max-sm:flex-wrap" {inert}>
				{@render viewActions?.()}
				{#if groups.length}
					<button
						type="button"
						bind:this={menuButton}
						class="secondary compact inline-flex items-center gap-1 text-sm max-sm:ml-auto"
						aria-haspopup="menu"
						aria-expanded={menuOpen}
						aria-controls={menuOpen ? id : undefined}
						onclick={() => (menuOpen ? closeMenu() : void openMenu())}
						onkeydown={onMenuButtonKeydown}
					>
						More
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
					{#if menuOpen}
						<div
							bind:this={menuPanel}
							{id}
							class="more-menu absolute top-full right-0 z-40 mt-2 max-h-[70vh] w-72 max-w-full overflow-y-auto rounded-lg border border-gray-200 bg-white p-1 shadow-lg sm:max-w-none"
							role="menu"
							aria-label="More actions"
							tabindex="-1"
							onkeydown={onMenuKeydown}
							onfocusout={(event) => {
								if (event.relatedTarget && !isInsideMenu(event.relatedTarget)) closeMenu(false);
							}}
						>
							{#each groups as group, index (group.label)}
								{#if index > 0}
									<div class={['my-1 border-t border-gray-200', groups[index - 1].class]} role="separator"></div>
								{/if}
								<div role="group" aria-label={group.label} class={group.class}>
									<p class="menu-heading" aria-hidden="true">{group.label}</p>
									{#each group.items as item (item.label)}
										{#if item.href !== undefined}
											<a
												href={item.href}
												target="_blank"
												rel="noopener noreferrer"
												role="menuitem"
												tabindex="-1"
												class="menu-item block w-full rounded-md text-left focus:outline-none {itemColors(item)}"
												onclick={() => closeMenu()}
											>
												{@render itemText(item)}
											</a>
										{:else}
											<button
												type="button"
												role="menuitem"
												tabindex="-1"
												class="menu-item block w-full text-left focus:outline-none {itemColors(item)}"
												onclick={() => choose(item.onSelect)}
											>
												{@render itemText(item)}
											</button>
										{/if}
									{/each}
								</div>
							{/each}
						</div>
					{/if}
				{/if}
				{#if primary}
					<button
						type="button"
						class="primary compact text-sm disabled:opacity-60"
						onclick={primary.onSelect}
						disabled={primary.disabled}
					>
						{primary.label}
					</button>
				{/if}
			</div>
		</div>
		{@render children?.()}
	</div>
</header>

<style>
	.disclosure-chevron {
		transform: rotate(0deg);
	}

	button[aria-expanded='true'] .disclosure-chevron {
		transform: rotate(180deg);
	}

	.compact {
		padding: 0.5rem 0.75rem;
		white-space: nowrap;
	}

	@media (width < 40rem) {
		.compact {
			padding-inline: 0.5rem;
		}
	}

	.menu-item {
		padding: 0.5rem 0.75rem;
		font-weight: 400;
	}

	.menu-heading {
		padding: 0.375rem 0.75rem 0.125rem;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.025em;
		text-transform: uppercase;
		color: var(--color-gray-500);
	}

	@media (prefers-reduced-motion: no-preference) {
		button {
			transition:
				background-color 140ms ease-out,
				color 140ms ease-out,
				box-shadow 140ms ease-out,
				opacity 140ms ease-out,
				transform 100ms ease-out;
		}

		button:active:not(:disabled) {
			transform: translateY(1px);
		}

		.disclosure-chevron {
			transition: transform 160ms ease-out;
		}

		.more-menu {
			animation: menu-reveal 160ms ease-out;
		}
	}

	@keyframes menu-reveal {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		button {
			transition: none;
		}
	}
</style>
