import { ALLOW_INDEXING, SITE_URL } from '$app/env/private';

export function GET() {
	const body =
		ALLOW_INDEXING && SITE_URL
			? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
			: 'User-agent: *\nDisallow: /\n';

	return new Response(body, { headers: { 'content-type': 'text/plain' } });
}
