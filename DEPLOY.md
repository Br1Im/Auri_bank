# 🚀 Инструкция по деплою на Render

## Подготовка проекта

Проект готов к деплою! Все необходимые файлы созданы.

## Шаг 1: Создание репозитория на GitHub

```bash
# Инициализируйте git (если еще не сделано)
git init

# Добавьте все файлы
git add .

# Сделайте коммит
git commit -m "Initial commit: Auri Banking Platform"

# Создайте репозиторий на GitHub и добавьте remote
git remote add origin https://github.com/ваш-username/auri-banking.git

# Отправьте код
git push -u origin main
```

## Шаг 2: Деплой на Render

### Вариант 1: Через Dashboard (Рекомендуется)

1. Зайдите на [render.com](https://render.com) и войдите/зарегистрируйтесь
2. Нажмите **"New +"** → **"Static Site"**
3. Подключите ваш GitHub репозиторий
4. Настройте параметры:

```
Name: auri-frontend
Branch: main
Root Directory: (оставьте пустым)
Build Command: cd apps/frontend && npm install && npm run build
Publish Directory: apps/frontend/dist
```

5. Нажмите **"Create Static Site"**
6. Дождитесь завершения деплоя (3-5 минут)
7. Ваш сайт будет доступен по адресу: `https://auri-frontend.onrender.com`

### Вариант 2: Через render.yaml

1. Убедитесь что файл `apps/frontend/render.yaml` в репозитории
2. На Render выберите **"New +"** → **"Blueprint"**
3. Подключите репозиторий
4. Render автоматически найдет конфигурацию

## Шаг 3: Настройка Custom Domain (Опционально)

1. В настройках Static Site на Render
2. Перейдите в **"Settings"** → **"Custom Domain"**
3. Добавьте ваш домен
4. Настройте DNS записи у вашего регистратора:

```
Type: CNAME
Name: www (или @)
Value: ваш-сайт.onrender.com
```

## Автоматические деплои

Render автоматически пересобирает сайт при каждом push в main ветку!

## Проверка деплоя

После успешного деплоя проверьте:
- ✅ Главная страница загружается
- ✅ Навигация работает
- ✅ Все стили применены
- ✅ Мобильная версия корректна

## Troubleshooting

### Ошибка сборки
```bash
# Проверьте локально
cd apps/frontend
npm install
npm run build
```

### 404 на роутах
Убедитесь что в `render.yaml` есть:
```yaml
routes:
  - type: rewrite
    source: /*
    destination: /index.html
```

### Долгая сборка
Первая сборка может занять 5-10 минут. Последующие будут быстрее благодаря кешу.

## Полезные ссылки

- [Render Documentation](https://render.com/docs/static-sites)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

## Поддержка

Если возникли проблемы:
1. Проверьте логи сборки на Render
2. Убедитесь что проект собирается локально
3. Проверьте что все зависимости установлены
