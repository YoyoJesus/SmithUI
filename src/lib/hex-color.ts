/** Returns the color as `#rrggbb` with its case kept, or undefined while the text is not a six-digit hex color. */
export function normalizeHexColor(text: string): string | undefined {
	return /^#?[0-9a-fA-F]{6}$/.test(text) ? `#${text.replace('#', '')}` : undefined;
}
