/**
 * SARS transfer duty, 2027 tax year. SARS lists no change from the table that took effect on 1 April 2025.
 * Checked on 25 December 2026: https://www.sars.gov.za/tax-rates/transfer-duty/
 */
export const dutyBands = [
  { from: 0, base: 0, rate: 0 },
  { from: 1_210_000, base: 0, rate: 0.03 },
  { from: 1_663_800, base: 13_614, rate: 0.06 },
  { from: 2_329_300, base: 53_544, rate: 0.08 },
  { from: 2_994_800, base: 106_784, rate: 0.11 },
  { from: 13_310_000, base: 1_241_456, rate: 0.13 },
];

export const dutyBandFor = (price: number) => dutyBands.reduce((found, band) => (price > band.from ? band : found), dutyBands[0]);

export const transferDuty = (price: number) => {
  const band = dutyBandFor(price);
  return Math.round(band.base + (price - band.from) * band.rate);
};
