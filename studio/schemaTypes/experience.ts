import { defineArrayMember, defineField, defineType } from 'sanity';

import { altField, requiredString, requiredText } from './fields';

export const experience = defineType({
	name: 'experience',
	title: 'Experience',
	type: 'document',
	fields: [
		requiredString('role', 'Role'),
		defineField({ name: 'company', title: 'Company', type: 'string' }),
		requiredString('period', 'Period'),
		requiredText('description', 'Description'),
		defineField({
			name: 'logo',
			title: 'Company logo',
			type: 'image',
			fields: [altField]
		}),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: { source: 'company' }
		}),
		defineField({ name: 'about', title: 'About the company', type: 'text', rows: 4 }),
		defineField({
			name: 'screenshots',
			title: 'Screenshots',
			type: 'array',
			of: [
				defineArrayMember({
					name: 'screenshotGroup',
					title: 'Screenshot group',
					type: 'object',
					fields: [
						requiredString('title', 'Title'),
						defineField({
							name: 'images',
							title: 'Images',
							type: 'array',
							of: [
								defineArrayMember({
									type: 'image',
									fields: [
										altField,
										defineField({ name: 'caption', title: 'Caption', type: 'string' })
									]
								})
							],
							validation: (rule) => rule.required().min(1)
						})
					],
					preview: { select: { title: 'title', media: 'images.0' } }
				})
			]
		})
	],
	preview: { select: { title: 'role', subtitle: 'company', media: 'logo' } }
});
