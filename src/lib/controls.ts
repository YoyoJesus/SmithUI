export interface HeaderAction {
	label: string;
	onSelect: () => void;
	disabled?: boolean;
}

export interface MenuItem {
	label: string;
	hint?: string;
	danger?: boolean;
	onSelect: () => void;
}

export interface MenuGroup {
	label: string;
	items: readonly MenuItem[];
}

export type MoveDirection = -1 | 1;
