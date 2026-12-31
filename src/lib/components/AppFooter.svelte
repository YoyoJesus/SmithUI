<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		hidden,
		onHide,
		name,
		version,
		repoUrl,
		children,
	}: {
		hidden: boolean;
		onHide: () => void;
		name?: string;
		version?: string;
		repoUrl?: string;
		children: Snippet;
	} = $props();
</script>

{#if !hidden}
	<footer class="mt-auto border-t border-gray-200 bg-white">
		<div
			class="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 text-[11px] leading-snug text-gray-500 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6 md:py-2 lg:px-8"
		>
			<div class="credits flex flex-wrap items-center gap-x-1.5 gap-y-1">
				{#if name}
					<span class="font-medium text-gray-700">&copy; {new Date().getFullYear()} {name}</span>
				{/if}
				{#if version}
					<span>
						<span
							class="rounded-full border border-gray-200 bg-gray-50 px-2 py-px font-mono text-[10px] leading-normal text-gray-600"
						>
							<span class="sr-only">Version:</span>
							{version}
						</span>
					</span>
				{/if}
				{@render children()}
			</div>
			<div class="flex shrink-0 flex-wrap items-center gap-2">
				{#if repoUrl}
					<a
						href={repoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-full border border-blue-200 px-2.5 py-1 font-medium text-blue-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
					>
						<svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="currentColor" class="size-3.5 shrink-0">
							<path
								d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
							/>
						</svg>
						Contribute on GitHub
					</a>
				{/if}
				<!-- The important utilities override the global button padding and radius in styles.css. -->
				<button
					type="button"
					class="inline-flex shrink-0 items-center gap-1 rounded-full! border border-gray-200 bg-white px-2.5! py-1! text-[11px] font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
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
		</div>
	</footer>
{/if}

<style>
	/* The separator belongs to the item before it, so a wrapped line never starts with one. */
	.credits > :global(span + span:not(:last-child))::after {
		content: '\00b7' / '';
		margin-left: 0.375rem;
		color: var(--color-gray-300);
	}

	.credits :global(a) {
		border-radius: 0.125rem;
		color: var(--color-gray-600);
		text-decoration: underline var(--color-gray-300);
		text-underline-offset: 2px;
	}

	.credits :global(a:hover) {
		color: var(--color-gray-900);
		text-decoration-color: currentColor;
	}

	.credits :global(a:focus-visible) {
		outline: 2px solid var(--color-blue-600);
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: no-preference) {
		.credits :global(a) {
			transition:
				color 140ms ease-out,
				text-decoration-color 140ms ease-out;
		}
	}
</style>
