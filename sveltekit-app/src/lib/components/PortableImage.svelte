<script lang="ts">
	import type { CustomBlockComponentProps } from '@portabletext/svelte';

	import SanityImage from './SanityImage.svelte';

	type Image = { asset?: { _ref: string }; alt?: string; caption?: string };

	let { portableText }: { portableText: CustomBlockComponentProps<Image> } = $props();
</script>

<figure>
	<SanityImage image={portableText.value} sizes="(max-width: 750px) 90vw, 44rem" />
	{#if portableText.value.caption}
		<figcaption class="muted small">{portableText.value.caption}</figcaption>
	{/if}
</figure>

<style>
	figure {
		margin-block: var(--space-8);
	}

	figcaption {
		margin-top: var(--space-3);
	}
</style>
