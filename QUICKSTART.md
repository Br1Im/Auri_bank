# Быстрый старт Auri

## Что уже готово

✅ **Задача 1: Базовая инфраструктура** - Завершена
- Монорепозиторий с frontend и backend
- TypeScript, ESLint, Prettier настроены
- TailwindCSS с цветовой палитрой Auri
- Docker Compose для PostgreSQL и Redis
- Базовая структура проекта

✅ **Лендинг** - Готов
- Современный дизайн в стиле Auri
- Адаптивная вёрстка
- Секции: Hero, Features, How It Works, Security, CTA, Footer

## Запуск проекта

### 1. Установите зависимости

```bash
npm install
```

### 2. Запустите базы данных

```bash
docker-compose up -d
```

Это запустит PostgreSQL и Redis в контейнерах.

### 3. Настройте переменные окружения

```bash
# Backend
cp apps/backend/.env.example apps/backend/.env

# Frontend  
cp apps/frontend/.env.example apps/frontend/.env
```

### 4. Запустите приложение

```bash
npm run dev
```

Это запустит:
- Frontend на http://localhost:5173
- Backend на http://localhost:3001

### 5. Откройте браузер

Перейдите на http://localhost:5173 и увидите лендинг Auri!

## Что дальше?

Следующие задачи из плана:

**Задача 2: Система аутентификации**
- 2.1 Создать модели данных для пользователей
- 2.2 Реализовать регистрацию и вход
- 2.3 Добавить двухфакторную аутентификацию
- 2.4 Создать UI компоненты аутентификации

Чтобы начать задачу 2, скажите: "Начни задачу 2"

## Структура проекта

```
auri-banking-platform/
├── apps/
│   ├── frontend/              # React приложение
│   │   ├── src/
│   │   │   ├── pages/         # Страницы (Landing готов)
│   │   │   ├── components/    # UI компоненты
│   │   │   ├── lib/           # API клиент
│   │   │   ├── hooks/         # React hooks
│   │   │   ├── store/         # Zustand stores
│   │   │   └── types/         # TypeScript типы
│   │   └── ...
│   │
│   └── backend/               # Node.js API
│       ├── src/
│       │   ├── config/        # Конфигурация (DB, Redis)
│       │   ├── controllers/   # Route controllers
│       │   ├── services/      # Бизнес-логика
│       │   ├── routes/        # API routes
│       │   ├── middleware/    # Express middleware
│       │   ├── types/         # TypeScript типы
│       │   └── utils/         # Утилиты (logger)
│       ├── prisma/            # Prisma схема
│       └── ...
│
└── .kiro/specs/               # Документация
    └── auri-banking-platform/
        ├── requirements.md    # Требования
        ├── design.md          # Проектирование
        └── tasks.md           # План задач
```

## Полезные команды

```bash
# Запуск в dev режиме
npm run dev

# Только frontend
npm run dev:frontend

# Только backend
npm run dev:backend

# Сборка
npm run build

# Линтинг
npm run lint

# Форматирование
npm run format

# Prisma команды (из apps/backend)
cd apps/backend
npm run prisma:generate    # Генерация Prisma Client
npm run prisma:migrate     # Создание миграций
npm run prisma:studio      # Prisma Studio UI
```

## Проблемы?

Если что-то не работает:

1. Убедитесь, что Docker запущен
2. Проверьте, что порты 5173, 3001, 5432, 6379 свободны
3. Проверьте .env файлы
4. Попробуйте переустановить зависимости: `rm -rf node_modules && npm install`

## Цветовая палитра

- `#AC9B78` - Primary (бежево-золотистый)
- `#424846` - Dark (тёмно-серый)
- `#68533A` - Secondary (тёплый коричневый)
- `#E5E7E6` - Light Gray

Используйте в Tailwind: `bg-primary`, `text-dark`, `border-secondary`, etc.
