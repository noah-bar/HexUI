/**
 * Fills rows of `columns` in order: when the next detail does not fit in what is left of the row, the first later one
 * that fits moves up; when none does, the row stays open and the next one starts. Returns the children's indexes in
 * their new order and the number of rows.
 */
export function packRows(spans: number[], columns: number): { order: number[]; rows: number } {
  const waiting = spans.map((_, index) => index);
  const order: number[] = [];
  let rows = 0;
  let left = 0;
  while (waiting.length) {
    const fits = left ? waiting.findIndex((index) => spans[index] <= left) : -1;
    if (fits === -1) {
      // A new row: the first waiting detail always starts it.
      rows++;
      left = columns;
      const [index] = waiting.splice(0, 1);
      order.push(index);
      left -= Math.min(spans[index], columns);
      continue;
    }
    const [index] = waiting.splice(fits, 1);
    order.push(index);
    left -= spans[index];
  }
  return { order, rows };
}
