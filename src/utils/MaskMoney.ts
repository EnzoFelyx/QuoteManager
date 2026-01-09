import i18n from '../../i18n';

function normalizeLocale(language: string) {
    if (language.includes('_')) {
        const [lang, region] = language.split('_');
        return `${lang.toLowerCase()}-${region.toUpperCase()}`;
    }
    return language;
}

export function formatCurrency(value: number | string): string {
    const numericValue = Number(value) || 0;
    const amount = numericValue / 100;

    const locale = normalizeLocale(i18n.language);

    return amount.toLocaleString(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        minimumIntegerDigits: 1,
    });
}

export function calcDiscount(totalPrice: number, priceOff: number): number {
    const validDiscount = Math.min(Math.max(priceOff, 0), 100);
    const discountAmount = totalPrice * (validDiscount / 100);
    return Math.round(discountAmount);
}

