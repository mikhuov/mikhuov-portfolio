<script lang="ts">
	import { resolve } from '$app/paths';

	import type { FeaturedProject } from '#lib/types.ts';

	import PipelineDiagram from './PipelineDiagram.svelte';
	import SanityImage from './SanityImage.svelte';

	type Props = {
		project: FeaturedProject;
		linkLabel?: string | null;
	};

	let { project, linkLabel }: Props = $props();
</script>

<a
	class="deed"
	class:violet={project.theme === 'violet'}
	href={resolve('/projects/[slug]', { slug: project.slug ?? '' })}
>
	<div class="flip">
		<div class="face front">
			<div class="frame">
				<div class="band">
					<div class="cluster label">
						<span>{project.category}</span>
					</div>
					<h3>{project.title}</h3>
				</div>
				<p class="summary">{project.summary}</p>
				{#if project.facts?.length}
					<dl>
						{#each project.facts as fact (fact._key)}
							<div>
								<dt>{fact.label}</dt>
								<dd>{fact.value}</dd>
							</div>
						{/each}
					</dl>
				{/if}
				{#if linkLabel}
					<div class="cta cluster spread label">
						<span>{linkLabel}</span>
						<span aria-hidden="true">→</span>
					</div>
				{/if}
			</div>
		</div>
		<div class="face back" aria-hidden="true">
			<div class="cluster label">
				<span>{project.category}</span>
			</div>
			<div
				class="art fit"
				class:dotted={project.diagram}
				style:--transition-name="project-{project.slug}"
			>
				{#if project.diagram}
					<PipelineDiagram diagram={project.diagram} />
				{:else if project.cover}
					<SanityImage image={project.cover} sizes="21rem" />
				{/if}
			</div>
			<div class="cluster spread label">
				<span>{project.status}</span>
				{#if linkLabel}<span>{linkLabel} →</span>{/if}
			</div>
		</div>
	</div>
</a>

<style>
	.deed {
		--group: var(--orange);
		--group-ink: var(--ink);
		--group-light: var(--orange-light);

		display: grid;
		color: inherit;
		text-decoration: none;
		perspective: 1600px;
		container-type: inline-size;
	}

	.violet {
		--group: var(--violet);
		--group-ink: var(--paper);
		--group-light: var(--violet-light);
	}

	.flip {
		position: relative;
		display: grid;
		/* Portrait 5:7 card at any column width; taller only if the content needs it. */
		min-height: 140cqi;
		transition: transform var(--duration-slow) var(--ease);
		transform-style: preserve-3d;
	}

	/* Hover flips the card to show its cover; touch devices keep the front. */
	@media (hover: hover) {
		.deed:hover .flip {
			transform: rotateY(180deg);
		}

		.deed:hover .art {
			view-transition-name: var(--transition-name);
		}
	}

	.deed:focus-visible {
		outline: none;
	}

	.deed:focus-visible .flip {
		transform: rotateY(180deg);
	}

	/* The cover morphs into the project page only while it faces the viewer: an unflipped card
	   (a tap on a phone) would hand the transition a mirrored snapshot of the back. */
	.deed:focus-visible .art {
		view-transition-name: var(--transition-name);
	}

	.deed:focus-visible .face {
		outline: var(--focus-width) solid var(--orange);
		outline-offset: var(--focus-offset);
	}

	.face {
		grid-area: 1 / 1;
		min-width: 0;
		border-radius: var(--radius-card);
		background: var(--stock);
		box-shadow: var(--shadow-card);
		backface-visibility: hidden;
	}

	.front {
		padding: var(--space-3);
	}

	/* A double printed border: the frame's own line and an outline just outside it. */
	.frame {
		display: flex;
		flex-direction: column;
		height: 100%;
		padding: 0 var(--space-6) var(--space-5);
		border: var(--rule-medium) solid var(--ink);
		border-radius: var(--radius-inner);
		outline: var(--rule) solid var(--ink);
		outline-offset: var(--space-1);
	}

	.band {
		margin-inline: calc(-1 * var(--space-6));
		padding: var(--space-4) var(--space-6) var(--space-6);
		border-bottom: var(--rule-medium) solid var(--ink);
		background: var(--group);
		color: var(--group-ink);
		text-align: center;
	}

	/* Every band reserves two title lines, so the bands line up across cards. */
	h3 {
		display: grid;
		place-items: center;
		min-height: 2lh;
		margin-top: var(--space-5);
		text-wrap: balance;
		/* Scales with the card so titles keep to two lines on narrow cards too. */
		font: var(--weight-heavy) clamp(1.6rem, 9cqi, var(--text-card-title)) / var(--leading-tight)
			var(--font-condensed);
		letter-spacing: normal;
		text-transform: uppercase;
	}

	.summary {
		margin-block: var(--space-5);
		color: var(--muted);
		font-size: var(--text-card-body);
		text-align: center;
	}

	dl {
		display: grid;
		gap: var(--space-1);
		margin-top: auto;
		padding-top: var(--space-4);
		border-top: var(--rule) solid var(--ink);
		font-size: var(--text-sm);
	}

	dl div {
		display: flex;
		align-items: baseline;
	}

	dt {
		display: flex;
		flex: 1;
		align-items: baseline;
		font-weight: var(--weight-semibold);
	}

	/* Dotted leader between a fact's label and its value. */
	dt::after {
		content: '';
		flex: 1;
		min-width: var(--space-4);
		margin-inline: var(--space-2);
		border-bottom: var(--rule-medium) dotted var(--leader);
		translate: 0 calc(-1 * var(--space-1));
	}

	dd {
		text-align: right;
	}

	.cta {
		margin-top: var(--space-5);
		padding-top: var(--space-4);
		border-top: var(--rule) solid var(--ink);
	}

	.back {
		display: grid;
		grid-template-rows: auto 1fr auto;
		gap: var(--space-4);
		padding: var(--space-4);
		transform: rotateY(180deg);
	}

	.art {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		place-items: center;
		overflow: hidden;
		border: var(--rule-medium) solid var(--ink);
		border-radius: var(--radius-inner);
		background-color: var(--group-light);
	}

	.art.dotted {
		padding: var(--space-3);
	}
</style>
