import { useEffect, useState } from 'react';
import { MapPin, ChevronRight, Activity } from 'lucide-react';
import { api } from '../../api/client.js';
import { useOrder } from '../../context/OrderContext.jsx';

export default function ShopList({ onPick }) {
  const { selectShop } = useOrder();
  const [shops, setShops] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getShops().then(setShops).catch((e) => setError(e.message));
  }, []);

  function pick(shop) {
    selectShop(shop);
    onPick();
  }

  return (
    <div className="flex flex-1 flex-col pb-24">
      <header className="bg-tg-accent px-5 pb-6 pt-7 text-white">
        <h1 className="text-2xl font-bold">CoffeeExpress</h1>
        <p className="mt-1 text-sm text-white/80">Предзаказ кофе без очередей ☕</p>
      </header>

      <div className="px-4 pt-5">
        <h2 className="mb-3 px-1 text-sm font-semibold uppercase tracking-wide text-tg-hint">
          Выберите кофейню
        </h2>

        {error && <p className="px-1 text-sm text-red-400">{error}</p>}

        <div className="space-y-3">
          {shops.map((shop) => {
            const busy = shop.load === 'Высокая';
            return (
              <button
                key={shop.id}
                onClick={() => pick(shop)}
                className="flex w-full items-center gap-3 rounded-xl bg-tg-card p-4 text-left transition active:scale-[0.98]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tg-accent/20 text-2xl">
                  🏔️
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{shop.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-tg-hint">
                    <MapPin size={13} /> {shop.address}
                  </p>
                  <span
                    className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      busy
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-green-500/20 text-green-400'
                    }`}
                  >
                    <Activity size={12} /> Загрузка: {shop.load}
                  </span>
                </div>
                <ChevronRight className="text-tg-hint" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
