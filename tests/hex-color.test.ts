import { expect, it } from 'vitest';
import { normalizeHexColor } from '../src/lib/hex-color.js';

it.each(['22327F', '#22327F', 'abcdef', '#ABCDEF', '000000'])('accepts %s and keeps its case', (text) => {
	expect(normalizeHexColor(text)).toBe(`#${text.replace('#', '')}`);
});

it.each(['', '#', 'zzz', '12345', '1234567', '12#3456', '##123456', ' 123456'])('rejects "%s"', (text) => {
	expect(normalizeHexColor(text)).toBeUndefined();
});
