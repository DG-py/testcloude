export default function ResultView({ loading, error, result }) {
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500 text-sm">
        Модель генерирует изображение, это может занять до минуты…
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400 text-sm">
        Здесь появится готовая визуализация.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <img
        src={result.imageUrl}
        alt="Визуализация кухни"
        className="w-full rounded-md border border-slate-200"
      />
      <p className="text-xs text-slate-500 break-words">
        <span className="font-medium">Prompt:</span> {result.prompt}
      </p>
      <a
        href={result.imageUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-sm text-slate-900 underline"
      >
        Открыть в новой вкладке
      </a>
    </div>
  );
}
