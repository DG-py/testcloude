const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Ошибка запроса (${res.status})`);
  }
  return res.json();
}

export const api = {
  getShops: () => request('/shops'),
  getMenu: (shopId, full = false) =>
    request(`/shops/${shopId}/menu${full ? '?full=1' : ''}`),

  createOrder: (shopId, items) =>
    request(`/shops/${shopId}/orders`, {
      method: 'POST',
      body: JSON.stringify({ items }),
    }),
  getOrder: (orderId) => request(`/orders/${orderId}`),
  getShopOrders: (shopId, activeOnly = false) =>
    request(`/shops/${shopId}/orders${activeOnly ? '?active=1' : ''}`),
  setOrderStatus: (orderId, status) =>
    request(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  panic: (shopId) => request(`/shops/${shopId}/panic`, { method: 'POST' }),

  toggleMenuItem: (shopId, itemId, available) =>
    request(`/admin/shops/${shopId}/menu/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ available }),
    }),
  toggleModifier: (shopId, type, optionId, available) =>
    request(`/admin/shops/${shopId}/modifiers/${type}/${optionId}`, {
      method: 'PATCH',
      body: JSON.stringify({ available }),
    }),
};
