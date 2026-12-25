const ordinalRules = new Intl.PluralRules('en', { type: 'ordinal' });
const numberFormat = new Intl.NumberFormat('en-US');
const suffixes = { one: 'st', two: 'nd', few: 'rd', other: 'th' } as const;

const dateFormat = new Intl.DateTimeFormat('en-US');
const currencyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatRank(num: number): string {
	return `${numberFormat.format(num)}${suffixes[ordinalRules.select(num) as keyof typeof suffixes]}`;
}

export function formatDate(date: string | Date): string {
	return dateFormat.format(new Date(date));
}

export function formatPrice(price: number): string {
	return currencyFormat.format(price);
}
