import { defineArrayMember, defineField, defineType } from 'sanity';

import { altField, requiredString } from './fields';

export const siteSettings = defineType({
	name: 'siteSettings',
	title: 'Site settings',
	type: 'document',
	fields: [
		requiredString('name', 'Name'),
		requiredString('role', 'Role'),
		defineField({
			name: 'logo',
			title: 'Logo',
			type: 'image',
			fields: [altField],
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'navigation',
			title: 'Navigation',
			type: 'array',
			of: [
				defineArrayMember({
					name: 'navigationLink',
					title: 'Link',
					type: 'object',
					fields: [requiredString('label', 'Label'), requiredString('href', 'Path or URL')],
					preview: { select: { title: 'label', subtitle: 'href' } }
				})
			]
		}),
		defineField({
			name: 'github',
			title: 'GitHub profile',
			type: 'url',
			validation: (rule) => rule.required()
		}),
		defineField({ name: 'linkedin', title: 'LinkedIn profile', type: 'url' }),
		defineField({
			name: 'cv',
			title: 'CV',
			type: 'file',
			options: { accept: 'application/pdf' }
		}),
		defineField({ name: 'repository', title: 'Portfolio repository', type: 'url' }),
		requiredString('footerText', 'Footer text'),
		defineField({
			name: 'labels',
			title: 'Interface text',
			type: 'object',
			options: { collapsible: true, collapsed: true },
			validation: (rule) => rule.required(),
			fields: [
				requiredString('downloadCv', 'Download CV'),
				requiredString('repositoryLink', 'Portfolio repository link'),
				requiredString('exploreProject', 'Project card link'),
				requiredString('backToWork', 'Back to projects'),
				requiredString('projectDetails', 'Project details heading'),
				requiredString('technologies', 'Technologies'),
				requiredString('viewOnGithub', 'GitHub link'),
				requiredString('visitProject', 'Live project link'),
				requiredString('viewExperience', 'Experience link'),
				requiredString('backToExperience', 'Back to experience'),
				requiredString('aboutCompany', 'About the company heading'),
				requiredString('roleHeading', 'Role heading')
			]
		})
	],
	preview: { prepare: () => ({ title: 'Site settings' }) }
});
