interface FocusCandidate {
	disabled: boolean;
}

export function selectEntryCardFocusTarget<T extends FocusCandidate>(
	neighborRemoveButtons: readonly (T | null)[],
	followingActions: readonly (T | null)[],
	formAddButton: T | null,
): T | null {
	return (
		neighborRemoveButtons.find((button): button is T => button !== null && !button.disabled) ??
		followingActions.find((button): button is T => button !== null && !button.disabled) ??
		(formAddButton && !formAddButton.disabled ? formAddButton : null)
	);
}
