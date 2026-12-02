import { error } from '@sveltejs/kit';

import { experienceQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const experience = await client.fetch(experienceQuery, { slug: params.slug });
	if (!experience) error(404, 'Experience not found.');

	return { experience };
};
