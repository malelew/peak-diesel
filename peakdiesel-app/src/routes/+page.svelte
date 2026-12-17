<script lang="ts">
	import { dev } from '$app/environment';
	import { slide } from 'svelte/transition';
	import Answer from '$lib/components/Answer.svelte';
	import PriceChart from '$lib/components/PriceChart.svelte';
	let { data } = $props();

	const WEEKS_IN_YEAR = 52;

	let previewPeak = $state(false);
	let showChart = $state(false);

	function previewPeakClick() {
		previewPeak = !previewPeak;
	}

	let dieselPrices = $derived(data.prices);
	let peakDieselPrice = $derived(dieselPrices.find((p) => p.price_rank == 1) ?? dieselPrices[0]);
	let latestPrice = $derived(!previewPeak ? dieselPrices[0] : peakDieselPrice);
	let isPeak = $derived(latestPrice.price_rank == 1);

	let pastYearPrices = $derived(dieselPrices.slice(0, WEEKS_IN_YEAR).toReversed());
</script>

<main
	class="flex min-h-screen flex-col justify-center gap-10 px-8 py-8 text-center text-white"
	class:bg-orange-800={isPeak}
	class:bg-blue-700={!isPeak}
>
	<Answer {isPeak} {latestPrice}></Answer>
	<div class="mx-auto w-full max-w-prose">
		{#if !showChart}
			<button
				onclick={() => (showChart = true)}
				type="button"
				class="cursor-pointer rounded border border-white/40 px-4 py-2 text-sm font-medium transition hover:bg-white/10"
			>
				See year trend >
			</button>
		{:else}
			<div transition:slide>
				<PriceChart dieselPriceData={pastYearPrices} peakPrice={peakDieselPrice}></PriceChart>
			</div>
		{/if}
	</div>
	{#if dev}
		<button
			onclick={previewPeakClick}
			class="fixed right-4 bottom-4 rounded bg-black px-4 py-2 text-sm text-white"
			type="button"
			name="Preview peak"
		>
			{!previewPeak ? 'See peak price' : 'See latest price'}</button
		>
	{/if}
</main>
