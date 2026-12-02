import { defineArrayMember, defineField, defineType } from 'sanity';

import { altField, requiredString, requiredText } from './fields';

export const project = defineType({
	name: 'project',
	title: 'Project',
	type: 'document',
	fields: [
		requiredString('title', 'Title'),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'title' },
			validation: (rule) => rule.required()
		}),
		requiredString('category', 'Category'),
		requiredString('status', 'Status'),
		requiredText('summary', 'Summary'),
		defineField({
			name: 'theme',
			title: 'Theme',
			type: 'string',
			options: { list: ['orange', 'violet'], layout: 'radio' },
			initialValue: 'orange',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'cover',
			title: 'Cover image',
			type: 'image',
			options: { hotspot: true },
			fields: [altField],
			validation: (rule) => rule.required()
		}),
		defineField({ name: 'diagram', title: 'Cover diagram', type: 'pipelineDiagram' }),
		defineField({
			name: 'technologies',
			title: 'Technologies',
			type: 'array',
			of: [defineArrayMember({ type: 'string' })],
			options: { layout: 'tags' }
		}),
		defineField({
			name: 'facts',
			title: 'Card facts',
			type: 'array',
			of: [
				defineArrayMember({
					name: 'fact',
					title: 'Fact',
					type: 'object',
					fields: [requiredString('label', 'Label'), requiredString('value', 'Value')],
					preview: { select: { title: 'label', subtitle: 'value' } }
				})
			],
			validation: (rule) => rule.max(6)
		}),
		defineField({ name: 'github', title: 'GitHub repository', type: 'url' }),
		defineField({ name: 'live', title: 'Live project', type: 'url' }),
		defineField({
			name: 'body',
			title: 'Body',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'block',
					styles: [
						{ title: 'Normal', value: 'normal' },
						{ title: 'Heading', value: 'h2' },
						{ title: 'Subheading', value: 'h3' },
						{ title: 'Quote', value: 'blockquote' }
					],
					marks: {
						decorators: [
							{ title: 'Strong', value: 'strong' },
							{ title: 'Emphasis', value: 'em' },
							{ title: 'Code', value: 'code' }
						],
						annotations: [
							defineArrayMember({
								name: 'link',
								title: 'Link',
								type: 'object',
								fields: [
									defineField({
										name: 'href',
										title: 'URL',
										type: 'url',
										validation: (rule) => rule.required()
									})
								]
							})
						]
					}
				}),
				defineArrayMember({
					type: 'image',
					fields: [altField, defineField({ name: 'caption', title: 'Caption', type: 'string' })]
				}),
				defineArrayMember({ type: 'pipelineDiagram' })
			]
		})
	],
	preview: { select: { title: 'title', subtitle: 'category', media: 'cover' } }
});
