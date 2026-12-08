<script lang="ts">
	import '@fontsource/barlow-condensed/800.css';
	import '#lib/styles/global.css';

	import { injectAnalytics } from '@vercel/analytics/sveltekit-next';

	import { dev } from '$app/env';
	import { onNavigate } from '$app/navigation';

	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';

	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// Vercel Web Analytics: a page view per navigation, grouped by route. In development it only logs.
	injectAnalytics({ mode: dev ? 'development' : 'production' });

	onNavigate((navigation) => {
		// Smooth scrolling is for links within a page (SvelteKit leaves those to the browser). A page
		// change jumps straight to its scroll position, so the view transition captures the new page
		// where it will actually be shown.
		const root = document.documentElement;
		const restore = () => root.style.removeProperty('scroll-behavior');
		root.style.scrollBehavior = 'auto';
		navigation.complete.then(restore, restore);

		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link
		rel="preload"
		href="/fonts/libre-franklin-latin.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<div class="shell">
	<Header settings={data.settings} />
	<main id="main">{@render children()}</main>
	<Footer settings={data.settings} />
</div>

<style>
	.shell {
		width: min(var(--content), calc(100% - var(--gutter) * 2));
		margin-inline: auto;
	}

	.skip-link {
		position: absolute;
		top: var(--space-4);
		left: var(--gutter);
		z-index: 10;
		padding: var(--space-3) var(--space-5);
		background: var(--paper);
		transform: translateY(-200%);
	}

	.skip-link:focus {
		transform: none;
	}

	main {
		animation: enter var(--duration-slow) var(--ease) both;
	}

	/* Keeps the footer clear of the phone navigation dock. */
	@media (max-width: 620px) {
		.shell {
			padding-bottom: calc(var(--control-height) + var(--space-12));
		}
	}

	@keyframes enter {
		from {
			transform: translateY(var(--space-3));
		}
	}
</style>
