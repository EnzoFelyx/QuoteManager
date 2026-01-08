export function maskMoney(value: string) {
    const onlyNumbers = value.replace(/\D/g, '');
    if (!onlyNumbers) return '';
    const number = Number(onlyNumbers) / 100;
    return number.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

export function formatToBRL(value: number | string): string {
    const numericValue = Number(value) || 0
    const amount = numericValue / 100
    return amount.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        minimumIntegerDigits: 1,
    })
}

export function calcDiscount(totalPrice: number, priceOff: number): number {
    const validDiscount = Math.min(Math.max(priceOff, 0), 100);
    const discountAmount = totalPrice * (validDiscount / 100);
    return Math.round(discountAmount);
}

