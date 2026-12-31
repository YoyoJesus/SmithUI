<script lang="ts">
	import { tick, type Snippet } from 'svelte';
	import type { MoveDirection } from '../controls.js';
	import { selectEntryCardFocusTarget } from '../entry-card-focus.js';
	import MoveControls from './MoveControls.svelte';

	let {
		index,
		count,
		label,
		onMove,
		onRemove,
		removable = true,
		children,
	}: {
		index: number;
		count: number;
		label: string;
		onMove: (direction: MoveDirection) => void;
		onRemove: () => void;
		removable?: boolean;
		children: Snippet;
	} = $props();
	let card: HTMLDivElement;

	// Removing a card drops focus, so it moves to a neighbor, the nearby add action, or the form's add button.
	async function remove() {
		const neighbors = [card.nextElementSibling, card.previousElementSibling];
		const following: Element[] = [];
		for (let sibling = card.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
			following.push(sibling);
		}
		const form = card.closest('.editor-form');
		onRemove();
		await tick();
		if (document.activeElement !== document.body) return;
		const target = selectEntryCardFocusTarget(
			neighbors.map((neighbor) => neighbor?.querySelector<HTMLButtonElement>('button.remove') ?? null),
			following.map((sibling) =>
				sibling.querySelector<HTMLButtonElement>('button.editor-add, button.editor-action:not(.remove)'),
			),
			form?.querySelector<HTMLButtonElement>('button.editor-add') ?? null,
		);
		target?.focus();
	}
</script>

<div
	bind:this={card}
	role="group"
	aria-label={label}
	class="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4"
>
	<div class="flex flex-wrap items-center justify-between gap-2">
		<span class="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-gray-500 ring-1 ring-gray-200">
			#{index + 1}
		</span>
		<div class="flex items-center gap-2">
			<MoveControls {index} {count} {label} {onMove} />
			<button
				type="button"
				class="remove text-sm"
				aria-label={`Remove ${label}`}
				disabled={!removable}
				onclick={remove}
			>
				Remove
			</button>
		</div>
	</div>
	{@render children()}
</div>

<style>
	/* The global button rule in app.css is unlayered, so sizes are set here rather than with utilities. */
	.remove {
		padding: 0.3125rem 0.625rem;
		color: var(--color-gray-600, #4b5563);
		background-color: transparent;
	}

	.remove:hover:not(:disabled) {
		background-color: var(--color-red-50, #fef2f2);
		color: var(--color-red-700, #b91c1c);
	}

	.remove:focus-visible {
		outline: 2px solid var(--color-red-500, #ef4444);
		outline-offset: 1px;
	}
</style>
