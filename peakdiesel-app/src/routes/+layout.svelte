<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import sourceSansWoff2 from '@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2?url';
	import '../styles/app.css';
	import '@fontsource-variable/source-sans-3';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" as="font" type="font/woff2" href={sourceSansWoff2} crossorigin="anonymous" />
</svelte:head>

{@render children()}
