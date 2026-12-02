import { defineArrayMember, defineField, defineType } from 'sanity';

import { altField } from './fields';

export const pipelineDiagram = defineType({
	name: 'pipelineDiagram',
	title: 'Pipeline diagram',
	type: 'object',
	fields: [
		defineField({ name: 'caption', title: 'Caption', type: 'string' }),
		defineField({
			name: 'steps',
			title: 'Steps',
			type: 'array',
			of: [
				defineArrayMember({
					name: 'step',
					title: 'Step',
					type: 'object',
					fields: [
						defineField({
							name: 'label',
							title: 'Label',
							type: 'string',
							validation: (rule) => rule.required().max(24)
						}),
						defineField({
							name: 'parallel',
							title: 'Parallel boxes',
							type: 'array',
							of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(24) })],
							validation: (rule) => rule.max(2)
						}),
						defineField({ name: 'note', title: 'Note', type: 'string' }),
						defineField({
							name: 'tone',
							title: 'Colour',
							type: 'string',
							options: { list: ['plain', 'orange', 'violet'], layout: 'radio' },
							initialValue: 'plain'
						})
					],
					preview: { select: { title: 'label', subtitle: 'note' } }
				})
			],
			validation: (rule) => rule.required().min(1).max(4)
		}),
		defineField({ name: 'shared', title: 'Shared layer', type: 'string' }),
		altField
	]
});
