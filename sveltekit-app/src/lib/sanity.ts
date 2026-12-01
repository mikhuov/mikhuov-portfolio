import { createClient } from '@sanity/client';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '$app/env/public';

export const client = createClient({
	projectId: SANITY_PROJECT_ID,
	dataset: SANITY_DATASET,
	apiVersion: '2026-12-01',
	useCdn: true
});
