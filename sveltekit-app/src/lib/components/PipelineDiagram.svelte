<script lang="ts">
	import type { Diagram } from '#lib/types.ts';

	let { diagram }: { diagram: Diagram } = $props();

	let steps = $derived(diagram.steps ?? []);
	let hasShared = $derived(Boolean(diagram.shared) && steps.length > 0);
</script>

<!-- Steps in a row with arrows between them, and an optional shared layer linked to every step.
     A step can hold parallel boxes; their arrows join before the next step. -->
<div class="diagram" role="img" aria-label={diagram.alt}>
	<div class="canvas" class:linked={hasShared}>
		{#if diagram.caption}
			<p class="caption">{diagram.caption}</p>
		{/if}
		<ol class="steps" style:--steps={steps.length}>
			{#each steps as step (step._key)}
				<li>
					<span class="note">{step.note ?? ''}</span>
					<div class="boxes" class:joined={step.parallel?.length}>
						{#each [step.label, ...(step.parallel ?? [])] as label, index (index)}
							<span class="slot"><span class="node {step.tone ?? 'plain'}">{label}</span></span>
						{/each}
					</div>
				</li>
			{/each}
		</ol>
		{#if hasShared}
			<div class="node shared">{diagram.shared}</div>
		{/if}
	</div>
</div>

<style>
	/* Drawn like a figure: every size is a multiple of --u, so it scales with its container. */
	.diagram {
		width: 100%;
		container-type: inline-size;
	}

	.canvas {
		--u: calc(100cqi / 560);
		--node: calc(132 * var(--u));
		--node-height: calc(72 * var(--u));
		--arrow: calc(50 * var(--u));
		--drop: calc(80 * var(--u));
		/* Lines never go below one pixel, or small diagrams render them too dark. */
		--line: max(1px, 1.5 * var(--u));
		--stroke: max(1px, 2 * var(--u));
		--dash: calc(6 * var(--u));

		padding: calc(28 * var(--u)) calc(32 * var(--u)) calc(38 * var(--u));
	}

	.caption {
		color: var(--muted);
		font: calc(12 * var(--u)) / 1.2 var(--mono);
		letter-spacing: var(--tracking-label);
	}

	.steps {
		display: grid;
		/* Full-size nodes when they fit; with more steps the nodes narrow instead of wrapping. */
		grid-template-columns: repeat(var(--steps), minmax(0, var(--node)));
		justify-content: center;
		column-gap: var(--arrow);
		margin-top: calc(37 * var(--u));
		padding: 0;
		list-style: none;
	}

	li {
		position: relative;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: calc(6 * var(--u));
	}

	/* Every step's boxes sit on the same centre line, so the arrows between steps line up. */
	.boxes {
		position: relative;
		display: grid;
		align-self: center;
		gap: calc(14 * var(--u));
	}

	.slot {
		position: relative;
		display: grid;
	}

	.note {
		min-height: 1lh;
		color: var(--muted);
		font: calc(12 * var(--u)) / 1.2 var(--mono);
		text-align: center;
	}

	.node {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		min-height: var(--node-height);
		padding: calc(6 * var(--u));
		border: var(--line) solid var(--ink);
		border-radius: calc(6 * var(--u));
		background: var(--paper);
		/* Set explicitly: text styles around the diagram (such as muted prose) must not reach it. */
		color: var(--ink);
		font: var(--weight-bold) calc(20 * var(--u)) / 1.1 var(--font);
		text-align: center;
		text-wrap: balance;
	}

	.node.orange {
		background: var(--orange);
	}

	.node.violet,
	.node.shared {
		border-color: var(--violet);
		background: var(--violet-light);
	}

	/* Arrows run in halves: out of every box to a junction midway, then into every box of the next
	   step, ending in a chevron. With parallel boxes, a vertical line joins the halves. */
	li:not(:last-child) .slot::after,
	li + li .node::before,
	li + li .node::after,
	li:not(:last-child) .joined::after,
	li + li .joined::before {
		content: '';
		position: absolute;
	}

	li:not(:last-child) .slot::after {
		top: 50%;
		left: 100%;
		width: calc(var(--arrow) / 2 + var(--stroke) / 2);
		border-top: var(--stroke) solid var(--ink);
	}

	li + li .node::before {
		top: 50%;
		right: 100%;
		width: calc(var(--arrow) / 2);
		border-top: var(--stroke) solid var(--ink);
	}

	li:not(:last-child) .joined::after,
	li + li .joined::before {
		top: calc(var(--node-height) / 2);
		bottom: calc(var(--node-height) / 2 - var(--stroke));
		border-left: var(--stroke) solid var(--ink);
	}

	li:not(:last-child) .joined::after {
		left: calc(100% + var(--arrow) / 2 - var(--stroke) / 2);
	}

	li + li .joined::before {
		right: calc(100% + var(--arrow) / 2 - var(--stroke) / 2);
	}

	li + li .node::after {
		top: 50%;
		right: calc(100% + 1 * var(--u));
		width: calc(9 * var(--u));
		aspect-ratio: 1;
		border-top: var(--stroke) solid var(--ink);
		border-right: var(--stroke) solid var(--ink);
		translate: 0 -50%;
		rotate: 45deg;
	}

	/* Dashed links: down from each step, then across to the next step, meeting the shared layer. */
	.linked li::before,
	.linked li:not(:last-child)::after {
		content: '';
		position: absolute;
		top: 100%;
	}

	.linked li::before {
		left: calc(50% - var(--line) / 2);
		width: var(--line);
		height: var(--drop);
		background: repeating-linear-gradient(
			var(--violet) 0 var(--dash),
			transparent 0 calc(2 * var(--dash))
		);
	}

	.linked li:not(:last-child)::after {
		left: 50%;
		width: calc(100% + var(--arrow));
		height: var(--line);
		margin-top: calc(var(--drop) - var(--line));
		background: repeating-linear-gradient(
			to right,
			var(--violet) 0 var(--dash),
			transparent 0 calc(2 * var(--dash))
		);
	}

	.shared {
		width: var(--node);
		min-height: calc(44 * var(--u));
		margin: calc(58 * var(--u)) auto 0;
		color: var(--muted);
		font: calc(12 * var(--u)) / 1.2 var(--mono);
	}

	/* The dashes flow while the diagram, or the link around it, is hovered or focused. */
	@media (hover: hover) {
		.diagram:hover li::before,
		:global(a:hover) li::before {
			animation: flow-down var(--duration-flow) linear infinite;
		}

		.diagram:hover li::after,
		:global(a:hover) li::after {
			animation: flow-across var(--duration-flow) linear infinite;
		}
	}

	:global(a:focus-visible) li::before {
		animation: flow-down var(--duration-flow) linear infinite;
	}

	:global(a:focus-visible) li::after {
		animation: flow-across var(--duration-flow) linear infinite;
	}

	@keyframes flow-down {
		to {
			background-position: 0 calc(4 * var(--dash));
		}
	}

	@keyframes flow-across {
		to {
			background-position: calc(4 * var(--dash)) 0;
		}
	}
</style>
