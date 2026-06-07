import { useMemo, useState } from 'react';
import { X, Check } from 'lucide-react';
import { formatPrice } from '../../utils.js';

// Customization modal for a drink: volume, milk, syrup, sugar.
export default function ProductModal({ item, modifiers, onClose, onAdd }) {
  const [volumeId, setVolumeId] = useState(modifiers.volume[0]?.id);
  const [milkId, setMilkId] = useState(modifiers.milk[0]?.id);
  const [syrupId, setSyrupId] = useState(modifiers.syrup[0]?.id);
  const [sugarId, setSugarId] = useState(modifiers.sugar[0]?.id);

  const volume = modifiers.volume.find((o) => o.id === volumeId);
  const milk = modifiers.milk.find((o) => o.id === milkId);
  const syrup = modifiers.syrup.find((o) => o.id === syrupId);
  const sugar = modifiers.sugar.find((o) => o.id === sugarId);

  const price = useMemo(() => {
    return (
      item.price +
      (volume?.priceDelta || 0) +
      (milk?.price || 0) +
      (syrup?.price || 0)
    );
  }, [item.price, volume, milk, syrup]);

  function handleAdd() {
    onAdd({
      itemId: item.id,
      name: item.name,
      type: 'drink',
      volume: volume.name,
      milk: { id: milk.id, name: milk.name, alt: !!milk.alt },
      syrup: { id: syrup.id, name: syrup.name },
      sugar: { id: sugar.id, name: sugar.name },
      price,
      qty: 1,
    });
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-tg-bg p-5 pb-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold">{item.name}</h3>
            <p className="text-sm text-tg-hint">{item.category}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-tg-card p-2 text-tg-hint"
          >
            <X size={18} />
          </button>
        </div>

        <OptionGroup
          title="Объём"
          options={modifiers.volume}
          selectedId={volumeId}
          onSelect={setVolumeId}
          renderHint={(o) => (o.priceDelta ? `+${o.priceDelta} ₽` : '')}
        />
        <OptionGroup
          title="Молоко"
          options={modifiers.milk}
          selectedId={milkId}
          onSelect={setMilkId}
          renderHint={(o) => (o.price ? `+${o.price} ₽` : '')}
          highlightSelected={(o) => o.alt}
        />
        <OptionGroup
          title="Сироп"
          options={modifiers.syrup}
          selectedId={syrupId}
          onSelect={setSyrupId}
        />
        <OptionGroup
          title="Сахар"
          options={modifiers.sugar}
          selectedId={sugarId}
          onSelect={setSugarId}
        />

        <button
          onClick={handleAdd}
          className="mt-5 w-full rounded-xl bg-tg-accent py-4 text-lg font-semibold text-white transition active:scale-[0.98]"
        >
          Добавить · {formatPrice(price)}
        </button>
      </div>
    </div>
  );
}

function OptionGroup({
  title,
  options,
  selectedId,
  onSelect,
  renderHint,
  highlightSelected,
}) {
  return (
    <div className="mb-4">
      <p className="mb-2 text-sm font-semibold text-tg-hint">{title}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map((o) => {
          const active = o.id === selectedId;
          const warn = active && highlightSelected && highlightSelected(o);
          return (
            <button
              key={o.id}
              onClick={() => onSelect(o.id)}
              className={`flex items-center justify-between rounded-xl border-2 px-3 py-3 text-left text-sm font-medium transition ${
                warn
                  ? 'border-orange-400 bg-orange-400/15 text-orange-300'
                  : active
                  ? 'border-tg-accent bg-tg-accent/15 text-white'
                  : 'border-transparent bg-tg-card text-gray-200'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {active && <Check size={15} />}
                {o.name}
              </span>
              {renderHint && (
                <span className="text-xs text-tg-hint">{renderHint(o)}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
