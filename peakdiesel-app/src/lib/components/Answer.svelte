<script lang="ts">
	import { formatDate, formatRank, formatPrice } from '$lib/format';
	import type { DieselPrice } from '$lib/types';

	let { isPeak, latestPrice }: { isPeak: boolean; latestPrice: DieselPrice } = $props();
	let latestDate = $derived(formatDate(latestPrice.Date));
	let latestPriceFormatted = $derived(formatPrice(latestPrice.inflation_adjusted_price));
</script>

<header class="space-y-1">
	<p class="text-xl text-balance">Have we reached peak diesel prices?</p>
	<h1 class="text-8xl font-black tracking-tight">
		{isPeak ? 'Yes' : 'No'}
	</h1>
</header>

<div class="mx-auto max-w-prose space-y-3 text-left">
	<p>
		The latest weekly update had diesel at {latestPriceFormatted} per gallon, adjusted for inflation this
		ranks as the {!isPeak ? formatRank(latestPrice.price_rank) : ''} highest price on record in the United
		States.
	</p>
	<p class="opacity-80">National diesel weekly price update reported on {latestDate}.</p>
</div>
