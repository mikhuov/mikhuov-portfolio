import { defineField } from 'sanity';

export const altField = defineField({
	name: 'alt',
	title: 'Alternative text',
	type: 'string',
	validation: (rule) => rule.required()
});

export function requiredString(name: string, title: string, initialValue?: string) {
	return defineField({
		name,
		title,
		type: 'string',
		initialValue,
		validation: (rule) => rule.required()
	});
}

export function requiredText(name: string, title: string) {
	return defineField({
		name,
		title,
		type: 'text',
		rows: 3,
		validation: (rule) => rule.required()
	});
}
