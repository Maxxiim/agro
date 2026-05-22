export function formatCopyrightYears(startYear: number): string {
  const currentYear = new Date().getFullYear();
  if (currentYear <= startYear) {
    return String(currentYear);
  }
  return `${startYear}–${currentYear}`;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatHours(hours: number): string {
  if (hours === 0) return "—";
  return `${hours.toLocaleString("ru-RU")} м/ч`;
}

export function conditionLabel(
  condition: "new" | "used" | "refurbished",
): string {
  const map = {
    new: "Новая",
    used: "Б/у",
    refurbished: "Восстановленная",
  };
  return map[condition];
}
