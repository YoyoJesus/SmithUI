import { expect, it } from 'vitest';
import { groupTabs, type EditorTab } from '../src/lib/tab-groups.js';

it('preserves input order and uses the caller’s groups regardless of tab ID', () => {
	const tabs = [
		{ id: 'colors', label: 'Colors' },
		{ id: 'one', label: 'One', group: 'more' },
		{ id: 'two', label: 'Two', group: 'more' },
		{ id: 'three', label: 'Three', group: 'appearance' },
		{ id: 'four', label: 'Four', group: 'primary' },
	] satisfies EditorTab[];

	expect(groupTabs(tabs)).toEqual({
		primary: [tabs[0], tabs[4]],
		more: [tabs[1], tabs[2]],
		appearance: [tabs[3]],
	});
});

it('accepts an editor with no sections', () => {
	expect(groupTabs([])).toEqual({ primary: [], more: [], appearance: [] });
});
