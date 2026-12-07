<script lang="ts">
	import type { Profile, Settings } from '#lib/types.ts';

	let { profile, settings }: { profile: Profile; settings: Settings } = $props();

	let lines = $derived(profile.headline?.split('\n').filter((line) => line.trim()) ?? []);
	let paragraphs = $derived(profile.text?.split(/\n\s*\n/).filter((text) => text.trim()) ?? []);
</script>

<aside class="card" aria-labelledby="profile-title">
	{#if profile.sticker}
		<span class="sticker mono">{profile.sticker}</span>
	{/if}
	<div class="top cluster spread mono">
		<span>{profile.kicker}</span>
		{#if settings.role}<span>{settings.role}</span>{/if}
	</div>
	<h2 id="profile-title">
		{#each lines as line, index (index)}
			<span>{line}</span>
		{/each}
	</h2>
	<div class="text">
		{#each paragraphs as paragraph, index (index)}
			<p>{paragraph}</p>
		{/each}
	</div>
	{#if settings.cvUrl || settings.linkedin}
		<div class="actions cluster">
			{#if settings.cvUrl}
				<a class="pill cv" href="{settings.cvUrl}?dl=" rel="external" download>
					{settings.labels?.downloadCv}
				</a>
			{/if}
			{#if settings.linkedin}
				<a class="pill" href={settings.linkedin} rel="external" target="_blank">LinkedIn</a>
			{/if}
		</div>
	{/if}
</aside>

<style>
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-self: end;
		width: min(100%, var(--profile-width));
		min-width: 0;
		aspect-ratio: 3 / 4;
		margin-top: var(--space-8);
		padding: var(--space-6);
		border: var(--rule-heavy) solid var(--ink);
		background: var(--violet);
		color: var(--paper);
		box-shadow: var(--shadow-large);
		transform: rotate(2deg);
	}

	.sticker {
		position: absolute;
		top: calc(-1 * var(--space-8));
		right: var(--space-6);
		padding: var(--space-2) var(--space-5);
		border: var(--rule) solid var(--ink);
		border-radius: var(--pill);
		background: var(--orange);
		color: var(--ink);
		font-size: var(--text-sm);
		transform: rotate(-8deg);
	}

	.top {
		gap: var(--space-2);
		padding-bottom: var(--space-4);
		border-bottom: var(--rule) solid var(--paper);
		font-size: var(--text-xs);
		line-height: 1.4;
	}

	h2 {
		margin-block: var(--space-6);
		font-size: var(--text-card-headline);
		line-height: 1;
	}

	h2 span {
		display: block;
	}

	h2 span:nth-child(2) {
		color: var(--orange);
	}

	.text {
		display: grid;
		gap: var(--space-3);
		margin-top: auto;
		font-size: var(--text-card-body);
		/* Light text on the violet reads thin at regular weight. */
		font-weight: var(--weight-medium);
		line-height: var(--leading-snug);
	}

	.actions {
		padding-top: var(--space-5);
	}

	/* The default violet focus ring would disappear on the violet card. */
	.pill:focus-visible {
		outline-color: var(--paper);
	}

	.pill:hover {
		background: var(--paper);
		color: var(--ink);
	}

	.cv {
		border-color: var(--ink);
		background: var(--orange);
		color: var(--ink);
	}

	@media (max-width: 1050px) {
		.card {
			padding: var(--space-5);
		}
	}

	@media (max-width: 850px) {
		.card {
			margin-bottom: var(--space-6);
		}
	}

	/* Smaller on phones, so the whole card fits above the navigation dock. */
	@media (max-width: 620px) {
		.card {
			justify-self: center;
			width: min(90%, var(--profile-width));
			padding: var(--space-4);
			margin-top: var(--space-6);
			box-shadow: var(--shadow);
		}

		.top {
			padding-bottom: var(--space-3);
		}

		.text {
			font-size: var(--text-sm);
		}

		h2 {
			margin-block: var(--space-4);
		}
	}
</style>
