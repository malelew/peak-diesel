import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import type { DieselPrice } from '$lib/types';
import Answer from './Answer.svelte';

const mockPeakPrice: DieselPrice = {
	Date: '2025-10-31',
	Price: 500,
	inflation_adjusted_price: 501,
	price_rank: 1
};

const mockPrice: DieselPrice = {
	Date: '2026-10-31',
	Price: 1,
	inflation_adjusted_price: 1,
	price_rank: 1000
};

describe('Answer.svelte', () => {
	it('Renders yes for peak price', async () => {
		render(Answer, { isPeak: true, latestPrice: mockPeakPrice });

		await expect.element(page.getByRole('heading', { level: 1 })).toHaveTextContent('Yes');
		await expect.element(page.getByText(/1st/)).not.toBeInTheDocument();
		await expect.element(page.getByText(/the\s+highest\s+price/)).toBeInTheDocument();
	});

	it('Renders no for nonpeak price', async () => {
		render(Answer, { isPeak: false, latestPrice: mockPrice });

		await expect.element(page.getByRole('heading', { level: 1 })).toHaveTextContent('No');
		await expect.element(page.getByText(/1,000th/)).toBeInTheDocument();
	});
});
