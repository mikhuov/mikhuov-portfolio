import { createClient } from '@sanity/client';

import { apiVersion, dataset, projectId } from '#lib/sanity/config.ts';

export const client = createClient({
	projectId,
	dataset,
	apiVersion,
	useCdn: true,
	perspective: 'published'
});
