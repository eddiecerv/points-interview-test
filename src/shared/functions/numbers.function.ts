export function formatNumber(amount: number): string {
  return `$${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function getTaxPayable(income: number, rate: number): number {
  return income * rate;
}

export function getRoundedTax(value: number) {
  const valueWithDecimals = (value + "e2") as unknown as number;
  return Number(Math.round(valueWithDecimals) + "e-2");
}
