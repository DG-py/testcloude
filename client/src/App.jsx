import { useState } from 'react';
import KitchenForm from './components/KitchenForm.jsx';
import ResultPreview from './components/ResultPreview.jsx';
import { generateKitchen } from './api.js';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (payload) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await generateKitchen(payload);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <h1 className="text-lg font-semibold text-neutral-900">
            Kitchen Visualizer
          </h1>
          <p className="text-xs text-neutral-500">
            AI-визуализация кухни по фото и материалам
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Параметры
            </h2>
            <KitchenForm onSubmit={handleSubmit} isLoading={isLoading} />
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Результат
            </h2>
            <ResultPreview isLoading={isLoading} result={result} error={error} />
          </section>
        </div>
      </main>
    </div>
  );
}
