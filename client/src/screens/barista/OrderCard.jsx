import { Clock } from 'lucide-react';
import { formatCountdown } from '../../utils.js';

// Build the high-visibility modifier badges for a drink line.
function modifierBadges(line) {
  const badges = [];
  if (line.volume) badges.push({ text: line.volume, cls: 'bg-slate-600 text-white' });

  // Alt milk -> BRIGHT ORANGE (error protection).
  if (line.milk && line.milk.alt) {
    badges.push({ text: line.milk.name, cls: 'bg-orange-500 text-white font-extrabold' });
  } else if (line.milk && line.milk.id !== 'classic') {
    badges.push({ text: line.milk.name, cls: 'bg-slate-600 text-white' });
  }

  if (line.syrup && line.syrup.id !== 'none') {
    badges.push({ text: line.syrup.name, cls: 'bg-slate-600 text-white' });
  }

  // No sugar -> RED (error protection).
  if (line.sugar && line.sugar.id === 'without') {
    badges.push({ text: 'БЕЗ САХАРА', cls: 'bg-red-600 text-white font-extrabold' });
  }
  return badges;
}

export default function OrderCard({ order, actionLabel, onAction }) {
  const seconds = order.remainingSeconds ?? 0;
  const urgent = seconds <= 180; // under 3 minutes -> yellow
  const timerCls =
    order.status === 'ready'
      ? 'text-green-400'
      : urgent
      ? 'text-yellow-400'
      : 'text-green-400';

  return (
    <div className="rounded-2xl bg-slate-900 p-4 shadow-lg">
      <div className="flex items-start justify-between">
        <span className="text-3xl font-black">#{order.id}</span>

        {order.status === 'preparing' ? (
          <span className={`flex items-center gap-1 text-2xl font-black tabular-nums ${timerCls}`}>
            <Clock size={22} /> {formatCountdown(seconds)}
          </span>
        ) : order.status === 'ready' ? (
          <span className="rounded-lg bg-green-500/20 px-2 py-1 text-sm font-bold text-green-400">
            НА СТОЙКЕ
          </span>
        ) : (
          <span className="rounded-lg bg-blue-500/20 px-2 py-1 text-sm font-bold text-blue-400">
            НОВЫЙ
          </span>
        )}
      </div>

      <div className="mt-3 space-y-2">
        {order.items.map((line, i) => (
          <div key={i} className="border-t border-slate-700 pt-2 first:border-0 first:pt-0">
            <p className="text-lg font-bold leading-tight">{line.name}</p>
            {line.type !== 'food' && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {modifierBadges(line).map((b, j) => (
                  <span
                    key={j}
                    className={`rounded-md px-2 py-1 text-sm ${b.cls}`}
                  >
                    {b.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={onAction}
        className="mt-4 w-full rounded-xl bg-tg-accent py-3 text-lg font-bold text-white transition active:scale-95 hover:bg-tg-accentDark"
      >
        {actionLabel}
      </button>
    </div>
  );
}
