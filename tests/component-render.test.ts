import { createRawSnippet } from 'svelte';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import AppHeader from '../src/lib/components/AppHeader.svelte';
import GuideSection from '../src/lib/components/GuideSection.svelte';

const emptySnippet = createRawSnippet(() => ({ render: () => '' }));

describe('shared component rendering', () => {
	it('renders guide images without inline event-handler attributes', () => {
		const { body } = render(GuideSection, {
			props: {
				id: 'guide',
				title: 'Guide',
				image: { src: '/guide.png', alt: 'Guide example', width: 320, height: 180 },
				caption: 'Example',
				steps: emptySnippet,
				children: emptySnippet,
				faq: emptySnippet,
				links: emptySnippet,
			},
		});

		expect(body).toContain('<img src="/guide.png" alt="Guide example" width="320" height="180"');
		expect(body).not.toContain('onload=');
		expect(body).not.toContain('onerror=');
	});

	it('applies inert to title actions when the header is inert', () => {
		const titleActions = createRawSnippet(() => ({ render: () => '<button>Title action</button>' }));
		const { body } = render(AppHeader, {
			props: { title: 'Tool', menu: [], inert: true, titleActions },
		});

		expect(body).toMatch(/<div inert="">.*<button>Title action<\/button>.*<\/div>/);
	});
});
