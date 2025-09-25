function newMatrix({
  rows,
  columns,
}: {
  rows: number;
  columns: number;
}): any[][] {
  return Array.from({ length: rows }, () => Array(columns).fill(null));
}

export { newMatrix };
