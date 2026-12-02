<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = { children: Snippet; labelledby?: string };

	let { children, labelledby }: Props = $props();

	let track: HTMLDivElement;
	let canPrevious = $state(false);
	let canNext = $state(false);
	let dragging = $state(false);

	// Mouse drag only: touch screens and trackpads already scroll the track natively.
	let drag: { pointerId: number; startX: number; startScroll: number; moved: boolean } | null =
		null;
	let suppressClick = false;

	function update() {
		canPrevious = track.scrollLeft > 4;
		canNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
	}

	function page(direction: 1 | -1) {
		track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
	}

	function snapToNearest() {
		const offset = parseFloat(getComputedStyle(track).paddingLeft);
		const cards = Array.from(track.children) as HTMLElement[];
		if (!cards.length) return;
		const nearest = cards.reduce((best, card) =>
			Math.abs(card.offsetLeft - offset - track.scrollLeft) <
			Math.abs(best.offsetLeft - offset - track.scrollLeft)
				? card
				: best
		);
		track.scrollTo({ left: nearest.offsetLeft - offset, behavior: 'smooth' });
	}

	function onpointerdown(event: PointerEvent) {
		suppressClick = false;
		if (event.pointerType !== 'mouse' || event.button !== 0) return;
		drag = {
			pointerId: event.pointerId,
			startX: event.clientX,
			startScroll: track.scrollLeft,
			moved: false
		};
	}

	function onpointermove(event: PointerEvent) {
		if (!drag) return;
		// The button was released outside the track (or a context menu took the release), so the drag is over.
		if (event.buttons === 0) {
			onpointerup();
			return;
		}
		const distance = event.clientX - drag.startX;
		// Capture only once the pointer really moves, so a plain click still opens the card.
		if (!drag.moved && Math.abs(distance) > 6) {
			drag.moved = true;
			dragging = true;
			track.setPointerCapture(drag.pointerId);
		}
		if (drag.moved) track.scrollLeft = drag.startScroll - distance;
	}

	function onpointerup() {
		if (!drag) return;
		const { moved } = drag;
		drag = null;
		if (!moved) return;
		dragging = false;
		// Swallow only the click that ends this drag, never a later one.
		suppressClick = true;
		setTimeout(() => (suppressClick = false));
		snapToNearest();
	}

	function onclickcapture(event: MouseEvent) {
		if (!suppressClick) return;
		event.preventDefault();
		event.stopPropagation();
		suppressClick = false;
	}

	$effect(() => {
		update();
		const observer = new ResizeObserver(update);
		observer.observe(track);
		return () => observer.disconnect();
	});
</script>

<div class="carousel">
	<!-- A scrollable region must be keyboard focusable; the pointer handlers add mouse dragging. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		bind:this={track}
		class="track"
		class:dragging
		role="region"
		aria-labelledby={labelledby}
		tabindex="0"
		onscroll={update}
		{onpointerdown}
		{onpointermove}
		{onpointerup}
		onpointercancel={onpointerup}
		{onclickcapture}
		ondragstart={(event) => event.preventDefault()}
	>
		{@render children()}
	</div>
	{#if canPrevious || canNext}
		<div class="controls cluster">
			<button
				type="button"
				class="pill"
				aria-label="Previous"
				disabled={!canPrevious}
				onclick={() => page(-1)}
			>
				←
			</button>
			<button
				type="button"
				class="pill"
				aria-label="Next"
				disabled={!canNext}
				onclick={() => page(1)}
			>
				→
			</button>
		</div>
	{/if}
</div>

<style>
	.carousel {
		--gap: var(--space-10);
		--bleed: var(--space-3);
		--per-view: 2;

		min-width: 0;
	}

	.track {
		position: relative;
		display: flex;
		gap: var(--gap);
		/* Room for the card shadows and focus rings, which overflow would otherwise clip. */
		margin: calc(-1 * var(--bleed));
		padding: var(--bleed) var(--bleed) var(--space-10);
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-padding-inline: var(--bleed);
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	.track::-webkit-scrollbar {
		display: none;
	}

	.track > :global(*) {
		flex: 0 0 calc((100% - (var(--per-view) - 1) * var(--gap)) / var(--per-view));
		scroll-snap-align: start;
	}

	@media (hover: hover) and (pointer: fine) {
		.track {
			cursor: grab;
		}
	}

	.dragging {
		cursor: grabbing;
		scroll-snap-type: none;
		user-select: none;
	}

	/* No hover flips or link clicks while the track is being dragged. */
	.dragging > :global(*) {
		pointer-events: none;
	}

	.controls {
		justify-content: end;
	}

	.controls .pill {
		min-width: var(--control-height);
		padding-inline: var(--space-4);
	}

	.controls .pill:disabled {
		opacity: 0.35;
		pointer-events: none;
	}

	@media (max-width: 620px) {
		.carousel {
			--gap: var(--space-5);
		}

		/* One card per view, with the next one peeking in to show there is more. */
		.track > :global(*) {
			flex-basis: 86%;
		}
	}
</style>
