import { Navigate, Route, Routes, NavLink } from 'react-router-dom';
import { Coffee, LayoutGrid, Settings } from 'lucide-react';
import { OrderProvider } from './context/OrderContext.jsx';
import ClientApp from './screens/client/ClientApp.jsx';
import BaristaApp from './screens/barista/BaristaApp.jsx';
import AdminApp from './screens/admin/AdminApp.jsx';

const tabs = [
  { to: '/client', label: 'Клиент', icon: Coffee },
  { to: '/barista', label: 'Бариста', icon: LayoutGrid },
  { to: '/admin', label: 'Админ', icon: Settings },
];

// Slim role switcher so all three interfaces are reachable in one app.
function RoleSwitcher() {
  return (
    <div className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-white/10 bg-black/70 p-1 backdrop-blur">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
              isActive ? 'bg-tg-accent text-white' : 'text-gray-300 hover:bg-white/10'
            }`
          }
        >
          <Icon size={16} />
          {label}
        </NavLink>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/client" replace />} />
        <Route path="/client/*" element={<ClientApp />} />
        <Route path="/barista" element={<BaristaApp />} />
        <Route path="/admin" element={<AdminApp />} />
        <Route path="*" element={<Navigate to="/client" replace />} />
      </Routes>
      <RoleSwitcher />
    </OrderProvider>
  );
}
