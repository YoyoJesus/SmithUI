import { expect, it } from 'vitest';
import { hasSeenStarPrompt, markStarPromptSeen } from '../src/lib/star-prompt.js';

it('records the prompt only at the caller’s key', () => {
	const map = new Map<string, string>();
	const storage = {
		getItem: (key: string) => map.get(key) ?? null,
		setItem: (key: string, value: string) => void map.set(key, value),
	};
	expect(hasSeenStarPrompt(storage, 'first')).toBe(false);
	markStarPromptSeen(storage, 'first');
	expect(hasSeenStarPrompt(storage, 'first')).toBe(true);
	expect(hasSeenStarPrompt(storage, 'second')).toBe(false);
});

it('handles unavailable and blocked storage', () => {
	const blocked = {
		getItem() {
			throw new Error('blocked');
		},
		setItem() {
			throw new Error('blocked');
		},
	};
	expect(hasSeenStarPrompt(undefined, 'prompt')).toBe(false);
	expect(hasSeenStarPrompt(blocked, 'prompt')).toBe(false);
	expect(() => markStarPromptSeen(blocked, 'prompt')).not.toThrow();
});
