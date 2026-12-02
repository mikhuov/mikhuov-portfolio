import { error } from '@sveltejs/kit';

import { projectQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const project = await client.fetch(projectQuery, { slug: params.slug });
	if (!project) error(404, 'Project not found.');

	return { project };
};
