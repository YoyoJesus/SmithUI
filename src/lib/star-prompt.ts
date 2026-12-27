export function hasSeenStarPrompt(storage: Pick<Storage, 'getItem'> | undefined, key: string): boolean {
	try {
		return storage?.getItem(key) === 'true';
	} catch {
		return false;
	}
}

export function markStarPromptSeen(storage: Pick<Storage, 'setItem'> | undefined, key: string): void {
	try {
		storage?.setItem(key, 'true');
	} catch {
		// A blocked preference does not prevent the tool from working.
	}
}
