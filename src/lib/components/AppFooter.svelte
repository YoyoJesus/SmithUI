<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		hidden,
		onHide,
		children,
		attribution,
	}: {
		hidden: boolean;
		onHide: () => void;
		children: Snippet;
		attribution?: Snippet;
	} = $props();
</script>

{#if !hidden}
	<footer class="mt-auto border-t border-gray-200 bg-white">
		<div
			class="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 text-[11px] leading-snug text-gray-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:py-2"
		>
			{#if attribution}
				<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">{@render attribution()}</div>
			{/if}
			<div
				class="flex flex-col gap-1.5 lg:items-center lg:text-center [&_a]:whitespace-nowrap {attribution
					? 'border-t border-gray-100 pt-3 lg:shrink-0 lg:border-t-0 lg:border-l lg:border-gray-200 lg:pt-0 lg:pl-6'
					: ''}"
			>
				{@render children()}
			</div>
			<!-- The important utilities override the global button padding and radius in styles.css. -->
			<button
				type="button"
				class="inline-flex shrink-0 items-center gap-1 self-end rounded-full! border border-gray-200 bg-white px-2.5! py-1! text-[11px] font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:self-center"
				onclick={onHide}
			>
				<svg
					aria-hidden="true"
					focusable="false"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					class="size-3 shrink-0"
				>
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
				</svg>
				Hide footer
			</button>
		</div>
	</footer>
{/if}

<style>
	footer :global(a) {
		border-radius: 0.125rem;
		color: var(--color-gray-600);
		text-decoration: underline var(--color-gray-300);
		text-underline-offset: 2px;
	}

	footer :global(a:hover) {
		color: var(--color-gray-900);
		text-decoration-color: currentColor;
	}

	footer :global(a:focus-visible) {
		outline: 2px solid var(--color-blue-600);
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: no-preference) {
		footer :global(a) {
			transition:
				color 140ms ease-out,
				text-decoration-color 140ms ease-out;
		}
	}
</style>
