const NBSP = "\u00a0";

/** South African style: R 38 500 000 */
export const rand = (n: number) => `R${NBSP}${Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, NBSP)}`;

/** Keeps amounts such as "R 15 000" on one line inside running text. */
export const keepAmounts = (text: string) => text.replace(/R (?=\d)/g, `R${NBSP}`).replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`);

export const beds = (n: number) => `${n} bed`;
export const baths = (n: number) => `${n} bath`;
