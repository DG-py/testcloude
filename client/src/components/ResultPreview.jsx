export default function ResultPreview({ isLoading, result, error }) {
  if (isLoading) {
    return (
      <div className="flex h-full min-h-[300px] items-center justify-center text-neutral-500">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
          <p className="text-sm">Модель генерирует изображение… (20–40 сек)</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        Ошибка: {error}
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex h-full min-h-[300px] items-center justify-center text-neutral-400">
        <p className="text-sm">Результат появится здесь</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <img
        src={result.imageUrl}
        alt="Generated kitchen"
        className="w-full rounded-lg border border-neutral-200"
      />
      <p className="text-xs text-neutral-500">
        <span className="font-medium">Prompt:</span> {result.prompt}
      </p>
      <a
        href={result.imageUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-sm font-medium text-neutral-900 underline"
      >
        Открыть в полном размере
      </a>
    </div>
  );
}
