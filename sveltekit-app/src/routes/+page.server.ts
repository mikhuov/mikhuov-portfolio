import { error } from '@sveltejs/kit';

import { homeQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const home = await client.fetch(homeQuery);
	if (!home) error(404, 'The home page has not been published.');

	return { home };
};
