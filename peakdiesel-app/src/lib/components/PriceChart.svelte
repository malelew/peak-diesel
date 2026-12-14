<script lang="ts">
	import type { DieselPrice } from '$lib/types';
	import { line } from 'd3-shape';
	import { scaleTime, scaleLinear } from 'd3-scale';
	import { formatPrice } from '$lib/format';

	let { dieselPriceData, peakPrice }: { dieselPriceData: DieselPrice[]; peakPrice: DieselPrice } =
		$props();

	const CHART_FONT_SIZE = 14;
	const LABEL_OFFSET = 6;
	const WIDTH = 600;
	const HEIGHT = 260;
	const MARGIN = { top: 16, right: 16, bottom: 28, left: 44 };

	let earliestDate = $derived(new Date(dieselPriceData[0].Date));
	let latestDate = $derived(new Date(dieselPriceData[dieselPriceData.length - 1].Date));
	let xScale = $derived(
		scaleTime()
			.domain([earliestDate, latestDate])
			.range([MARGIN.left, WIDTH - MARGIN.right])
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
</script>

<svg viewBox="0 0 {WIDTH} {HEIGHT}" class="h-auto w-full">
	<path fill="none" stroke="currentColor" stroke-width="2.5" d={priceLine(dieselPriceData)}></path>
	<line
		x1={MARGIN.left}
		y1={peakY}
		x2={WIDTH - MARGIN.right}
		y2={peakY}
		stroke-dasharray="4 4"
		stroke="currentColor"
	>
	</line>
	<text
		font-size={CHART_FONT_SIZE}
		fill="currentColor"
		text-anchor="end"
		x={WIDTH - MARGIN.right}
		y={peakY - LABEL_OFFSET}>{peakYear} peak · {peakPriceFormatted}, inflation-adjusted</text
	>
</svg>
