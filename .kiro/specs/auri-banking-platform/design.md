# Проектирование платформы Auri

## Обзор

Auri — это веб-приложение для гибридного крипто-фиатного банкинга, построенное на современном технологическом стеке. Платформа обеспечивает безопасное хранение средств, управление мультивалютными счетами, крипто-займы и вклады в едином интерфейсе.

### Технологический стек

**Frontend:**
- React 18+ с TypeScript
- Vite для сборки
- TanStack Query для управления состоянием сервера
- Zustand для локального состояния
- TailwindCSS для стилизации
- React Router для навигации
- Recharts для графиков и визуализации

**Backend:**
- Node.js с Express/Fastify
- TypeScript
- PostgreSQL для реляционных данных
- Redis для кэширования и сессий
- Prisma ORM
- JWT для аутентификации
- WebSocket для real-time обновлений

**Внешние сервисы:**
- Blockchain nodes (Bitcoin, Ethereum) для крипто-операций
- Payment gateway для фиатных операций
- Price feed API (CoinGecko/CoinMarketCap) для курсов валют
- Email/SMS провайдер для уведомлений

## Архитектура

### Общая архитектура системы

```mermaid
graph TB
    Client[Web Client React]
    API[API Gateway]
    Auth[Auth Service]
    Account[Account Service]
    Loan[Loan Service]
    Deposit[Deposit Service]
    Exchange[Exchange Service]
    Notification[Notification Service]
    
    DB[(PostgreSQL)]
    Cache[(Redis)]
    Queue[Message Queue]
    
    Blockchain[Blockchain Nodes]
    PriceFeed[Price Feed API]
    Payment[Payment Gateway]
    
    Client --> API
    API --> Auth
    API --> Account
    API --> Loan
    API --> Deposit
    API --> Exchange
    API --> Notification
    
    Account --> DB
    Loan --> DB
    Deposit --> DB
    Exchange --> DB
    Auth --> DB
    
    Account --> Cache
    Exchange --> Cache
    
    Loan --> Queue
    Notification --> Queue
    
    Account --> Blockchain
    Exchange --> PriceFeed
    Account --> Payment
```

### Архитектурные принципы

1. **Микросервисная архитектура**: Разделение на независимые сервисы для масштабируемости
2. **API-first подход**: RESTful API с чёткими контрактами
3. **Event-driven**: Асинхронная обработка через очереди сообщений
4. **Безопасность**: Многоуровневая защита данных и транзакций
5. **Real-time**: WebSocket для мгновенных обновлений балансов и курсов

## Компоненты и интерфейсы

### Frontend компоненты

#### 1. Layout компоненты
- `AppLayout`: Основной layout с навигацией и сайдбаром
- `Header`: Шапка с логотипом, поиском и профилем
- `Sidebar`: Боковое меню навигации
- `Footer`: Подвал с ссылками

#### 2. Dashboard компоненты
- `DashboardOverview`: Главная страница с обзором
- `BalanceCard`: Карточка баланса по валюте
- `TotalBalanceChart`: График общего баланса
- `QuickActions`: Быстрые действия (пополнить, вывести, обменять)

#### 3. Account компоненты
- `AccountList`: Список всех счетов
- `AccountDetails`: Детали конкретного счёта
- `TransactionHistory`: История транзакций
- `DepositForm`: Форма пополнения
- `WithdrawForm`: Форма вывода

#### 4. Loan компоненты
- `LoanCalculator`: Калькулятор займа
- `LoanApplication`: Форма заявки на заём
- `ActiveLoans`: Список активных займов
- `LoanDetails`: Детали займа с графиком погашения
- `CollateralMonitor`: Мониторинг залога

#### 5. Deposit компоненты
- `DepositOffers`: Предложения по вкладам
- `DepositCreation`: Создание вклада
- `ActiveDeposits`: Активные вклады
- `DepositDetails`: Детали вклада с начислениями

#### 6. Exchange компоненты
- `ExchangeWidget`: Виджет обмена валют
- `ExchangeRates`: Таблица курсов
- `ExchangeHistory`: История обменов

#### 7. UI компоненты
- `Button`: Кнопки с вариантами стилей
- `Input`: Поля ввода
- `Select`: Выпадающие списки
- `Modal`: Модальные окна
- `Toast`: Уведомления
- `Loader`: Индикаторы загрузки
- `Card`: Карточки контента

### Backend API эндпоинты

#### Authentication API
```
POST   /api/auth/register          - Регистрация
POST   /api/auth/login             - Вход
POST   /api/auth/logout            - Выход
POST   /api/auth/refresh           - Обновление токена
POST   /api/auth/verify-2fa        - Проверка 2FA
POST   /api/auth/reset-password    - Сброс пароля
```

#### Account API
```
GET    /api/accounts               - Список счетов
POST   /api/accounts               - Создать счёт
GET    /api/accounts/:id           - Детали счёта
GET    /api/accounts/:id/balance   - Баланс счёта
GET    /api/accounts/:id/transactions - Транзакции счёта
POST   /api/accounts/:id/deposit   - Пополнить счёт
POST   /api/accounts/:id/withdraw  - Вывести средства
```

#### Loan API
```
GET    /api/loans                  - Список займов
POST   /api/loans/calculate        - Рассчитать заём
POST   /api/loans                  - Создать заём
GET    /api/loans/:id              - Детали займа
POST   /api/loans/:id/repay        - Погасить заём
POST   /api/loans/:id/add-collateral - Добавить залог
```

#### Deposit API
```
GET    /api/deposits               - Список вкладов
GET    /api/deposits/offers        - Предложения
POST   /api/deposits               - Создать вклад
GET    /api/deposits/:id           - Детали вклада
POST   /api/deposits/:id/close     - Закрыть вклад
```

#### Exchange API
```
GET    /api/exchange/rates         - Курсы валют
POST   /api/exchange/calculate     - Рассчитать обмен
POST   /api/exchange               - Выполнить обмен
GET    /api/exchange/history       - История обменов
```

#### User API
```
GET    /api/user/profile           - Профиль пользователя
PUT    /api/user/profile           - Обновить профиль
GET    /api/user/settings          - Настройки
PUT    /api/user/settings          - Обновить настройки
GET    /api/user/notifications     - Уведомления
```

## Модели данных

### User (Пользователь)
```typescript
interface User {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}
```

### Account (Счёт)
```typescript
interface Account {
  id: string;
  userId: string;
  currency: string; // 'USD', 'EUR', 'BTC', 'ETH', etc.
  type: 'fiat' | 'crypto';
  balance: Decimal;
  availableBalance: Decimal; // balance - locked
  lockedBalance: Decimal;
  address?: string; // для крипто-счетов
  status: 'active' | 'frozen' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}
```

### Transaction (Транзакция)
```typescript
interface Transaction {
  id: string;
  accountId: string;
  type: 'deposit' | 'withdraw' | 'exchange' | 'loan' | 'interest';
  amount: Decimal;
  currency: string;
  fee: Decimal;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  description: string;
  metadata: Record<string, any>;
  txHash?: string; // для крипто-транзакций
  createdAt: Date;
  completedAt?: Date;
}
```

### Loan (Заём)
```typescript
interface Loan {
  id: string;
  userId: string;
  collateralAccountId: string;
  loanAccountId: string;
  collateralAmount: Decimal;
  collateralCurrency: string;
  loanAmount: Decimal;
  loanCurrency: string;
  interestRate: Decimal; // годовая ставка в процентах
  collateralRatio: Decimal; // текущий коэффициент залога
  minCollateralRatio: Decimal; // минимальный (110%)
  warningCollateralRatio: Decimal; // предупреждение (120%)
  status: 'active' | 'repaid' | 'liquidated';
  createdAt: Date;
  dueDate?: Date;
  repaidAt?: Date;
  liquidatedAt?: Date;
}
```

### Deposit (Вклад)
```typescript
interface Deposit {
  id: string;
  userId: string;
  accountId: string;
  amount: Decimal;
  currency: string;
  interestRate: Decimal; // годовая ставка
  term: number; // срок в днях
  accruedInterest: Decimal;
  earlyWithdrawalPenalty: Decimal; // штраф за досрочное закрытие
  status: 'active' | 'matured' | 'closed';
  createdAt: Date;
  maturityDate: Date;
  closedAt?: Date;
}
```

### Exchange (Обмен)
```typescript
interface Exchange {
  id: string;
  userId: string;
  fromAccountId: string;
  toAccountId: string;
  fromAmount: Decimal;
  fromCurrency: string;
  toAmount: Decimal;
  toCurrency: string;
  rate: Decimal;
  fee: Decimal;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
}
```

### PriceRate (Курс валюты)
```typescript
interface PriceRate {
  id: string;
  baseCurrency: string;
  quoteCurrency: string;
  rate: Decimal;
  source: string; // 'coingecko', 'binance', etc.
  timestamp: Date;
}
```

### Notification (Уведомление)
```typescript
interface Notification {
  id: string;
  userId: string;
  type: 'balance_change' | 'loan_warning' | 'deposit_maturity' | 'security';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  channels: ('push' | 'email' | 'sms')[];
  read: boolean;
  createdAt: Date;
  readAt?: Date;
}
```

## Обработка ошибок

### Стратегия обработки ошибок

1. **Валидация на клиенте**: Проверка данных перед отправкой
2. **Валидация на сервере**: Повторная проверка всех входных данных
3. **Типизированные ошибки**: Использование enum для кодов ошибок
4. **Логирование**: Централизованное логирование всех ошибок
5. **User-friendly сообщения**: Понятные сообщения для пользователя

### Коды ошибок

```typescript
enum ErrorCode {
  // Authentication
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TWO_FA_REQUIRED = 'TWO_FA_REQUIRED',
  
  // Account
  INSUFFICIENT_BALANCE = 'INSUFFICIENT_BALANCE',
  ACCOUNT_FROZEN = 'ACCOUNT_FROZEN',
  INVALID_CURRENCY = 'INVALID_CURRENCY',
  
  // Loan
  INSUFFICIENT_COLLATERAL = 'INSUFFICIENT_COLLATERAL',
  LOAN_LIMIT_EXCEEDED = 'LOAN_LIMIT_EXCEEDED',
  COLLATERAL_LIQUIDATED = 'COLLATERAL_LIQUIDATED',
  
  // Exchange
  RATE_EXPIRED = 'RATE_EXPIRED',
  EXCHANGE_LIMIT_EXCEEDED = 'EXCHANGE_LIMIT_EXCEEDED',
  
  // General
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
}
```

### Формат ответа с ошибкой

```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: Record<string, any>;
  };
}
```

## Стратегия тестирования

### Unit тесты
- Тестирование бизнес-логики сервисов
- Тестирование утилит и хелперов
- Покрытие: минимум 70%

### Integration тесты
- Тестирование API эндпоинтов
- Тестирование взаимодействия с БД
- Тестирование внешних сервисов (с моками)

### E2E тесты
- Критические пользовательские сценарии:
  - Регистрация и вход
  - Создание счёта и пополнение
  - Создание займа
  - Обмен валют
  - Создание вклада

### Инструменты
- **Frontend**: Vitest, React Testing Library, Playwright
- **Backend**: Jest, Supertest
- **E2E**: Playwright

## Безопасность

### Аутентификация и авторизация
- JWT токены (access + refresh)
- Обязательная 2FA для критических операций
- Rate limiting на API эндпоинты
- Session management через Redis

### Защита данных
- Шифрование паролей (bcrypt)
- Шифрование чувствительных данных в БД (AES-256)
- HTTPS для всех соединений
- Защита от SQL injection (Prisma ORM)
- Защита от XSS (sanitization)
- CSRF токены

### Мониторинг безопасности
- Логирование всех критических операций
- Обнаружение подозрительной активности
- Автоматическая блокировка при аномалиях
- Регулярные аудиты безопасности

## Производительность и масштабирование

### Кэширование
- Redis для кэширования курсов валют (TTL: 30 сек)
- Redis для кэширования балансов (invalidation при изменении)
- Browser cache для статических ресурсов

### Оптимизация БД
- Индексы на часто запрашиваемые поля
- Партиционирование таблицы транзакций по дате
- Connection pooling
- Read replicas для аналитики

### Масштабирование
- Горизонтальное масштабирование API серверов
- Load balancer (Nginx)
- CDN для статических ресурсов
- Message queue для асинхронных задач

## Мониторинг и логирование

### Метрики
- Время ответа API
- Количество запросов
- Ошибки и их типы
- Активные пользователи
- Объём транзакций

### Логирование
- Структурированные логи (JSON)
- Уровни: error, warn, info, debug
- Централизованное хранение логов
- Алерты при критических ошибках

### Инструменты
- Prometheus для метрик
- Grafana для визуализации
- ELK stack для логов
- Sentry для отслеживания ошибок

## Дизайн-система

### Цветовая палитра

```css
:root {
  /* Primary */
  --color-primary: #AC9B78;        /* Бежево-золотистый */
  --color-primary-light: #C4B594;
  --color-primary-dark: #8A7A5C;
  
  /* Secondary */
  --color-secondary: #68533A;      /* Тёплый коричневый */
  --color-secondary-light: #8A6F52;
  --color-secondary-dark: #4A3A28;
  
  /* Neutral */
  --color-dark: #424846;           /* Тёмно-серый */
  --color-gray: #6B6F6D;
  --color-light-gray: #E5E7E6;
  --color-white: #FFFFFF;
  
  /* Semantic */
  --color-success: #4CAF50;
  --color-error: #F44336;
  --color-warning: #FF9800;
  --color-info: #2196F3;
}
```

### Типографика

```css
:root {
  /* Font Family */
  --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  /* Font Sizes */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
}
```

### Spacing

```css
:root {
  --spacing-1: 0.25rem;   /* 4px */
  --spacing-2: 0.5rem;    /* 8px */
  --spacing-3: 0.75rem;   /* 12px */
  --spacing-4: 1rem;      /* 16px */
  --spacing-6: 1.5rem;    /* 24px */
  --spacing-8: 2rem;      /* 32px */
  --spacing-12: 3rem;     /* 48px */
  --spacing-16: 4rem;     /* 64px */
}
```

### Компоненты UI

**Кнопки:**
- Primary: фон #AC9B78, текст белый
- Secondary: фон прозрачный, border #AC9B78, текст #AC9B78
- Danger: фон #F44336, текст белый
- Размеры: sm, md, lg

**Карточки:**
- Фон: белый
- Border: 1px solid #E5E7E6
- Border radius: 12px
- Shadow: subtle

**Инпуты:**
- Border: 1px solid #E5E7E6
- Focus border: #AC9B78
- Border radius: 8px
- Padding: 12px 16px

## Интеграции

### Blockchain интеграция

**Bitcoin:**
- Bitcoin Core node или Blockstream API
- HD кошельки для генерации адресов
- Мониторинг транзакций через webhooks

**Ethereum:**
- Infura/Alchemy для доступа к сети
- Web3.js для взаимодействия
- Smart contracts для escrow (опционально)

### Price Feed интеграция

- CoinGecko API для крипто-курсов
- Fallback на CoinMarketCap
- Обновление каждые 30 секунд
- Кэширование в Redis

### Payment Gateway

- Stripe для фиатных платежей
- Webhooks для подтверждения платежей
- PCI DSS compliance

### Уведомления

- Firebase Cloud Messaging для push
- SendGrid для email
- Twilio для SMS

## Развёртывание

### Инфраструктура

**Production:**
- Cloud provider: AWS/GCP/Azure
- Container orchestration: Kubernetes
- CI/CD: GitHub Actions
- Monitoring: Prometheus + Grafana

**Staging:**
- Копия production окружения
- Автоматический деплой из develop ветки

**Development:**
- Docker Compose для локальной разработки
- Hot reload для быстрой итерации

### Environment Variables

```env
# Database
DATABASE_URL=postgresql://...
REDIS_URL=redis://...

# Auth
JWT_SECRET=...
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Blockchain
BITCOIN_NODE_URL=...
ETHEREUM_NODE_URL=...
INFURA_API_KEY=...

# External Services
COINGECKO_API_KEY=...
STRIPE_SECRET_KEY=...
SENDGRID_API_KEY=...
TWILIO_ACCOUNT_SID=...

# App
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://auri.app
```

## Roadmap и будущие улучшения

### Phase 1 (MVP)
- Базовые счета (USD, BTC, ETH)
- Пополнение и вывод
- Простой обмен валют
- Базовая аутентификация

### Phase 2
- Крипто-займы
- Вклады
- 2FA
- Мобильное приложение

### Phase 3
- Дополнительные криптовалюты
- P2P обмен
- Реферальная программа
- API для разработчиков

### Phase 4
- DeFi интеграции
- NFT поддержка
- Карты Auri
- Merchant API
