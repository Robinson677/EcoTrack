export function formatCo2(value: number): string {
  return `${value.toFixed(2)} kg CO₂`;
}

export function formatDistance(km: number): string {
  return `${km} km`;
}

export function formatQuantity(quantity: number, unit: string): string {
  return `${quantity} ${unit}`;
}
