<script lang="ts">
	import type { CustomBlockComponentProps } from '@portabletext/svelte';

	import type { Diagram } from '#lib/types.ts';

	import PipelineDiagram from './PipelineDiagram.svelte';

	let { portableText }: { portableText: CustomBlockComponentProps<Diagram> } = $props();
</script>

<!-- A diagram inside a project's write-up, on the project's own colour. -->
<figure class="dotted">
	<PipelineDiagram diagram={portableText.value} />
</figure>

<style>
	figure {
		margin-block: var(--space-8);
		border: var(--rule-medium) solid var(--ink);
		border-radius: var(--radius-inner);
		background-color: var(--theme-light, var(--orange-light));
	}
</style>
