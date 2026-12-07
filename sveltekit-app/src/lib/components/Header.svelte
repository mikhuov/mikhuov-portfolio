<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	import type { Settings } from '#lib/types.ts';

	import SanityImage from './SanityImage.svelte';

	let { settings }: { settings: Settings } = $props();

	// Navigation hrefs are free text from Sanity, so a malformed one must not break the page.
	function parse(href: string | null | undefined) {
		try {
			return href ? new URL(href, page.url.href) : null;
		} catch {
			return null;
		}
	}

	const isExternal = (href: string | null | undefined) => {
		const url = parse(href);
		return url !== null && url.origin !== page.url.origin;
	};

	const onThisPage = (url: URL | null): url is URL =>
		url?.origin === page.url.origin && url.pathname === page.url.pathname;

	// A link to this page itself, such as Art on /art.
	let pageLink = $derived(
		settings.navigation?.find((link) => {
			const url = parse(link.href);
			return onThisPage(url) && !url.hash;
		})?._key
	);

	// A link to a section of this page, such as Work on the home page, while that section is in view.
	let sectionLink = $state<string>();

	let current = $derived(sectionLink ?? pageLink);

	$effect(() => {
		const sections = (settings.navigation ?? []).flatMap((link) => {
			const url = parse(link.href);
			const element = onThisPage(url) && url.hash && document.getElementById(url.hash.slice(1));
			return element ? [{ key: link._key, element }] : [];
		});

		// The section whose top has passed the upper part of the screen, or the last one at the bottom of the page.
		function update() {
			const line = innerHeight * 0.4;
			const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
			let active: { key: string; top: number } | undefined;
			for (const { key, element } of sections) {
				const top = element.getBoundingClientRect().top;
				if ((top <= line || atBottom) && top > (active?.top ?? -Infinity)) active = { key, top };
			}
			sectionLink = active?.key;
		}

		update();
		addEventListener('scroll', update, { passive: true });
		addEventListener('resize', update);
		return () => {
			removeEventListener('scroll', update);
			removeEventListener('resize', update);
		};
	});
</script>

{#snippet links()}
	{#each settings.navigation ?? [] as link (link._key)}
		{#if isExternal(link.href)}
			<a href={link.href} rel="external" target="_blank">{link.label}</a>
		{:else}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- internal paths are edited in Sanity -->
			<a href={link.href} aria-current={link._key === current ? 'page' : undefined}>
				{link.label}
			</a>
		{/if}
	{/each}
{/snippet}

<header class="cluster spread">
	<a class="brand" href={resolve('/')}>
		{#if settings.logo}
			<SanityImage image={settings.logo} sizes="7.25rem" eager />
		{/if}
	</a>
	<nav class="cluster">{@render links()}</nav>
</header>

<!-- Phones get a dock at the bottom of the screen instead of the top bar. -->
<nav class="dock">{@render links()}</nav>

<style>
	header {
		gap: var(--space-6);
		padding-block: var(--space-5);
		border-bottom: var(--rule-heavy) solid var(--ink);
	}

	.brand {
		flex-shrink: 0;
		width: var(--logo-width);
	}

	nav a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: var(--control-height);
		padding: var(--space-2) var(--space-5);
		border: var(--rule) solid transparent;
		border-radius: var(--pill);
		font-size: var(--text-sm);
		text-decoration: none;
	}

	@media (hover: hover) {
		nav a:hover {
			background: var(--violet-light);
		}
	}

	nav a[aria-current='page'] {
		border-color: currentColor;
	}

	.dock {
		display: none;
	}

	@media (max-width: 620px) {
		header {
			display: none;
		}

		.dock {
			position: fixed;
			bottom: var(--space-4);
			left: 50%;
			z-index: 5;
			display: flex;
			flex-wrap: nowrap;
			gap: var(--space-1);
			max-width: calc(100% - var(--gutter) * 2);
			padding: var(--space-1);
			/* Last resort for very large text: the links scroll inside the dock instead of spilling out. */
			overflow-x: auto;
			overscroll-behavior-x: contain;
			border: var(--rule-heavy) solid var(--ink);
			border-radius: var(--pill);
			background: var(--paper);
			box-shadow: var(--shadow-small);
			scrollbar-width: none;
			translate: -50% 0;
		}

		.dock::-webkit-scrollbar {
			display: none;
		}

		.dock a {
			flex: 1 1 auto;
			padding-inline: var(--dock-link-space);
			white-space: nowrap;
		}

		/* The dock clips what overflows it, so the focus ring is drawn inside the link. */
		.dock a:focus-visible {
			outline-offset: calc(-1 * var(--focus-width));
		}

		.dock a[aria-current='page'] {
			background: var(--ink);
			color: var(--paper);
		}
	}
</style>
