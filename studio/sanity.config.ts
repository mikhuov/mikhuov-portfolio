import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { dataset, projectId } from './env';
import { schemaTypes, singletonTypes } from './schemaTypes';
import { structure } from './structure';

const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
	name: 'default',
	title: 'mikhuov',
	projectId,
	dataset,
	plugins: [structureTool({ structure }), visionTool()],
	schema: {
		types: schemaTypes,
		templates: (templates) =>
			templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType))
	},
	document: {
		actions: (actions, { schemaType }) =>
			singletonTypes.includes(schemaType)
				? actions.filter(({ action }) => action && singletonActions.has(action))
				: actions
	}
});
