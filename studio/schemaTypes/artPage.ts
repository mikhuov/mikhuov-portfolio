import { defineArrayMember, defineField, defineType } from 'sanity';

import { requiredString, requiredText } from './fields';

export const artPage = defineType({
	name: 'artPage',
	title: 'Art page',
	type: 'document',
	fields: [
		requiredString('eyebrow', 'Eyebrow'),
		requiredString('title', 'Title'),
		requiredText('intro', 'Introduction'),
		defineField({
			name: 'artworks',
			title: 'Artworks',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'artwork' }] })],
			validation: (rule) => rule.unique()
		}),
		requiredString('teaserTitle', 'Projects teaser heading'),
		requiredText('teaserText', 'Projects teaser text'),
		requiredString('teaserLinkLabel', 'Projects teaser link')
	],
	preview: { prepare: () => ({ title: 'Art page' }) }
});
