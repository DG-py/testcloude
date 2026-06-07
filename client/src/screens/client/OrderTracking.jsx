import { useEffect, useState } from 'react';
import { Clock, CheckCircle2, BellRing, Coffee } from 'lucide-react';
import { api } from '../../api/client.js';
import { useOrder } from '../../context/OrderContext.jsx';
import { formatCountdown, describeItem, formatPrice } from '../../utils.js';

const STATUS_META = {
  new: { label: 'Заказ принят', step: 1 },
  preparing: { label: 'Готовится', step: 2 },
  ready: { label: 'Готов! Можно забирать', step: 3 },
  done: { label: 'Выдан', step: 4 },
};

export default function OrderTracking({ onNewOrder }) {
  const { activeOrder, setActiveOrder } = useOrder();
  const [order, setOrder] = useState(activeOrder);

  // Poll the order status every 3s (simulated live updates).
  useEffect(() => {
    let alive = true;
    function load() {
      api
        .getOrder(activeOrder.id)
        .then((o) => alive && setOrder(o))
        .catch(() => {});
    }
    load();
    const t = setInterval(load, 3000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [activeOrder.id]);

  // Local 1s ticker so the countdown feels smooth between polls.
  const [, force] = useState(0);
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const meta = STATUS_META[order.status] || STATUS_META.new;
  const ready = order.status === 'ready' || order.status === 'done';
  const seconds = order.remainingSeconds ?? 0;

  function finish() {
    setActiveOrder(null);
    onNewOrder();
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-tg-accent px-5 pb-6 pt-7 text-white">
        <p className="text-sm text-white/80">{order.shopName}</p>
        <h1 className="text-3xl font-bold">Заказ #{order.id}</h1>
      </header>

      <div className="flex flex-1 flex-col px-5 pt-6">
        {ready ? (
          <div className="flex flex-col items-center rounded-2xl bg-green-500/15 py-8">
            <BellRing size={64} className="animate-pop text-green-400" />
            <p className="mt-4 text-xl font-bold text-green-400">Заказ готов!</p>
            <p className="mt-1 text-center text-sm text-tg-hint">
              Подойдите к стойке и назовите номер{' '}
              <span className="font-bold text-white">#{order.id}</span>
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl bg-tg-card py-8">
            <Clock size={48} className="text-tg-accent" />
            <p className="mt-3 text-sm text-tg-hint">Будет готов через</p>
            <p className="mt-1 text-5xl font-bold tabular-nums">
              {formatCountdown(seconds)}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-tg-accent/20 px-3 py-1 text-sm text-tg-accent">
              <Coffee size={14} /> {meta.label}
            </p>
          </div>
        )}

        <Steps step={meta.step} />

        <div className="mt-5 rounded-xl bg-tg-card p-4">
          <p className="mb-2 text-sm font-semibold text-tg-hint">Состав заказа</p>
          <div className="space-y-2">
            {order.items.map((line, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>
                  {line.name}
                  {describeItem(line) && (
                    <span className="block text-xs text-tg-hint">
                      {describeItem(line)}
                    </span>
                  )}
                </span>
                <span>{formatPrice(line.price)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between border-t border-white/10 pt-3 font-bold">
            <span>Итого</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <button
          onClick={finish}
          className="mb-24 mt-6 w-full rounded-xl bg-tg-card py-4 font-semibold text-tg-accent"
        >
          Сделать новый заказ
        </button>
      </div>
    </div>
  );
}

function Steps({ step }) {
  const labels = ['Принят', 'Готовится', 'Готов'];
  return (
    <div className="mt-5 flex items-center">
      {labels.map((label, i) => {
        const n = i + 1;
        const done = step >= n;
        return (
          <div key={label} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              <div className={`h-1 flex-1 ${i === 0 ? 'opacity-0' : done ? 'bg-tg-accent' : 'bg-tg-card'}`} />
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-tg-accent text-white' : 'bg-tg-card text-tg-hint'
                }`}
              >
                {done ? <CheckCircle2 size={16} /> : n}
              </div>
              <div className={`h-1 flex-1 ${i === labels.length - 1 ? 'opacity-0' : step > n ? 'bg-tg-accent' : 'bg-tg-card'}`} />
            </div>
            <span className="mt-1 text-xs text-tg-hint">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
