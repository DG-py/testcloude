import { useState } from 'react';
import { FACADE_OPTIONS, COUNTERTOP_OPTIONS, STYLE_OPTIONS } from '../constants.js';

const initialState = {
  facade: FACADE_OPTIONS[0].value,
  countertop: COUNTERTOP_OPTIONS[0].value,
  style: STYLE_OPTIONS[0].value,
};

export default function KitchenForm({ onSubmit, loading }) {
  const [photo, setPhoto] = useState(null);
  const [values, setValues] = useState(initialState);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    setPhoto(file || null);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!photo) return;
    onSubmit({ photo, ...values });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Фото замеров
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          required
          className="block w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-slate-900 file:text-white file:cursor-pointer hover:file:bg-slate-700"
        />
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Превью"
            className="mt-3 max-h-48 rounded-md border border-slate-200"
          />
        )}
      </div>

      <Select
        name="facade"
        label="Тип фасада"
        value={values.facade}
        options={FACADE_OPTIONS}
        onChange={handleChange}
      />
      <Select
        name="countertop"
        label="Тип столешницы"
        value={values.countertop}
        options={COUNTERTOP_OPTIONS}
        onChange={handleChange}
      />
      <Select
        name="style"
        label="Стиль"
        value={values.style}
        options={STYLE_OPTIONS}
        onChange={handleChange}
      />

      <button
        type="submit"
        disabled={!photo || loading}
        className="w-full rounded-md bg-slate-900 text-white py-2.5 text-sm font-medium hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
      >
        {loading ? 'Генерация…' : 'Сгенерировать визуализацию'}
      </button>
    </form>
  );
}

function Select({ name, label, value, options, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
