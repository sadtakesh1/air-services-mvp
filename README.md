# MVP: Дополнительные услуги для авиапассажиров

Небольшое тестовое задание: экран MVP сервиса дополнительных услуг.

## Функциональность

- Отображение списка услуг (моковые данные).
- Для каждой услуги:
  - название
  - цена
  - кнопка **"Добавить"**
- При нажатии **"Добавить"** услуга добавляется в выбранные.
- Блок **"Итого"**:
  - выбранные услуги
  - общая сумма
  - кнопка **"Оформить заказ"** (без логики оплаты)
- Адаптивная верстка **mobile-first** (на ширине ≥ 768px - 2 колонки, блок "Итого" отображается справа и остаётся видимым при прокрутке).

## Структура проекта
```
src/
├─ components/
│  ├─ AddToCartButton/        # Кнопка добавления услуги в корзину
│  │  ├─ AddToCartButton.tsx
│  │  └─ AddToCartButton.module.scss
│  ├─ CartSummary/            # Блок «Итого»
│  │  ├─ CartSummary.tsx
│  │  └─ CartSummary.module.scss
│  └─ ServiceCard/            # Карточка отдельной услуги
│     ├─ ServiceCard.tsx
│     └─ ServiceCard.module.scss
│
├─ pages/
│  └─ ServicesPage.tsx        # Основная страница со списком услуг
│     ServicesPage.module.scss
│
├─ store/
│  ├─ cart.reducer.ts         # Reducer корзины
│  └─ CartProvider.tsx        # Контекст и провайдер корзины
│
├─ types/
│  └─ cart.types.ts           # Типы состояния и действий корзины
│
├─ mock/
│  └─ services.ts             # Моковые данные услуг
│
├─ utils/
│  └─ formatMoney.ts          # Утилита форматирования цены
│
├─ styles/
│  └─ globals.scss            # Глобальные стили приложения
│
├─ App.tsx                    # Корневой компонент
└─ main.tsx                   # Точка входа приложения
```

## Стек

- React
- TypeScript
- SCSS Modules
- Состояние: React Context + useReducer

## Запуск проекта

```bash
npm install
npm run dev
```
