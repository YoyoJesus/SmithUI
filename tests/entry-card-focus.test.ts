import { describe, expect, it } from 'vitest';
import { selectEntryCardFocusTarget } from '../src/lib/entry-card-focus.js';

describe('selectEntryCardFocusTarget', () => {
	it('prefers the next available entry over add actions', () => {
		const nextEntry = { disabled: false };
		const addEntry = { disabled: false };
		const addSection = { disabled: false };

		expect(selectEntryCardFocusTarget([null, nextEntry], [addEntry], addSection)).toBe(nextEntry);
	});

	it('focuses the nearby add action before the form-level add button', () => {
		const addEntry = { disabled: false };
		const addSection = { disabled: false };

		expect(selectEntryCardFocusTarget([null], [null, addEntry], addSection)).toBe(addEntry);
	});

	it('skips disabled candidates and does not return a disabled form action', () => {
		const disabledEntry = { disabled: true };
		const disabledAdd = { disabled: true };

		expect(selectEntryCardFocusTarget([disabledEntry], [disabledAdd], disabledAdd)).toBeNull();
	});
});
