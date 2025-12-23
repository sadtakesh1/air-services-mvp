const formatter = new Intl.NumberFormat("ru-Ru", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMoney(value: number) {
  return formatter.format(value);
}
