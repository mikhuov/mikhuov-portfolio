<script lang="ts">
	import { imageDimensions, urlFor } from '#lib/sanity/image.ts';

	type Props = {
		image: { asset?: { _ref: string } | null; alt?: string | null };
		sizes: string;
		eager?: boolean;
	};

	let { image, sizes, eager = false }: Props = $props();

	const widths = [400, 800, 1200, 1600, 2400];

	let { width, height } = $derived(imageDimensions(image));
	let srcset = $derived(
		widths
			.filter((candidate) => candidate < width)
			.concat(width)
			.map((candidate) => `${urlFor(image).width(candidate).url()} ${candidate}w`)
			.join(', ')
	);
</script>

<!-- An image field can hold alt text without an uploaded file; render nothing rather than fail. -->
{#if image.asset}
	<img
		src={urlFor(image).width(Math.min(width, 1200)).url()}
		{srcset}
		{sizes}
		{width}
		{height}
		alt={image.alt ?? ''}
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : 'auto'}
		decoding="async"
	/>
{/if}
