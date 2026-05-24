import { useState } from 'react';

const FACADES = [
  { value: 'walnut veneer', label: 'Шпон ореха' },
  { value: 'oak veneer', label: 'Шпон дуба' },
  { value: 'matte enamel', label: 'Матовая эмаль' },
  { value: 'glossy enamel', label: 'Глянцевая эмаль' },
  { value: 'plastic', label: 'Пластик' },
];

const COUNTERTOPS = [
  { value: 'natural stone', label: 'Камень' },
  { value: 'quartz', label: 'Кварц' },
  { value: 'solid wood', label: 'Дерево' },
  { value: 'porcelain', label: 'Керамогранит' },
];

const STYLES = [
  { value: 'modern', label: 'Современный' },
  { value: 'loft', label: 'Лофт' },
  { value: 'scandinavian', label: 'Скандинавский' },
  { value: 'classic', label: 'Классика' },
  { value: 'minimalist', label: 'Минимализм' },
];

const Select = ({ label, value, onChange, options, name }) => (
  <label className="block">
    <span className="block text-sm font-medium text-neutral-700 mb-1">{label}</span>
    <select
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </label>
);

export default function KitchenForm({ onSubmit, isLoading }) {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [facade, setFacade] = useState(FACADES[0].value);
  const [countertop, setCountertop] = useState(COUNTERTOPS[0].value);
  const [style, setStyle] = useState(STYLES[0].value);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!photo) return;
    onSubmit({ photo, style, facade, countertop });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <span className="block text-sm font-medium text-neutral-700 mb-1">
          Фото кухни (замеры)
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          required
          className="block w-full text-sm text-neutral-600
                     file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0
                     file:bg-neutral-900 file:text-white file:text-sm
                     file:cursor-pointer hover:file:bg-neutral-800"
        />
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="mt-3 max-h-48 rounded-lg border border-neutral-200"
          />
        )}
      </div>

      <Select
        name="style"
        label="Стиль"
        value={style}
        onChange={setStyle}
        options={STYLES}
      />
      <Select
        name="facade"
        label="Тип фасада"
        value={facade}
        onChange={setFacade}
        options={FACADES}
      />
      <Select
        name="countertop"
        label="Тип столешницы"
        value={countertop}
        onChange={setCountertop}
        options={COUNTERTOPS}
      />

      <button
        type="submit"
        disabled={!photo || isLoading}
        className="w-full rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white
                   hover:bg-neutral-800 disabled:bg-neutral-400 disabled:cursor-not-allowed
                   transition-colors"
      >
        {isLoading ? 'Генерируем…' : 'Сгенерировать визуализацию'}
      </button>
    </form>
  );
}
