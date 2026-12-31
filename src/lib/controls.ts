export interface HeaderAction {
	label: string;
	onSelect: () => void;
	disabled?: boolean;
}

/** An item with `href` is a link that opens in a new tab. */
export type MenuItem = {
	label: string;
	hint?: string;
	danger?: boolean;
} & ({ onSelect: () => void; href?: undefined } | { href: string; onSelect?: undefined });

export interface MenuGroup {
	label: string;
	items: readonly MenuItem[];
	/** Extra classes, such as `xl:hidden` for actions that are in the bar at that width. */
	class?: string;
}

/** A compiled Typst document. Page sizes are in the SVG's units. */
export interface CompiledPreview {
	svg: string;
	pages: readonly { width: number; height: number }[];
}

export type MoveDirection = -1 | 1;
