# Mesto: работа с сервером

Учебный проект Яндекс Практикума, студент ПИ23-1в. Продолжение проекта «Mesto. Валидация форм и сборка кода».


## Описание
Страница Mesto работает с API Практикума: загрузка профиля и карточек (`Promise.all`), редактирование профиля (PATCH), смена аватара (PATCH), добавление и удаление карточки (POST/DELETE, корзина только у автора), лайки (PUT/DELETE) со счётчиком, индикация загрузки на кнопках («Сохранение...», «Создание...»), обработка ошибок через `catch`. Клик по логотипу открывает окно со статистикой карточек (заключительное задание, вариант 3). Валидация форм - в `src/scripts/components/validation.js`.

## Технологии
HTML5, CSS (БЭМ), JavaScript (ES-модули), Vite, gh-pages.

## Настройка доступа к серверу (обязательно)
Откройте `src/scripts/components/api.js` и в начале файла замените заглушки на свои значения из Практикума:
```js
const cohortId = 'PASTE-YOUR-COHORT-ID-HERE'; // идентификатор когорты
const token = 'PASTE-YOUR-TOKEN-HERE';        // ваш токен
```

## Команды
Нужен Node.js 20.19+ (`node -v`).
```
npm install
npm run dev      # локальный сервер
npm run build    # сборка в папку dist
npm run deploy   # публикация dist на GitHub Pages (ветка gh-pages)
```
Для deploy репозиторий должен быть публичным и подключён как `origin`.

## Ссылки

- Репозиторий: https://github.com/Matbeyka2003/mesto-api-matvey_pi231v
- Опубликованный проект: https://matbeyka2003.github.io/mesto-api-matvey_pi231v/
