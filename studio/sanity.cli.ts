import { defineCliConfig } from 'sanity/cli';

import { dataset, projectId } from './env';

export default defineCliConfig({
	api: {
		projectId,
		dataset
	},
	deployment: {
		autoUpdates: true
	},
	typegen: {
		path: '../sveltekit-app/src/**/*.{ts,svelte}',
		schema: 'schema.json',
		generates: '../sveltekit-app/src/lib/sanity/sanity.types.ts'
	}
});
