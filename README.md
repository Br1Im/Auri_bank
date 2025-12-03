# Auri Banking Platform

Гибридный крипто-фиатный банк. Храните деньги в любой валюте, берите крипто-займы, делайте вклады и управляйте балансом в одном приложении.

## Структура проекта

```
auri-banking-platform/
├── apps/
│   ├── frontend/          # React + Vite + TypeScript
│   └── backend/           # Node.js + Express + TypeScript
├── packages/              # Shared packages (будут добавлены позже)
└── .kiro/
    └── specs/             # Спецификации и документация
```

## Требования

- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- npm или yarn

## Установка

1. Клонируйте репозиторий
2. Установите зависимости:

```bash
npm install
```

3. Настройте переменные окружения:

```bash
# Backend
cp apps/backend/.env.example apps/backend/.env
# Отредактируйте apps/backend/.env с вашими настройками

# Frontend
cp apps/frontend/.env.example apps/frontend/.env
```

4. Запустите PostgreSQL и Redis используя Docker Compose:

```bash
docker-compose up -d
```

Или запустите вручную:

```bash
# PostgreSQL
docker run --name auri-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=auri_db -p 5432:5432 -d postgres:14

# Redis
docker run --name auri-redis -p 6379:6379 -d redis:7
```

5. Инициализируйте базу данных:

```bash
cd apps/backend
npm run prisma:generate
# Миграции будут добавлены по мере разработки
```

## Запуск

### Development mode

Запустить оба приложения одновременно:

```bash
npm run dev
```

Или запустить отдельно:

```bash
# Frontend (http://localhost:5173)
npm run dev:frontend

# Backend (http://localhost:3001)
npm run dev:backend
```

### Production build

```bash
npm run build
```

## Скрипты

- `npm run dev` - Запуск frontend и backend в dev режиме
- `npm run build` - Сборка всех приложений
- `npm run lint` - Проверка кода
- `npm run format` - Форматирование кода

## Технологии

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- TanStack Query
- Zustand
- React Router
- Recharts

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis
- JWT Authentication

## Цветовая палитра

- `#AC9B78` - Бежево-золотистый (primary)
- `#424846` - Тёмно-серый (dark)
- `#68533A` - Тёплый коричневый (secondary)

## Документация

Полная документация находится в `.kiro/specs/auri-banking-platform/`:
- `requirements.md` - Требования к системе
- `design.md` - Техническое проектирование
- `tasks.md` - План реализации

## Лицензия

Proprietary
