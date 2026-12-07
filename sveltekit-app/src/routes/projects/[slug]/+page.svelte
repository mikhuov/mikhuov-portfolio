<script lang="ts">
	import { PortableText } from '@portabletext/svelte';

	import { resolve } from '$app/paths';

	import PipelineDiagram from '#lib/components/PipelineDiagram.svelte';
	import PortableDiagram from '#lib/components/PortableDiagram.svelte';
	import PortableImage from '#lib/components/PortableImage.svelte';
	import SanityImage from '#lib/components/SanityImage.svelte';
	import Seo from '#lib/components/Seo.svelte';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let { project, settings } = $derived(data);
</script>

<Seo
	title="{project.title} | {settings.name}"
	description={project.summary}
	image={project.cover}
	type="article"
/>

<div class="page-heading">
	<a class="pill" href="{resolve('/')}#work">{settings.labels?.backToWork}</a>
	<p class="label">{project.category} / {project.status}</p>
	<h1>{project.title}</h1>
	<p class="intro">{project.summary}</p>
</div>

<div class="cover" class:violet={project.theme === 'violet'} class:dotted={project.diagram}>
	<div class="frame fit" style:view-transition-name="project-{project.slug}">
		{#if project.diagram}
			<PipelineDiagram diagram={project.diagram} />
		{:else if project.cover}
			<SanityImage image={project.cover} sizes="(max-width: 1280px) 90vw, 1000px" eager />
		{/if}
	</div>
</div>

<div class="split case" class:violet={project.theme === 'violet'}>
	<aside>
		<h2 class="subheading">{settings.labels?.projectDetails}</h2>
		{#if project.technologies?.length}
			<dl class="stack">
				<dt class="label">{settings.labels?.technologies}</dt>
				<dd>
					<ul class="cluster">
						{#each project.technologies as technology (technology)}
							<li class="tag small">{technology}</li>
						{/each}
					</ul>
				</dd>
			</dl>
		{/if}
		<div class="actions cluster">
			{#if project.github}
				<a class="pill pill-solid" href={project.github} rel="external" target="_blank">
					{settings.labels?.viewOnGithub}
				</a>
			{/if}
			{#if project.live}
				<a class="pill" href={project.live} rel="external" target="_blank">
					{settings.labels?.visitProject}
				</a>
			{/if}
		</div>
	</aside>
	<div class="prose">
		{#if project.body}
			<PortableText
				value={project.body}
				components={{ types: { image: PortableImage, pipelineDiagram: PortableDiagram } }}
			/>
		{/if}
	</div>
</div>

<style>
	.cover {
		position: relative;
		aspect-ratio: 2.4;
		margin: var(--space-3);
		border: var(--rule-heavy) solid var(--ink);
		background-color: var(--orange-light);
		box-shadow: var(--shadow-large);
		transform: rotate(-1deg);
	}

	.cover.violet {
		background-color: var(--violet-light);
	}

	.frame {
		position: absolute;
		top: 6%;
		left: 50%;
		display: grid;
		/* A fixed cell, so a cover of any shape is fitted inside instead of growing the frame. */
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		height: 88%;
		aspect-ratio: 1.65;
		translate: -50% 0;
	}

	.case {
		padding-block: var(--space-16) var(--space-20);
	}

	aside {
		align-self: start;
		padding-top: var(--space-5);
		border-top: var(--rule-heavy) solid var(--ink);
	}

	aside h2 {
		padding-bottom: var(--space-5);
	}

	dl {
		gap: var(--space-3);
		padding-block: var(--space-3) var(--space-5);
		border-bottom: var(--rule) solid var(--line);
	}

	ul {
		gap: var(--space-2);
		padding: 0;
		list-style: none;
	}

	.tag {
		padding: var(--space-1) var(--space-3);
		border: var(--rule) solid var(--ink);
		border-radius: var(--pill);
		line-height: var(--leading-snug);
	}

	/* The project's colour, for diagrams in the write-up. */
	.case {
		--theme-light: var(--orange-light);
	}

	.case.violet {
		--theme-light: var(--violet-light);
	}

	.actions {
		margin-top: var(--space-6);
	}

	.prose {
		max-width: var(--reading);
	}

	.prose > :global(* + *) {
		margin-top: var(--space-5);
	}

	.prose :global(h2) {
		font-size: var(--text-card);
	}

	.prose :global(h2:not(:first-child)) {
		margin-top: var(--space-12);
	}

	.prose :global(p),
	.prose :global(li) {
		color: var(--muted);
	}

	.prose :global(blockquote) {
		padding-left: var(--space-4);
		border-left: var(--rule-heavy) solid var(--orange);
	}

	@media (max-width: 850px) {
		.case {
			padding-top: var(--space-12);
		}
	}

	@media (max-width: 620px) {
		.cover {
			aspect-ratio: 1.5;
			box-shadow: var(--shadow);
			transform: rotate(-0.8deg);
		}
	}
</style>
