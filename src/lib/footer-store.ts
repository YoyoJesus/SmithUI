import { writable, get } from 'svelte/store';

export function createFooterStore(storageKey: string) {
	const { subscribe, set, update } = writable(false);

	return {
		subscribe,
		toggle: () => update((collapsed) => !collapsed),
		reset: () => set(false),
		loadFromStorage: () => {
			try {
				if (typeof localStorage === 'undefined') return;
				set(localStorage.getItem(storageKey) === 'true');
			} catch {
				// Storage may be blocked; fall back to the expanded footer.
			}
		},
		saveToStorage: () => {
			try {
				if (typeof localStorage === 'undefined') return;
				if (get({ subscribe })) localStorage.setItem(storageKey, 'true');
				else localStorage.removeItem(storageKey);
			} catch {
				// Storage may be blocked or full; keep the in-memory preference usable.
			}
		},
	};
}
