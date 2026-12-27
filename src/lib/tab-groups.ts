export interface EditorTab {
	id: string;
	label: string;
	group?: 'primary' | 'more' | 'appearance';
}

export function groupTabs(tabs: readonly EditorTab[]) {
	return {
		primary: tabs.filter((tab) => !tab.group || tab.group === 'primary'),
		more: tabs.filter((tab) => tab.group === 'more'),
		appearance: tabs.filter((tab) => tab.group === 'appearance'),
	};
}
