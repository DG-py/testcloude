# Kitchen Visualizer MVP

Веб-приложение для мебельщиков: загрузите фото замеров кухни + выберите материалы, получите фотореалистичную AI-визуализацию.

Стек:
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + Multer
- **AI**: Replicate API (Stable Diffusion + ControlNet Canny)

## Структура

```
client/   # React-приложение (порт 5173)
server/   # Express API (порт 4000)
```

## Быстрый старт

### 1. Получите API-ключ Replicate

1. Зайдите на https://replicate.com и зарегистрируйтесь (можно через GitHub).
2. Перейдите в **Account → API tokens**: https://replicate.com/account/api-tokens
3. Скопируйте токен (формат `r8_...`).
4. На странице биллинга добавьте платёжный метод — у Replicate оплата по факту использования (без него запросы вернут 402).

### 2. Настройте backend

```bash
cd server
cp .env.example .env
# откройте .env и вставьте REPLICATE_API_TOKEN=r8_...
npm install
npm start
```

Сервер запустится на `http://localhost:4000`.

### 3. Настройте frontend

```bash
cd client
cp .env.example .env       # при необходимости измените VITE_API_URL
npm install
npm start
```

Откройте `http://localhost:5173`.

## Переменные окружения

### server/.env
```
PORT=4000
REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
REPLICATE_MODEL_VERSION=ca8350ff748d56b3ebbd5a12bd3436c2214262a4ff8619de9890ecc41751a008
CORS_ORIGIN=http://localhost:5173
```

`REPLICATE_MODEL_VERSION` указывает на конкретную версию модели `jagilley/controlnet-canny`. Актуальные версии: https://replicate.com/jagilley/controlnet-canny/versions

### client/.env
```
VITE_API_URL=http://localhost:4000
```

## API

### `POST /api/generate`

`multipart/form-data`:
- `photo` (file, обязательно) — фото замеров
- `facade` (string) — тип фасада
- `countertop` (string) — тип столешницы
- `style` (string) — стиль

Ответ:
```json
{ "imageUrl": "https://replicate.delivery/.../out.png", "prompt": "..." }
```
