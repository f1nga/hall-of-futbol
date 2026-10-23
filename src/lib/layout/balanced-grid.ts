/**
 * Column span for the card at `index` in a grid of `total` cards laid out
 * `perRow` per row on a grid of `units` columns. Full rows get
 * `units / perRow` each; the cards of an incomplete last row share the whole
 * width, so the grid never ends with an orphaned gap.
 *
 * `balancedSpan(4, 5, 3, 6)` → 3 (two cards fill the last row of a 6-unit grid).
 */
export function balancedSpan(index: number, total: number, perRow: number, units: number): number {
  const remainder = total % perRow;
  const inLastRow = remainder > 0 && index >= total - remainder;
  return inLastRow ? units / remainder : units / perRow;
}
