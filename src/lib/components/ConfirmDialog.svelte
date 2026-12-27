<script lang="ts">
	import { tick, type Snippet } from 'svelte';
	import { trapDialogTab } from '../dialog-focus.js';

	let {
		open = $bindable(),
		title,
		confirmLabel,
		onConfirm,
		children,
	}: {
		open: boolean;
		title: string;
		confirmLabel: string;
		onConfirm: () => string | null | Promise<string | null>;
		children: Snippet;
	} = $props();
	const id = $props.id();
	let dialog = $state<HTMLDivElement>();
	let error = $state('');
	let pending = $state(false);

	$effect(() => {
		if (!open) return;
		error = '';
		const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		void tick().then(() => dialog?.focus());
		return () => opener?.focus();
	});

	function close() {
		if (pending) return;
		open = false;
	}

	async function confirm() {
		error = '';
		pending = true;
		// Disabled buttons drop focus, so the dialog holds it while waiting.
		dialog?.focus();
		try {
			error = (await onConfirm()) ?? '';
		} finally {
			pending = false;
		}
		if (!error) close();
	}

	function onDialogKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			close();
			return;
		}
		trapDialogTab(event, dialog);
	}
</script>

{#if open}
	<div
		class="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
		role="presentation"
		onclick={(event) => {
			if (event.target === event.currentTarget) close();
		}}
	>
		<div
			bind:this={dialog}
			class="max-h-full w-full max-w-lg space-y-4 overflow-auto rounded-lg bg-white p-6 shadow-xl"
			role="alertdialog"
			aria-modal="true"
			aria-labelledby={`${id}-title`}
			aria-describedby={`${id}-description`}
			tabindex="-1"
			onkeydown={onDialogKeydown}
		>
			<h2 id={`${id}-title`} class="text-lg font-semibold">{title}</h2>
			<div id={`${id}-description`} class="space-y-2 text-sm text-gray-700">
				{@render children()}
			</div>
			{#if error}<p role="alert" class="text-sm text-red-700">{error}</p>{/if}
			<div class="flex justify-end gap-2">
				<button class="secondary" type="button" onclick={close} disabled={pending}>Cancel</button>
				<button class="danger" type="button" onclick={confirm} disabled={pending}>{confirmLabel}</button>
			</div>
		</div>
	</div>
{/if}
