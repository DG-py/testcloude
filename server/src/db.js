// In-memory database for CoffeeExpress MVP.
// Everything lives in process memory so the project runs with zero setup.

const CATEGORIES = ['Классика', 'Авторские', 'Выпечка'];

// Shared catalog. Each shop gets its own deep copy so stop-lists are isolated.
const CATALOG = [
  // --- Классика ---
  { id: 'espresso', name: 'Эспрессо', category: 'Классика', type: 'drink', price: 150 },
  { id: 'americano', name: 'Американо', category: 'Классика', type: 'drink', price: 170 },
  { id: 'cappuccino', name: 'Капучино', category: 'Классика', type: 'drink', price: 230 },
  { id: 'latte', name: 'Латте', category: 'Классика', type: 'drink', price: 250 },
  { id: 'flatwhite', name: 'Флэт Уайт', category: 'Классика', type: 'drink', price: 270 },
  // --- Авторские ---
  { id: 'raf', name: 'Раф «Горный мёд»', category: 'Авторские', type: 'drink', price: 320 },
  { id: 'lavender', name: 'Лавандовый латте', category: 'Авторские', type: 'drink', price: 330 },
  { id: 'cocoa-orange', name: 'Какао с апельсином', category: 'Авторские', type: 'drink', price: 300 },
  // --- Выпечка ---
  { id: 'croissant', name: 'Круассан', category: 'Выпечка', type: 'food', price: 180 },
  { id: 'cheesecake', name: 'Чизкейк', category: 'Выпечка', type: 'food', price: 290 },
  { id: 'cinnamon-bun', name: 'Синнабон', category: 'Выпечка', type: 'food', price: 220 },
];

// Volume options apply to drinks. 0.4л adds a fixed price delta.
const VOLUME_OPTIONS = [
  { id: '0.3', name: '0.3 л', priceDelta: 0 },
  { id: '0.4', name: '0.4 л', priceDelta: 60 },
];

const MILK_OPTIONS = [
  { id: 'classic', name: 'Классическое', price: 0 },
  { id: 'coconut', name: 'Кокосовое', price: 50, alt: true },
  { id: 'oat', name: 'Овсяное', price: 50, alt: true },
];

const SYRUP_OPTIONS = [
  { id: 'none', name: 'Без сиропа', price: 0 },
  { id: 'caramel', name: 'Карамель', price: 0 },
  { id: 'vanilla', name: 'Ваниль', price: 0 },
];

const SUGAR_OPTIONS = [
  { id: 'with', name: 'С сахаром', price: 0 },
  { id: 'without', name: 'Без сахара', price: 0 },
];

function cloneCatalog() {
  return CATALOG.map((item) => ({ ...item, available: true }));
}

function cloneModifiers() {
  return {
    volume: VOLUME_OPTIONS.map((o) => ({ ...o })),
    milk: MILK_OPTIONS.map((o) => ({ ...o, available: true })),
    syrup: SYRUP_OPTIONS.map((o) => ({ ...o, available: true })),
    sugar: SUGAR_OPTIONS.map((o) => ({ ...o })),
  };
}

const shops = [
  {
    id: 'kofe-gory',
    name: 'Кофе и Горы',
    address: 'ул. Ленина, 12',
    load: 'Низкая',
    basePrepMinutes: 10,
    extraMinutes: 0, // bumped by the barista "PANIC" button
    menu: cloneCatalog(),
    modifiers: cloneModifiers(),
  },
  {
    id: 'papaha',
    name: 'Папаха Эспрессо',
    address: 'пр. Мира, 45',
    load: 'Высокая',
    basePrepMinutes: 10,
    extraMinutes: 0,
    menu: cloneCatalog(),
    modifiers: cloneModifiers(),
  },
  {
    id: 'central',
    name: 'Central Cafe',
    address: 'пл. Победы, 1',
    load: 'Низкая',
    basePrepMinutes: 10,
    extraMinutes: 0,
    menu: cloneCatalog(),
    modifiers: cloneModifiers(),
  },
];

const orders = [];
let nextOrderId = 204; // first order is #204

function getShops() {
  return shops;
}

function getShop(shopId) {
  return shops.find((s) => s.id === shopId);
}

function takeNextOrderId() {
  return nextOrderId++;
}

function addOrder(order) {
  orders.push(order);
  return order;
}

function getOrders() {
  return orders;
}

function getOrder(orderId) {
  return orders.find((o) => o.id === orderId);
}

module.exports = {
  CATEGORIES,
  getShops,
  getShop,
  takeNextOrderId,
  addOrder,
  getOrders,
  getOrder,
};
