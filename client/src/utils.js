export function formatPrice(value) {
  return `${value} ₽`;
}

// seconds -> "M:SS"
export function formatCountdown(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

// Build a short human-readable line of modifiers for a cart/order line.
export function describeItem(item) {
  if (item.type === 'food') return null;
  const parts = [];
  if (item.volume) parts.push(item.volume);
  if (item.milk && item.milk.id !== 'classic') parts.push(item.milk.name);
  if (item.syrup && item.syrup.id !== 'none') parts.push(item.syrup.name);
  if (item.sugar && item.sugar.id === 'without') parts.push('Без сахара');
  return parts.length ? parts.join(' · ') : 'Стандарт';
}
