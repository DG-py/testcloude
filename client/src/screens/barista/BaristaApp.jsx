import { useEffect, useState, useCallback } from 'react';
import { AlertTriangle, Coffee } from 'lucide-react';
import { api } from '../../api/client.js';
import OrderCard from './OrderCard.jsx';

const COLUMNS = [
  { status: 'new', title: 'НОВЫЕ', accent: 'border-blue-500', next: 'preparing', action: 'Принять в работу' },
  { status: 'preparing', title: 'ГОТОВЯТСЯ', accent: 'border-yellow-500', next: 'ready', action: 'Готово' },
  { status: 'ready', title: 'ГОТОВЫ / ОЖИДАЮТ', accent: 'border-green-500', next: 'done', action: 'Отдан клиенту' },
];

export default function BaristaApp() {
  const [shops, setShops] = useState([]);
  const [shopId, setShopId] = useState(null);
  const [orders, setOrders] = useState([]);
  const [panicMsg, setPanicMsg] = useState(null);

  useEffect(() => {
    api.getShops().then((list) => {
      setShops(list);
      setShopId(list[0]?.id);
    });
  }, []);

  const load = useCallback(() => {
    if (!shopId) return;
    api.getShopOrders(shopId, true).then(setOrders).catch(() => {});
  }, [shopId]);

  // Poll the board every 3s for new client orders.
  useEffect(() => {
    if (!shopId) return;
    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, [shopId, load]);

  // Local ticker for smooth countdowns.
  const [, force] = useState(0);
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  async function advance(order, next) {
    await api.setOrderStatus(order.id, next);
    load();
  }

  async function panic() {
    const { extraMinutes } = await api.panic(shopId);
    setPanicMsg(`Время новых заказов увеличено. Сейчас +${extraMinutes} мин.`);
    setTimeout(() => setPanicMsg(null), 4000);
  }

  return (
    <div className="min-h-screen bg-slate-900 pb-24 text-white">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 px-6 py-4">
        <div className="flex items-center gap-3">
          <Coffee className="text-tg-accent" />
          <h1 className="text-2xl font-bold">Бариста</h1>
          <select
            value={shopId || ''}
            onChange={(e) => setShopId(e.target.value)}
            className="rounded-lg bg-slate-800 px-3 py-2 text-base font-medium"
          >
            {shops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={panic}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-lg font-bold shadow-lg transition active:scale-95 hover:bg-red-500"
        >
          <AlertTriangle /> ПАНИКА (+10 мин)
        </button>
      </header>

      {panicMsg && (
        <div className="mx-6 mt-3 rounded-xl bg-red-500/20 px-4 py-3 text-center font-semibold text-red-300">
          {panicMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.status);
          return (
            <div key={col.status} className={`rounded-2xl border-t-4 bg-slate-800/50 p-3 ${col.accent}`}>
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-lg font-extrabold tracking-wide">{col.title}</h2>
                <span className="rounded-full bg-slate-700 px-3 py-0.5 text-sm font-bold">
                  {colOrders.length}
                </span>
              </div>

              <div className="space-y-3">
                {colOrders.length === 0 && (
                  <p className="py-10 text-center text-slate-500">Пусто</p>
                )}
                {colOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    actionLabel={col.action}
                    onAction={() => advance(order, col.next)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
