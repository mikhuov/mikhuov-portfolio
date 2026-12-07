<script lang="ts">
	import { imageDimensions, logoUrl } from '#lib/sanity/image.ts';

	type Props = {
		logo: { asset?: { _ref: string } | null; alt?: string | null };
		/** Set where text next to the logo already names the company, so it isn't read twice. */
		decorative?: boolean;
		eager?: boolean;
	};

	let { logo, decorative = false, eager = false }: Props = $props();

	let { width, height } = $derived(imageDimensions(logo));
</script>

{#if logo.asset}
	<img
		class="logo"
		src={logoUrl(logo)}
		{width}
		{height}
		alt={decorative ? '' : (logo.alt ?? '')}
		loading={eager ? 'eager' : 'lazy'}
	/>
{/if}

<style>
	.logo {
		flex-shrink: 0;
		width: auto;
		height: var(--company-logo-height);
	}
</style>
