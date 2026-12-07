import { error } from '@sveltejs/kit';

import { ALLOW_INDEXING, SITE_URL } from '$app/env/private';
import { sitemapQuery } from '#lib/sanity/queries.ts';
import { client } from '#lib/server/sanity.ts';

// One <url> entry; lastmod is left out for pages without an edit date.
function entry(path: string, lastmod?: string) {
	const lines = [`\t\t<loc>${SITE_URL}${path}</loc>`];
	if (lastmod) lines.push(`\t\t<lastmod>${lastmod}</lastmod>`);

	return ['\t<url>', ...lines, '\t</url>'].join('\n');
}

export async function GET() {
	if (!ALLOW_INDEXING || !SITE_URL) error(404);

	const pages = await client.fetch(sitemapQuery);
	const folders = { project: 'projects', experience: 'experience' } as const;

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		entry('/'),
		entry('/art'),
		...pages.map((page) => entry(`/${folders[page._type]}/${page.slug}`, page._updatedAt)),
		'</urlset>'
	].join('\n');

	return new Response(body, {
		headers: { 'content-type': 'application/xml', 'cache-control': 'public, s-maxage=3600' }
	});
}
