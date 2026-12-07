import { error } from '@sveltejs/kit';

import { ALLOW_INDEXING, SITE_URL } from '$app/env/private';
import { settingsQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ setHeaders }) => {
	const settings = await client.fetch(settingsQuery);
	if (!settings) error(503, 'Site settings have not been published.');

	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600' });

	return { settings, siteUrl: SITE_URL, indexable: ALLOW_INDEXING };
};
