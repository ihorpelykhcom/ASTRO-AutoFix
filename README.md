# ASTRO-AutoFix — СТО у Львові

Багатосторінковий сайт автосервісу AutoFix у Львові на базі Astro, React 19, Tailwind CSS v4 та `shadcn/ui` з підтримкою деплою на Cloudflare Workers.

## Вимоги

- Node.js (рекомендовано LTS)
- npm

## Швидкий старт

```sh
npm install
npm run dev
```

## Команди

| Команда | Призначення |
| --- | --- |
| `npm run dev` | Запуск dev-сервера (`--host 0.0.0.0`) |
| `npm run build` | Статична збірка у `dist/` |
| `npm run preview` | Локальний перегляд зібраного сайту (`--host 0.0.0.0`) |
| `npm run preview:worker` | Збірка та запуск через `wrangler dev` |
| `npm run deploy` | Збірка та деплой на Cloudflare Workers (`wrangler deploy`) |
| `npm run format` | Форматування `src/**/*.{astro,ts,css}` та `*.mjs` через Prettier |
| `npm run format:check` | Перевірка форматування Prettier |

## Структура проєкту

```text
public/
  favicon.png, favicon.svg, logo.png, logo-light.png
  robots.txt, sitemap.xml, llms.txt, pricing.md
  images/                # Фото сервісу, послуг та команди
src/
  components/
    cards/               # Картки послуг, робіт, команди та відгуків
    interactive/         # React-віджети (BookingWizard, PricesExplorer, ReviewsSection тощо)
    layout/              # Header, Footer
    sections/            # Секції головної сторінки
    ui/                  # Базові компоненти та shadcn/ui примітиви
  data/                  # Дані сайту, головної сторінки та описів послуг
  layouts/               # Загальний Layout із SEO/OG/JSON-LD
  lib/                   # Утиліти (`cn`)
  pages/                 # Головна, services/[slug], prices, booking, gallery, reviews, offers, about, contacts, privacy, 404
  styles/                # Глобальні стилі та токени Tailwind (`#b91c1c`)
```

## Перед продакшеном

- Форми (запис на сервіс, зворотний зв’язок, відгуки) працюють у **демо-режимі** — дані зберігаються/імітуються локально без відправки на сервер. Підключіть реальний API/CRM-обробник.
- Замініть демонстраційні контакти, графік, ціни, домен у SEO/GEO файлах (`public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `src/layouts/Layout.astro`) та відгуки.
