import { useEffect, useState } from 'react';
import { ChevronLeft, ShoppingBag, Plus } from 'lucide-react';
import { api } from '../../api/client.js';
import { useOrder } from '../../context/OrderContext.jsx';
import { formatPrice } from '../../utils.js';
import ProductModal from './ProductModal.jsx';
import CartSheet from './CartSheet.jsx';

export default function MenuScreen({ onBack }) {
  const { shop, cart, addToCart, cartTotal } = useOrder();
  const [data, setData] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selected, setSelected] = useState(null); // drink being customized
  const [cartOpen, setCartOpen] = useState(false);
  const [error, setError] = useState(null);

  // Reload menu periodically so admin stop-list changes reflect live.
  useEffect(() => {
    let alive = true;
    function load() {
      api
        .getMenu(shop.id)
        .then((d) => {
          if (!alive) return;
          setData(d);
          setActiveCategory((prev) => prev || d.categories[0]);
        })
        .catch((e) => alive && setError(e.message));
    }
    load();
    const t = setInterval(load, 3000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [shop.id]);

  if (error) return <p className="p-5 text-red-400">{error}</p>;
  if (!data) return <p className="p-5 text-tg-hint">Загрузка меню…</p>;

  const items = data.menu.filter((i) => i.category === activeCategory);

  function pickItem(item) {
    if (item.type === 'food') {
      addToCart({ itemId: item.id, name: item.name, type: 'food', price: item.price, qty: 1 });
    } else {
      setSelected(item);
    }
  }

  return (
    <div className="flex flex-1 flex-col pb-28">
      <header className="sticky top-0 z-10 flex items-center gap-3 bg-tg-bg/95 px-3 py-3 backdrop-blur">
        <button onClick={onBack} className="rounded-full bg-tg-card p-2">
          <ChevronLeft />
        </button>
        <div>
          <p className="font-bold leading-tight">{shop.name}</p>
          <p className="text-xs text-tg-hint">{shop.address}</p>
        </div>
      </header>

      <div className="sticky top-[60px] z-10 flex gap-2 overflow-x-auto bg-tg-bg/95 px-4 py-2 backdrop-blur">
        {data.categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activeCategory === cat
                ? 'bg-tg-accent text-white'
                : 'bg-tg-card text-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-2 px-4 pt-2">
        {items.length === 0 && (
          <p className="py-8 text-center text-tg-hint">
            Нет доступных позиций в этой категории
          </p>
        )}
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => pickItem(item)}
            className="flex w-full items-center gap-3 rounded-xl bg-tg-card p-3 text-left transition active:scale-[0.98]"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-tg-input text-2xl">
              {item.type === 'food' ? '🥐' : '☕'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-tg-accent">{formatPrice(item.price)}</p>
            </div>
            <span className="rounded-full bg-tg-accent/20 p-2 text-tg-accent">
              <Plus size={18} />
            </span>
          </button>
        ))}
      </div>

      {cart.length > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-20 left-1/2 z-30 flex w-[88%] max-w-sm -translate-x-1/2 items-center justify-between rounded-xl bg-tg-accent px-5 py-3.5 font-semibold text-white shadow-lg transition active:scale-[0.98]"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag size={18} /> Корзина · {cart.length}
          </span>
          <span>{formatPrice(cartTotal)}</span>
        </button>
      )}

      {selected && (
        <ProductModal
          item={selected}
          modifiers={data.modifiers}
          onClose={() => setSelected(null)}
          onAdd={(line) => {
            addToCart(line);
            setSelected(null);
          }}
        />
      )}

      {cartOpen && <CartSheet onClose={() => setCartOpen(false)} />}
    </div>
  );
}
