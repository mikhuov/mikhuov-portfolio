<script lang="ts">
	import { resolve } from '$app/paths';

	import Carousel from '#lib/components/Carousel.svelte';
	import CompanyLogo from '#lib/components/CompanyLogo.svelte';
	import ProfileCard from '#lib/components/ProfileCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Seo from '#lib/components/Seo.svelte';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { home, settings } = $derived(data);

	let [firstName, ...lastNames] = $derived(settings.name?.split(' ') ?? []);
</script>

<Seo title="{settings.name} — {settings.role}" description={home.intro} image={settings.logo} />

<section class="hero">
	<div>
		<p class="label">{home.eyebrow}</p>
		<h1>{firstName}<span>{lastNames.join(' ')}</span></h1>
		<div class="lead">
			<p>{home.intro}</p>
			<div class="cluster">
				{#if home.workLinkLabel}
					<a class="pill pill-solid" href="{resolve('/')}#work">{home.workLinkLabel}</a>
				{/if}
				{#if settings.github}
					<a class="pill" href={settings.github} rel="external" target="_blank">GitHub</a>
				{/if}
			</div>
		</div>
	</div>
	{#if home.profile}
		<ProfileCard profile={home.profile} {settings} />
	{/if}
</section>

<section id="work" class="section work" aria-labelledby="work-title">
	<div class="stack section-top">
		<h2 id="work-title">{home.workTitle}</h2>
		<p class="small muted">{home.workSubtitle}</p>
	</div>
	{#if home.projects?.length}
		<Carousel labelledby="work-title">
			{#each home.projects as project (project._id)}
				<ProjectCard {project} linkLabel={settings.labels?.exploreProject} />
			{/each}
		</Carousel>
	{/if}
</section>

<section id="experience" class="section split" aria-labelledby="experience-title">
	<div class="experience-intro">
		{#if home.experienceEyebrow}<p class="label">{home.experienceEyebrow}</p>{/if}
		<h2 id="experience-title">{home.experienceTitle}</h2>
		<p class="muted">{home.experienceIntro}</p>
	</div>
	<div class="experience-list">
		{#each home.experience ?? [] as entry (entry._id)}
			<article class="entry">
				<div class="entry-title cluster spread">
					<h3 id="role-{entry._id}" class="subheading">{entry.role}</h3>
					{#if entry.logo}<CompanyLogo logo={entry.logo} decorative />{/if}
				</div>
				<p class="meta mono small">{[entry.company, entry.period].filter(Boolean).join(' · ')}</p>
				<p class="muted">{entry.description}</p>
				{#if entry.slug && settings.labels?.viewExperience}
					<a
						class="more pill"
						href={resolve('/experience/[slug]', { slug: entry.slug })}
						aria-describedby="role-{entry._id}"
					>
						{settings.labels.viewExperience}&nbsp;<span aria-hidden="true">→</span>
					</a>
				{/if}
			</article>
		{/each}
		{#if settings.github && home.experienceLinkLabel}
			<div class="actions cluster">
				<a class="pill" href={settings.github} rel="external" target="_blank">
					{home.experienceLinkLabel}
				</a>
			</div>
		{/if}
	</div>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
		align-items: center;
		gap: var(--space-12);
		padding-block: var(--space-16) var(--space-20);
	}

	h1 {
		position: relative;
		z-index: 1;
		margin-top: var(--space-6);
		font-size: var(--text-display);
		line-height: var(--leading-tight);
	}

	h1 span {
		display: block;
		color: var(--orange);
		text-shadow:
			4px 4px 0 var(--paper),
			8px 8px 0 var(--violet);
	}

	.lead {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		gap: var(--space-8);
		margin-top: var(--space-10);
	}

	.lead p {
		max-width: var(--measure-short);
		font-size: var(--text-md);
		white-space: pre-line;
	}

	/* Heading in the first column, a two-card carousel across the other two. */
	.work {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-10);
	}

	.work :global(.carousel) {
		grid-column: span 2;
	}

	.section-top {
		align-items: start;
		gap: var(--space-6);
	}

	.section-top h2 {
		font-size: var(--text-section);
	}

	.section-top p {
		max-width: var(--measure-short);
		white-space: pre-line;
	}

	.experience-intro h2 {
		font-size: var(--text-title);
		white-space: pre-line;
	}

	.experience-intro p:last-child {
		margin-top: var(--space-5);
	}

	.entry {
		padding-block: var(--space-6);
		border-bottom: var(--rule) solid var(--line);
	}

	.entry-title {
		flex-wrap: nowrap;
		gap: var(--space-4);
	}

	.meta {
		margin-block: var(--space-2) var(--space-3);
	}

	/* A borderless pill at the end of the entry; it still fills in on hover. The negative margin lines
	   the text up with the logo above (the page gutter is wider, so it never overflows the screen). */
	.more {
		display: flex;
		width: fit-content;
		margin: var(--space-3) calc(-1 * var(--space-4)) 0 auto;
		padding-inline: var(--space-4);
		border-color: transparent;
	}

	.experience-list .actions {
		margin-top: var(--space-6);
	}

	@media (max-width: 1050px) {
		.hero {
			grid-template-columns: 1.3fr 1fr;
			gap: var(--space-8);
		}

		.lead {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-5);
		}

		.work {
			display: block;
		}

		.section-top {
			margin-bottom: var(--space-10);
		}
	}

	@media (max-width: 850px) {
		.hero {
			grid-template-columns: 1fr;
			gap: var(--space-12);
			padding-block: var(--space-12);
		}

		.lead {
			grid-template-columns: 1fr 1fr;
		}

		.section-top {
			gap: var(--space-4);
		}
	}

	@media (max-width: 620px) {
		/* No top bar on phones: the hero starts the page and the whole CV card fits above the dock. */
		.hero {
			gap: var(--space-6);
			padding-top: var(--space-6);
		}

		h1 {
			margin-top: var(--space-4);
		}

		.lead {
			grid-template-columns: 1fr;
			margin-top: var(--space-6);
		}

		.section-top {
			margin-bottom: var(--space-8);
		}

		.experience-list {
			border-top: var(--rule) solid var(--line);
		}
	}
</style>
