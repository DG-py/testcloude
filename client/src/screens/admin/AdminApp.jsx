import { useEffect, useState, useCallback } from 'react';
import { Settings } from 'lucide-react';
import { api } from '../../api/client.js';
import Toggle from './Toggle.jsx';

const MODIFIER_GROUPS = [
  { type: 'milk', title: 'Молоко' },
  { type: 'syrup', title: 'Сиропы' },
];

export default function AdminApp() {
  const [shops, setShops] = useState([]);
  const [shopId, setShopId] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getShops().then((list) => {
      setShops(list);
      setShopId(list[0]?.id);
    });
  }, []);

  const load = useCallback(() => {
    if (!shopId) return;
    api.getMenu(shopId, true).then(setData).catch(() => {}); // full menu (incl. stop-list)
  }, [shopId]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleItem(item) {
    await api.toggleMenuItem(shopId, item.id, !item.available);
    load();
  }

  async function toggleMod(type, option) {
    await api.toggleModifier(shopId, type, option.id, option.available === false);
    load();
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-24 text-gray-900">
      <header className="bg-white px-5 py-4 shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Settings className="text-tg-accent" />
          <h1 className="text-xl font-bold">Админка · Стоп-лист</h1>
          <select
            value={shopId || ''}
            onChange={(e) => setShopId(e.target.value)}
            className="ml-auto rounded-lg border border-gray-200 bg-white px-3 py-2 font-medium"
          >
            {shops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {!data ? (
        <p className="p-6 text-gray-500">Загрузка…</p>
      ) : (
        <div className="mx-auto max-w-3xl space-y-6 p-5">
          {data.categories.map((cat) => {
            const items = data.menu.filter((i) => i.category === cat);
            return (
              <section key={cat} className="rounded-2xl bg-white p-4 shadow-sm">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-400">
                  {cat}
                </h2>
                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <Row
                      key={item.id}
                      label={item.name}
                      price={`${item.price} ₽`}
                      available={item.available}
                      onToggle={() => toggleItem(item)}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          <section className="rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-400">
              Модификаторы
            </h2>
            {MODIFIER_GROUPS.map((g) => (
              <div key={g.type} className="mb-3 last:mb-0">
                <p className="mb-1 text-xs font-semibold text-gray-500">{g.title}</p>
                <div className="divide-y divide-gray-100">
                  {data.modifiers[g.type].map((opt) => (
                    <Row
                      key={opt.id}
                      label={opt.name}
                      price={opt.price ? `+${opt.price} ₽` : ''}
                      available={opt.available !== false}
                      onToggle={() => toggleMod(g.type, opt)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

function Row({ label, price, available, onToggle }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className={`font-medium ${available ? '' : 'text-gray-400 line-through'}`}>
          {label}
        </p>
        {price && <p className="text-xs text-gray-400">{price}</p>}
      </div>
      <div className="flex items-center gap-3">
        <span
          className={`text-sm font-medium ${
            available ? 'text-green-600' : 'text-red-500'
          }`}
        >
          {available ? 'В наличии' : 'Стоп-лист'}
        </span>
        <Toggle checked={available} onChange={onToggle} />
      </div>
    </div>
  );
}
