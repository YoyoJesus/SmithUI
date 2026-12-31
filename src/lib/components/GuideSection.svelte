<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		title,
		image,
		caption,
		steps,
		afterSteps,
		children,
		faq,
		links,
	}: {
		id: string;
		title: string;
		image: { src: string; alt: string; width: number; height: number };
		caption: string | Snippet;
		steps: Snippet;
		afterSteps?: Snippet;
		children: Snippet;
		faq: Snippet;
		links: Snippet;
	} = $props();
</script>

<section
	aria-labelledby={id}
	class="border-t border-gray-200 bg-white text-gray-700 [&_a]:rounded-sm [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-blue-900 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-blue-600 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900"
>
	<div class="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
		<div class="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
			<div class="min-w-0">
				<h2 {id}>{title}</h2>
				<ol class="mt-4 list-decimal space-y-3 pl-5">
					{@render steps()}
				</ol>
				{@render afterSteps?.()}
			</div>
			<figure class="min-w-0">
				<!-- Never wider than the image itself, so it is not upscaled. -->
				<img
					src={image.src}
					alt={image.alt}
					width={image.width}
					height={image.height}
					loading="lazy"
					class="h-auto w-full border border-gray-200 shadow"
					style:max-width="{image.width}px"
				/>
				<figcaption class="mt-2 text-sm text-gray-600">
					{#if typeof caption === 'string'}{caption}{:else}{@render caption()}{/if}
				</figcaption>
			</figure>
		</div>

		<div class="[&_p]:mt-4 [&_p]:max-w-3xl">{@render children()}</div>

		<div>
			<h2>Frequently asked questions</h2>
			<dl class="mt-4 grid gap-x-12 gap-y-6 md:grid-cols-2 [&_dd]:mt-1 [&_dt]:font-semibold [&_dt]:text-gray-900">
				{@render faq()}
			</dl>
		</div>

		<nav aria-label="Related links" class="flex flex-wrap gap-x-6 gap-y-3 border-t border-gray-200 pt-6">
			{@render links()}
		</nav>
	</div>
</section>
