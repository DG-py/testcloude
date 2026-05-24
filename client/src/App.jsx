import { useState } from 'react';
import KitchenForm from './components/KitchenForm.jsx';
import ResultView from './components/ResultView.jsx';
import { generateKitchen } from './api.js';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (payload) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await generateKitchen(payload);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <h1 className="text-lg font-semibold text-slate-900">
            Kitchen Visualizer
          </h1>
          <p className="text-xs text-slate-500">
            MVP — AI-визуализация кухни по фото замеров
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Параметры</h2>
          <KitchenForm onSubmit={handleSubmit} loading={loading} />
        </section>

        <section className="bg-white rounded-lg border border-slate-200 p-6 min-h-[400px]">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Результат</h2>
          <ResultView loading={loading} error={error} result={result} />
        </section>
      </main>
    </div>
  );
}
