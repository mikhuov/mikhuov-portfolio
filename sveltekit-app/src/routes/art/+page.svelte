<script lang="ts">
	import { resolve } from '$app/paths';

	import SanityImage from '#lib/components/SanityImage.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { urlFor } from '#lib/sanity/image.ts';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { art, settings } = $derived(data);
</script>

<Seo title="{art.title} | {settings.name}" description={art.intro} />

<div class="page-heading">
	<p class="label">{art.eyebrow}</p>
	<h1>{art.title}</h1>
	<p class="intro">{art.intro}</p>
</div>

<div class="gallery">
	{#each art.artworks ?? [] as artwork (artwork._id)}
		<figure>
			{#if artwork.image?.asset}
				<a class="piece fit" href={urlFor(artwork.image).url()} rel="external" target="_blank">
					<SanityImage image={artwork.image} sizes="(max-width: 580px) 90vw, 560px" />
				</a>
			{/if}
			<figcaption class="cluster spread">
				<h2 class="subheading">{artwork.title}</h2>
				{#if artwork.caption}<span class="small muted">{artwork.caption}</span>{/if}
			</figcaption>
		</figure>
	{/each}
</div>

<section class="section cluster spread teaser" aria-labelledby="teaser-title">
	<div>
		<h2 id="teaser-title">{art.teaserTitle}</h2>
		<p class="muted">{art.teaserText}</p>
	</div>
	<a class="pill pill-solid" href="{resolve('/')}#work">{art.teaserLinkLabel}</a>
</section>

<style>
	.gallery {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		gap: var(--space-12);
		margin-bottom: var(--space-20);
		padding: var(--space-3);
	}

	figure {
		transform: rotate(-1deg);
		transition: transform var(--duration-fast);
	}

	figure:nth-child(even) {
		margin-top: var(--space-16);
		transform: rotate(1.5deg);
	}

	figure:hover,
	figure:focus-within {
		transform: translateY(var(--lift)) rotate(0deg);
	}

	.piece {
		position: relative;
		display: block;
		aspect-ratio: 1;
		overflow: hidden;
		border: var(--rule) solid var(--ink);
		background: var(--paper);
		box-shadow: var(--shadow);
		transition: box-shadow var(--duration-fast);
	}

	figure:hover .piece,
	figure:focus-within .piece {
		box-shadow: var(--shadow-large);
	}

	/* The padding is a mat, so wide pieces don't run into the frame. */
	.piece :global(img) {
		position: absolute;
		inset: 0;
		padding: var(--space-6);
	}

	figcaption {
		gap: var(--space-2) var(--space-4);
		padding-top: var(--space-5);
	}

	.teaser {
		gap: var(--space-6);
	}

	.teaser h2 {
		margin-bottom: var(--space-2);
		font-size: var(--text-title);
	}

	@media (max-width: 620px) {
		.gallery {
			grid-template-columns: minmax(0, 1fr);
		}

		figure,
		figure:nth-child(even) {
			margin-top: 0;
			transform: rotate(-0.8deg);
		}

		figure:nth-child(even) {
			transform: rotate(0.8deg);
		}

		figure:hover,
		figure:focus-within {
			transform: translateY(var(--lift)) rotate(0deg);
		}
	}
</style>
