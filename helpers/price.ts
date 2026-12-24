export function priceToNumber(text: string): number {
    return Number(text.replace('$', ''));
    console.log('priceToNumber', text);
};