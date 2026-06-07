import { useState } from 'react';
import { X, Trash2, Loader2, CheckCircle2 } from 'lucide-react';
import { api } from '../../api/client.js';
import { useOrder } from '../../context/OrderContext.jsx';
import { formatPrice, describeItem } from '../../utils.js';

export default function CartSheet({ onClose }) {
  const { shop, cart, removeFromCart, cartTotal, clearCart, setActiveOrder } =
    useOrder();
  const [phase, setPhase] = useState('cart'); // cart | paying | success

  async function pay() {
    setPhase('paying');
    try {
      const order = await api.createOrder(shop.id, cart);
      // brief SBP animation before confirming
      setTimeout(() => {
        setPhase('success');
        setTimeout(() => {
          clearCart();
          setActiveOrder(order);
        }, 1300);
      }, 1400);
    } catch (e) {
      alert(e.message);
      setPhase('cart');
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60">
      <div className="w-full max-w-md rounded-t-3xl bg-tg-bg p-5 pb-6">
        {phase === 'cart' && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">Корзина</h3>
              <button
                onClick={onClose}
                className="rounded-full bg-tg-card p-2 text-tg-hint"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[45vh] space-y-2 overflow-y-auto">
              {cart.map((line) => (
                <div
                  key={line.lineId}
                  className="flex items-center gap-3 rounded-xl bg-tg-card p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{line.name}</p>
                    {describeItem(line) && (
                      <p className="truncate text-xs text-tg-hint">
                        {describeItem(line)}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(line.price)}
                  </span>
                  <button
                    onClick={() => removeFromCart(line.lineId)}
                    className="text-tg-hint"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-tg-hint">Итого</span>
              <span className="text-xl font-bold">{formatPrice(cartTotal)}</span>
            </div>

            <button
              onClick={pay}
              className="mt-4 w-full rounded-xl bg-tg-accent py-4 text-lg font-semibold text-white transition active:scale-[0.98]"
            >
              Оформить предзаказ
            </button>
            <p className="mt-2 text-center text-xs text-tg-hint">
              Оплата через СБП
            </p>
          </>
        )}

        {phase === 'paying' && (
          <div className="flex flex-col items-center justify-center py-14">
            <Loader2 size={56} className="animate-spin text-tg-accent" />
            <p className="mt-5 text-lg font-semibold">Оплата через СБП…</p>
            <p className="mt-1 text-sm text-tg-hint">
              Подтвердите платёж в приложении банка
            </p>
          </div>
        )}

        {phase === 'success' && (
          <div className="flex flex-col items-center justify-center py-14">
            <CheckCircle2 size={72} className="animate-pop text-green-400" />
            <p className="mt-5 text-xl font-bold">Оплата прошла успешно</p>
            <p className="mt-1 text-sm text-tg-hint">Передаём заказ бариста…</p>
          </div>
        )}
      </div>
    </div>
  );
}
