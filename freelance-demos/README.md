# Портфолио | 4 демо-сайта

Четыре независимых адаптивных концепта для малого бизнеса. Все бренды, тарифы, адреса и отзывы вымышлены. Это дизайн-концепты, а не коммерческие работы.

| Концепт | Назначение | Интерактивность |
|---|---|---|
| [Тёплый хлеб](coffee/) | Кофейня-пекарня | Фильтры меню, предзаказ |
| [NORD Garage](auto/) | Автосервис | Расчёт стоимости, запись |
| [Élan](studio/) | Бьюти-студия | Выбор услуги и времени |
| [Liniya](architect/) | Архитектурное бюро | Фильтр проектов, бриф |

HTML5, CSS3, Vanilla JavaScript, собственные SVG-иллюстрации. Нет сборки, зависимостей, трекеров и внешних ресурсов.

## Запуск
Откройте `index.html` или запустите `python -m http.server 8000` в папке репозитория.
Формы демонстрационные: проверяют ввод, но не отправляют данные на сервер.

## Публикация
GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). После публикации корневая страница станет каталогом четырёх проектов.

---

# Freelance web portfolio — four demo concepts

Four standalone, responsive demo websites for fictional small businesses. Every brand and price is fictional; the projects do not imply real client experience.

- **Warm Bread**: bakery / café landing page with filterable menu and simulated preorder flow.
- **NORD Garage**: automotive service landing page with an interactive cost calculator and appointment form.
- **Élan**: beauty studio with a service selector, date and time selection, and simulated booking.
- **Liniya**: architectural studio with a filterable illustrated project gallery and project inquiry form.

Built with semantic HTML, CSS, and vanilla JavaScript. Original vector illustrations, no external images or dependencies. Forms validate input locally; no messages or personal data are sent or stored.

To run: open `index.html` or run `python -m http.server 8000` in this directory. To publish with GitHub Pages, enable branch deployment from `main` and the root folder.

## QA
Verified in Chromium at 1440×1000 and 390×844: load and responsive width of all pages, mobile navigation, menu and gallery filters, service calculator, service selection, time selection, and the demo form confirmation on all four websites.
