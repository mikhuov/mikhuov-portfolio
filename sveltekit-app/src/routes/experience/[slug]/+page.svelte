<script lang="ts">
	import { resolve } from '$app/paths';

	import CompanyLogo from '#lib/components/CompanyLogo.svelte';
	import SanityImage from '#lib/components/SanityImage.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { imageDimensions, urlFor } from '#lib/sanity/image.ts';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { experience, settings } = $derived(data);

	type Images = { asset?: { _ref: string } | null }[] | null;

	// Phone screenshots are portrait and sit four to a row; everything else two to a row.
	const isPortrait = (images: Images) =>
		Boolean(images?.length) &&
		(images ?? []).every((image) => {
			const { width, height } = imageDimensions(image);
			return height > width;
		});
</script>

<Seo
	title="{experience.company ?? experience.role} | {settings.name}"
	description={experience.about ?? experience.description}
	type="article"
/>

<div class="page-heading">
	<a class="pill" href="{resolve('/')}#experience">{settings.labels?.backToExperience}</a>
	<p class="label">{experience.period}</p>
	<!-- The logo is the title when there is one; its alt text names the company. -->
	<h1 class="title">
		{#if experience.logo?.asset}
			<CompanyLogo logo={experience.logo} eager />
		{:else}
			{experience.company ?? experience.role}
		{/if}
	</h1>
	<!-- The role, unless the text title above is already showing it. -->
	{#if experience.company || experience.logo?.asset}<p class="intro">{experience.role}</p>{/if}
</div>

<div class="section split overview">
	{#if experience.about}
		<div class="stack about">
			<h2 class="subheading">{settings.labels?.aboutCompany}</h2>
			<p class="muted">{experience.about}</p>
		</div>
	{/if}
	<div class="stack role">
		<h2 class="subheading">{settings.labels?.roleHeading}</h2>
		<p class="muted">{experience.description}</p>
	</div>
</div>

{#each experience.screenshots ?? [] as group (group._key)}
	{@const portrait = isPortrait(group.images)}
	<section class="section stack shots" aria-labelledby="shots-{group._key}">
		<h2 id="shots-{group._key}" class="subheading">{group.title}</h2>
		<ul class="grid" class:portrait>
			{#each group.images ?? [] as image (image._key)}
				<li>
					<figure class="stack">
						{#if image.asset}
							<a class="shot" href={urlFor(image).url()} rel="external" target="_blank">
								<SanityImage
									{image}
									sizes={portrait
										? '(max-width: 850px) 45vw, 320px'
										: '(max-width: 850px) 90vw, 640px'}
								/>
							</a>
						{/if}
						{#if image.caption}<figcaption class="small muted">{image.caption}</figcaption>{/if}
					</figure>
				</li>
			{/each}
		</ul>
	</section>
{/each}

<style>
	/* With no company text, the role takes the whole row. */
	.overview:not(:has(.about)) .role {
		grid-column: 1 / -1;
	}

	.title:has(:global(.logo)) {
		--company-logo-height: var(--company-logo-title);

		display: flex;
	}

	.role p,
	.about p {
		max-width: var(--reading);
	}

	.shots {
		gap: var(--space-8);
	}

	.shots:last-child {
		margin-bottom: var(--space-12);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		gap: var(--space-10) var(--space-8);
		padding: 0;
		list-style: none;
	}

	.grid.portrait {
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-8) var(--space-6);
	}

	figure {
		gap: var(--space-3);
	}

	.shot {
		display: block;
		overflow: hidden;
		border: var(--rule) solid var(--ink);
		border-radius: var(--radius-inner);
		background: var(--paper);
		box-shadow: var(--shadow-small);
		transition: box-shadow var(--duration-fast);
	}

	.portrait .shot {
		border-radius: var(--radius-card);
	}

	@media (hover: hover) {
		.shot:hover {
			box-shadow: var(--shadow);
		}
	}

	.shot :global(img) {
		width: 100%;
		height: auto;
	}

	@media (max-width: 850px) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.grid.portrait {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
