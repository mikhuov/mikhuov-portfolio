import { defineField, defineType } from 'sanity';

import { altField, requiredString } from './fields';

export const artwork = defineType({
	name: 'artwork',
	title: 'Artwork',
	type: 'document',
	fields: [
		requiredString('title', 'Title'),
		defineField({ name: 'caption', title: 'Caption', type: 'string' }),
		defineField({
			name: 'image',
			title: 'Image',
			type: 'image',
			fields: [altField],
			validation: (rule) => rule.required()
		})
	],
	preview: { select: { title: 'title', subtitle: 'caption', media: 'image' } }
});
