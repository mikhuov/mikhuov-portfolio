<script lang="ts">
	import type { Settings } from '#lib/types.ts';

	let { settings }: { settings: Settings } = $props();
</script>

<footer class="cluster spread muted small">
	<p>{settings.footerText}</p>
	{#if settings.repository}
		<a href={settings.repository} rel="external" target="_blank">
			{settings.labels?.repositoryLink}
		</a>
	{/if}
</footer>

<style>
	footer {
		gap: var(--space-3) var(--space-6);
		padding-block: var(--space-10);
		border-top: var(--rule-heavy) solid var(--ink);
	}

	a {
		opacity: 0.6;
		transition: opacity var(--duration-fast);
	}

	a:hover,
	a:focus-visible {
		opacity: 1;
	}

	@media (max-width: 620px) {
		footer {
			flex-direction: column;
			align-items: start;
		}
	}
</style>
