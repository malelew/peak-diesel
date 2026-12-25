<script lang="ts">
	import type { DieselPrice } from '$lib/types';
	import { line } from 'd3-shape';
	import { scaleTime, scaleLinear } from 'd3-scale';
	import { formatDate, formatPrice } from '$lib/format';

	let { dieselPriceData, peakPrice }: { dieselPriceData: DieselPrice[]; peakPrice: DieselPrice } =
		$props();

	const UID = $props.id();
	const CHART_FONT_SIZE = 14;
	const INITIAL_WIDTH = 600;
	const HEIGHT = 260;
	const MARGIN = { top: 16, right: 16, bottom: 28, left: 44 };
	const Y_TICK_COUNT = 5;

	let chartWidth = $state(INITIAL_WIDTH);

	let earliestDate = $derived(new Date(dieselPriceData[0].Date));
	let latestPriceData = $derived(dieselPriceData.at(-1)!);
	let latestDate = $derived(new Date(latestPriceData.Date));
	let latestPrice = $derived(latestPriceData.inflation_adjusted_price);
	let latestPriceFormatted = $derived(formatPrice(latestPrice));
	let xScale = $derived(
		scaleTime()
			.domain([earliestDate, latestDate])
			.range([MARGIN.left, chartWidth - MARGIN.right])
	);
	let yScale = $derived(
		scaleLinear()
			.domain([0, peakPrice.inflation_adjusted_price])
			.range([HEIGHT - MARGIN.bottom, MARGIN.top])
			.nice()
	);
	let priceLine = line<DieselPrice>()
		.x((d) => xScale(new Date(d.Date)))
		.y((d) => yScale(d.inflation_adjusted_price));

	let peakYear = $derived(new Date(peakPrice.Date).getFullYear());
	let peakY = $derived(yScale(peakPrice.inflation_adjusted_price));
	let peakPriceFormatted = $derived(formatPrice(peakPrice.inflation_adjusted_price));
	let peakLabelY = $derived(peakY - CHART_FONT_SIZE);
	let yTicks = $derived(yScale.ticks(Y_TICK_COUNT));
</script>

<div bind:clientWidth={chartWidth}>
	<svg
		role="img"
		aria-labelledby="{UID}-title {UID}-desc"
		viewBox="0 0 {chartWidth} {HEIGHT}"
		class="h-auto w-full"
	>
		<title id="{UID}-title">National weekly diesel price charted for the previous 12 months</title>
		<desc id="{UID}-desc"
			>Inflation-adjusted national diesel prices per gallon, {formatDate(earliestDate)} to {formatDate(
				latestDate
			)}. Dashed line marks the all-time high from {peakYear} at {peakPriceFormatted}. Latest week
			at {latestPriceFormatted}</desc
		>
		<g font-size={CHART_FONT_SIZE} fill="currentColor">
			{#each yTicks as tick (tick)}
				{#if tick !== yTicks.at(-1)}
					<line
						stroke="currentColor"
						stroke-opacity={tick === 0 ? 0.6 : 0.2}
						x1={MARGIN.left}
						x2={chartWidth - MARGIN.right}
						y1={yScale(tick)}
						y2={yScale(tick)}
					></line>
				{/if}

				<line
					stroke="currentColor"
					x1={MARGIN.left}
					x2={MARGIN.left - 4}
					y1={yScale(tick)}
					y2={yScale(tick)}
				></line>

				<text
					fill="currentColor"
					text-anchor="end"
					dominant-baseline="middle"
					x={MARGIN.left - 8}
					y={yScale(tick)}
				>
					{tick == yTicks.at(-1) ? `$${tick}` : tick}
				</text>
			{/each}

			<text text-anchor="start" x={MARGIN.left} y={HEIGHT - MARGIN.bottom + 18}
				>{formatDate(earliestDate)}</text
			>
			<text text-anchor="end" x={chartWidth - MARGIN.right} y={HEIGHT - MARGIN.bottom + 18}
				>{formatDate(latestDate)}</text
			>
		</g>

		<path fill="none" stroke="currentColor" stroke-width="2.5" d={priceLine(dieselPriceData)}
		></path>
		<line
			x1={MARGIN.left}
			y1={peakY}
			x2={chartWidth - MARGIN.right}
			y2={peakY}
			stroke-dasharray="4 4"
			stroke="currentColor"
		>
		</line>
		<text
			font-size={CHART_FONT_SIZE}
			fill="currentColor"
			text-anchor="end"
			x={chartWidth - MARGIN.right}
			y={peakLabelY}>{peakYear} peak · {peakPriceFormatted}, inflation-adjusted</text
		>
	</svg>
</div>
