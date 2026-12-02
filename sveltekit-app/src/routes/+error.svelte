<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page-heading">
	<p class="label">{page.status}</p>
	<h1>{page.error?.message}</h1>
	<a class="pill" href={resolve('/')}>Return home</a>
</div>
