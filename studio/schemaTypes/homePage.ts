import { defineArrayMember, defineField, defineType } from 'sanity';

import { requiredString, requiredText } from './fields';

export const homePage = defineType({
	name: 'homePage',
	title: 'Home page',
	type: 'document',
	groups: [
		{ name: 'intro', title: 'Introduction', default: true },
		{ name: 'profile', title: 'CV card' },
		{ name: 'work', title: 'Projects' },
		{ name: 'experience', title: 'Experience' }
	],
	fields: [
		{ ...requiredString('eyebrow', 'Eyebrow'), group: 'intro' },
		{ ...requiredText('intro', 'Introduction'), group: 'intro' },
		{ ...requiredString('workLinkLabel', 'Projects link'), group: 'intro' },
		defineField({
			name: 'profile',
			title: 'CV card',
			type: 'object',
			group: 'profile',
			validation: (rule) => rule.required(),
			fields: [
				defineField({ name: 'sticker', title: 'Sticker', type: 'string' }),
				requiredString('kicker', 'Top line'),
				requiredText('headline', 'Headline (one word or phrase per line)'),
				requiredText('text', 'Opening text')
			]
		}),
		{ ...requiredString('workTitle', 'Heading'), group: 'work' },
		{ ...requiredText('workSubtitle', 'Subheading'), group: 'work' },
		defineField({
			name: 'featuredProjects',
			title: 'Highlighted projects',
			type: 'array',
			group: 'work',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
			validation: (rule) => rule.max(2).unique()
		}),
		{ ...requiredString('experienceEyebrow', 'Eyebrow'), group: 'experience' },
		{ ...requiredText('experienceTitle', 'Heading'), group: 'experience' },
		{ ...requiredText('experienceIntro', 'Introduction'), group: 'experience' },
		defineField({
			name: 'experience',
			title: 'Experience',
			type: 'array',
			group: 'experience',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'experience' }] })],
			validation: (rule) => rule.unique()
		}),
		{ ...requiredString('experienceLinkLabel', 'GitHub link'), group: 'experience' }
	],
	preview: { prepare: () => ({ title: 'Home page' }) }
});
