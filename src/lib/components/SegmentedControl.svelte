<script lang="ts" generics="Id extends string">
	let {
		label,
		options,
		value = $bindable(),
	}: { label: string; options: readonly { id: Id; label: string }[]; value: Id } = $props();
</script>

<div class="flex rounded-md bg-gray-200 p-0.5" role="group" aria-label={label}>
	{#each options as option (option.id)}
		<button
			type="button"
			class="segment text-sm {value === option.id
				? 'bg-white text-gray-900 shadow-sm'
				: 'text-gray-600 hover:text-gray-900'}"
			aria-pressed={value === option.id}
			onclick={() => (value = option.id)}
		>
			{option.label}
		</button>
	{/each}
</div>

<style>
	/* The global button rule in styles.css is unlayered, so sizes are set here rather than with utilities. */
	.segment {
		padding: 0.375rem 0.75rem;
		white-space: nowrap;
	}

	@media (width < 40rem) {
		.segment {
			padding-inline: 0.5rem;
		}
	}
</style>
