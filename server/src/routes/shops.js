const express = require('express');
const db = require('../db');

const router = express.Router();

// List of coffee shops (for the client home screen).
router.get('/', (req, res) => {
  const shops = db.getShops().map((s) => ({
    id: s.id,
    name: s.name,
    address: s.address,
    load: s.load,
  }));
  res.json(shops);
});

// Menu for a shop. `?full=1` returns everything (admin); otherwise only
// available items and available modifier options are returned (client view).
router.get('/:shopId/menu', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  const full = req.query.full === '1';

  const menu = full ? shop.menu : shop.menu.filter((i) => i.available);

  const filterAvailable = (opts) =>
    full ? opts : opts.filter((o) => o.available !== false);

  res.json({
    shop: { id: shop.id, name: shop.name, address: shop.address, load: shop.load },
    categories: db.CATEGORIES,
    menu,
    modifiers: {
      volume: shop.modifiers.volume,
      milk: filterAvailable(shop.modifiers.milk),
      syrup: filterAvailable(shop.modifiers.syrup),
      sugar: shop.modifiers.sugar,
    },
  });
});

module.exports = router;
