<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		header,
		left,
		right,
		preview,
		footer,
		mobilePanel,
		inert = false,
	}: {
		header: Snippet;
		left: Snippet;
		right?: Snippet;
		/** Used instead of `right` for a panel that draws its own frame, such as `PreviewPanel`. */
		preview?: Snippet;
		footer?: Snippet;
		mobilePanel?: 'left' | 'right';
		inert?: boolean;
	} = $props();
</script>

<div class="flex min-h-screen flex-col bg-gray-100 lg:h-screen lg:overflow-hidden">
	{@render header()}
	<main class="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:min-h-0 lg:flex-1 lg:px-8" {inert}>
		<div class="grid min-w-0 grid-cols-1 gap-6 lg:h-full lg:min-h-0 lg:grid-cols-2">
			<div
				class="max-h-[calc(100vh-10rem)] min-w-0 overflow-auto rounded-lg bg-white p-6 shadow lg:h-full lg:max-h-none {mobilePanel ===
				'right'
					? 'max-lg:hidden'
					: ''}"
			>
				{@render left()}
			</div>
			<div
				class="min-w-0 lg:h-full {preview
					? 'lg:min-h-0'
					: 'overflow-auto rounded-lg bg-white p-6 shadow'} {mobilePanel === 'left' ? 'max-lg:hidden' : ''}"
			>
				{@render (preview ?? right)?.()}
			</div>
		</div>
	</main>
	{@render footer?.()}
</div>
