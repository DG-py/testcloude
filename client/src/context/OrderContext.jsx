import { createContext, useContext, useMemo, useState } from 'react';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [shop, setShop] = useState(null); // selected shop {id,name,...}
  const [cart, setCart] = useState([]); // array of configured line items
  const [activeOrder, setActiveOrder] = useState(null); // placed order

  function selectShop(newShop) {
    // Switching shops clears the cart to avoid cross-shop mixups.
    setShop((prev) => {
      if (prev && prev.id !== newShop.id) setCart([]);
      return newShop;
    });
  }

  function addToCart(line) {
    setCart((prev) => [...prev, { ...line, lineId: crypto.randomUUID() }]);
  }

  function removeFromCart(lineId) {
    setCart((prev) => prev.filter((l) => l.lineId !== lineId));
  }

  function clearCart() {
    setCart([]);
  }

  const cartTotal = useMemo(
    () => cart.reduce((sum, l) => sum + l.price * (l.qty || 1), 0),
    [cart]
  );

  const value = {
    shop,
    selectShop,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    cartTotal,
    activeOrder,
    setActiveOrder,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used within OrderProvider');
  return ctx;
}
