import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	// Public: Sanity image URLs are also built in the browser.
	SANITY_PROJECT_ID: { public: true },
	SANITY_DATASET: { public: true },
	SITE_URL: { schema: (value) => value?.replace(/\/$/, '') ?? '' },
	ALLOW_INDEXING: { schema: (value) => value === 'true' }
});
