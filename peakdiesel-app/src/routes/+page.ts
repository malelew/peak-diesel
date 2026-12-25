import type { DieselPrice } from '$lib/types.js';
import type { PageLoad } from './$types.js';
import { error } from '@sveltejs/kit';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const res = await fetch('/weekly_diesel_prices.json');
	const prices: DieselPrice[] = await res.json();

	if (prices.length === 0) throw error(500, 'No diesel price data available');

	return { prices };
};
