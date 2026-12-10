# Учебный проект: публикация через Vercel

Автор: Батаршинов Мансур, ПО24 3В

## Цель
Опубликовать веб-проект через Vercel и проверить результат.

## Настройки Vercel
Framework Preset: Vite. Root Directory: ./
Build Command: npm run build. Output Directory: dist.

## Основные действия
1. Загрузил файлы проекта в GitHub.
2. Импортировал репозиторий в Vercel и выполнил deploy.
3. Проверил сайт и работу кнопки JavaScript.
4. Проверил обработку ошибки сборки и создал Preview в отдельной ветке.

## Результат
Production: https://10-12-2026.vercel.app
Preview:(https://10-12-2026-8i9gda0tu-acme-921b.vercel.app), статус Ready.

## Ошибка и способ исправления
Для проверки указал в main.js неверный путь ./styles.css вместо ./style.css.
Команда npm run build завершилась с ошибкой, в том числе в ветке main.
Предыдущая рабочая версия сайта осталась доступной.
Исправил путь в ветках main и OscarAstraNYBNARDI-patch-1, после чего обе сборки получили статус Ready.
