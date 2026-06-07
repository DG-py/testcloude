import { useState } from 'react';
import { useOrder } from '../../context/OrderContext.jsx';
import ShopList from './ShopList.jsx';
import MenuScreen from './MenuScreen.jsx';
import OrderTracking from './OrderTracking.jsx';

// Mobile-first Telegram Mini App. Steps: shops -> menu -> tracking.
export default function ClientApp() {
  const { activeOrder } = useOrder();
  const [step, setStep] = useState('shops');

  return (
    <div className="min-h-screen bg-black/90">
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-tg-bg text-tg-text shadow-2xl">
        {activeOrder ? (
          <OrderTracking onNewOrder={() => setStep('shops')} />
        ) : step === 'shops' ? (
          <ShopList onPick={() => setStep('menu')} />
        ) : (
          <MenuScreen onBack={() => setStep('shops')} />
        )}
      </div>
    </div>
  );
}
