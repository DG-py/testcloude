const express = require('express');
const db = require('../db');

const router = express.Router();

const STATUS_FLOW = ['new', 'preparing', 'ready', 'done'];

// Recompute remaining seconds on the fly so polling clients stay in sync.
function withTiming(order) {
  const remainingMs = order.readyAt - Date.now();
  return {
    ...order,
    remainingSeconds: Math.max(0, Math.round(remainingMs / 1000)),
  };
}

// Create a pre-order. Body: { items: [...] }
router.post('/shops/:shopId/orders', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Корзина пуста' });
  }

  const total = items.reduce((sum, it) => sum + (it.price || 0) * (it.qty || 1), 0);
  const prepMinutes = shop.basePrepMinutes + shop.extraMinutes;
  const now = Date.now();

  const order = {
    id: db.takeNextOrderId(),
    shopId: shop.id,
    shopName: shop.name,
    items,
    total,
    status: 'new',
    prepMinutes,
    createdAt: now,
    readyAt: now + prepMinutes * 60 * 1000,
  };

  db.addOrder(order);
  res.status(201).json(withTiming(order));
});

// All orders for a shop (barista board). `?active=1` hides archived ones.
router.get('/shops/:shopId/orders', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  let list = db.getOrders().filter((o) => o.shopId === shop.id);
  if (req.query.active === '1') list = list.filter((o) => o.status !== 'done');

  res.json(list.map(withTiming));
});

// Single order status (client polling).
router.get('/orders/:orderId', (req, res) => {
  const order = db.getOrder(Number(req.params.orderId));
  if (!order) return res.status(404).json({ error: 'Заказ не найден' });
  res.json(withTiming(order));
});

// Advance order status (barista actions).
router.patch('/orders/:orderId/status', (req, res) => {
  const order = db.getOrder(Number(req.params.orderId));
  if (!order) return res.status(404).json({ error: 'Заказ не найден' });

  const { status } = req.body;
  if (!STATUS_FLOW.includes(status)) {
    return res.status(400).json({ error: 'Неизвестный статус' });
  }

  order.status = status;
  res.json(withTiming(order));
});

// PANIC: add +10 minutes to every NEW order created from now on.
router.post('/shops/:shopId/panic', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  shop.extraMinutes += 10;
  res.json({ extraMinutes: shop.extraMinutes });
});

module.exports = router;
