const express = require('express');
const db = require('../db');

const router = express.Router();

// Toggle a menu item in/out of the stop-list.
router.patch('/shops/:shopId/menu/:itemId', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  const item = shop.menu.find((i) => i.id === req.params.itemId);
  if (!item) return res.status(404).json({ error: 'Позиция не найдена' });

  item.available =
    typeof req.body.available === 'boolean' ? req.body.available : !item.available;
  res.json(item);
});

// Toggle a modifier option (e.g. "Овсяное молоко") in/out of the stop-list.
router.patch('/shops/:shopId/modifiers/:type/:optionId', (req, res) => {
  const shop = db.getShop(req.params.shopId);
  if (!shop) return res.status(404).json({ error: 'Кофейня не найдена' });

  const group = shop.modifiers[req.params.type];
  if (!group) return res.status(404).json({ error: 'Группа модификаторов не найдена' });

  const option = group.find((o) => o.id === req.params.optionId);
  if (!option) return res.status(404).json({ error: 'Опция не найдена' });

  option.available =
    typeof req.body.available === 'boolean'
      ? req.body.available
      : option.available === false;
  res.json(option);
});

module.exports = router;
