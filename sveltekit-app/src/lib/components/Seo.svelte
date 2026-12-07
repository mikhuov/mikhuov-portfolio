<script lang="ts">
	import { page } from '$app/state';

	import { shareImageUrl } from '#lib/sanity/image.ts';

	type Props = {
		title: string;
		description?: string | null;
		image?: { asset?: { _ref: string } | null } | null;
		type?: 'website' | 'article';
	};

	let { title, description, image, type = 'website' }: Props = $props();

	let canonical = $derived(page.data.siteUrl ? page.data.siteUrl + page.url.pathname : undefined);
</script>

<svelte:head>
	<title>{title}</title>
	{#if description}
		<meta name="description" content={description} />
		<meta property="og:description" content={description} />
	{/if}
	{#if !page.data.indexable}
		<meta name="robots" content="noindex, nofollow" />
	{/if}
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	{#if image?.asset}
		<meta property="og:image" content={shareImageUrl(image)} />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
	{#if canonical}
		<link rel="canonical" href={canonical} />
		<meta property="og:url" content={canonical} />
	{/if}
</svelte:head>
