export interface StorageRemovalResult {
	removed: string[];
	failed: string[];
}

/** Removes only the caller's keys and verifies each removal. */
export function removeOwnedStorageKeys(
	storage: Pick<Storage, 'getItem' | 'removeItem'>,
	keys: readonly string[],
): StorageRemovalResult {
	const removed: string[] = [];
	const failed: string[] = [];
	for (const key of keys) {
		try {
			storage.removeItem(key);
			if (storage.getItem(key) !== null) failed.push(key);
			else removed.push(key);
		} catch {
			failed.push(key);
		}
	}
	return { removed, failed };
}
