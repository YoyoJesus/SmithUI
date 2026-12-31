<script lang="ts">
	import { normalizeHexColor } from '../hex-color.js';

	let { label, hint, value = $bindable() }: { label: string; hint?: string; value: string } = $props();

	const id = $props.id();
	// Keeps what is being typed until the color itself changes.
	let text = $derived(value.slice(1));
	let left = $state(false);
	let invalid = $derived(left && !normalizeHexColor(text));

	function onHexInput(event: Event & { currentTarget: HTMLInputElement }) {
		text = event.currentTarget.value;
		const color = normalizeHexColor(text);
		if (!color) return;
		left = false;
		value = color;
	}
</script>

<div>
	<div class="flex items-center gap-3">
		<div class="min-w-0 flex-1">
			<label for={id} class="mb-0!">{label}</label>
			{#if hint}<p id="{id}-hint" class="text-xs text-gray-500">{hint}</p>{/if}
		</div>
		<input {id} type="color" bind:value aria-describedby={hint ? `${id}-hint` : undefined} />
		<input
			class="w-24! font-mono"
			aria-label="{label} hex value"
			aria-invalid={invalid || undefined}
			aria-describedby={invalid ? `${id}-error` : undefined}
			value={text}
			oninput={onHexInput}
			onblur={() => (left = true)}
			maxlength={7}
			placeholder="rrggbb"
			autocomplete="off"
			spellcheck="false"
		/>
	</div>
	<p id="{id}-error" aria-live="polite" class="text-right text-xs text-red-700">
		{invalid ? 'Enter six hex digits, such as 22327F.' : ''}
	</p>
</div>
