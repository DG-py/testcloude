# Kitchen Visualizer MVP

Веб-приложение для мебельщика: загружаешь фото кухни (замеры/исходник) + выбираешь
материалы → AI генерирует фотореалистичную визуализацию через Replicate API
(Stable Diffusion XL + ControlNet Canny).

## Стек

- **Frontend:** React 18 + Vite + Tailwind CSS
- **Backend:** Node.js + Express + Multer
- **AI:** Replicate API (SDXL + ControlNet Canny)

## Структура

- `client/` — React-приложение (порт 5173)
- `server/` — Express API (порт 4000)

## Быстрый старт

### 1. Получить API-ключ Replicate

1. Зарегистрируйтесь на https://replicate.com (через GitHub/Google).
2. Перейдите в **Account → API tokens**: https://replicate.com/account/api-tokens
3. Создайте новый токен (`r8_...`) и скопируйте его.
4. Привяжите карту в **Billing** — без неё API возвращает 402 (есть бесплатный лимит,
   но карту требует подтвердить).

### 2. Настроить backend

```bash
cd server
cp .env.example .env
# в .env вставьте REPLICATE_API_TOKEN=r8_xxx...
npm install
npm start
```

Сервер поднимется на `http://localhost:4000`.

### 3. Настроить frontend

```bash
cd client
cp .env.example .env   # при необходимости поменяйте VITE_API_URL
npm install
npm start
```

Откроется `http://localhost:5173`.

## Как это работает

1. Пользователь загружает фото и выбирает материалы/стиль.
2. Frontend отправляет `multipart/form-data` на `POST /api/generate`.
3. Backend:
   - принимает файл через `multer` (memoryStorage),
   - кодирует в `data:` URI,
   - формирует промпт `[Style] kitchen, [Facade] facades, [Countertop] countertop, photorealistic, architectural photography, 8k`,
   - вызывает Replicate (SDXL + ControlNet Canny),
   - возвращает URL готового изображения.
4. Frontend показывает результат.
