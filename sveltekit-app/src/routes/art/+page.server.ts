import { error } from '@sveltejs/kit';

import { artQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const art = await client.fetch(artQuery);
	if (!art) error(404, 'The art page has not been published.');

	return { art };
};
