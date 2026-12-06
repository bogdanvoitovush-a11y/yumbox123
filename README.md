# Yumbox — React + Vite

Односторінковий сайт Yumbox за макетом Figma: hero-слайдер, каталог із 8 сетів,
кошик, знижка 10% від 1 000 грн і оформлення замовлення з виведенням масиву в консоль.

![Головна сторінка Yumbox](docs/preview-home.png)

## Що реалізовано

- **Верстка 1-в-1 з макетом**: header, hero, сітка 4×2, mobile-версія, кошик.
- **Swiper**: 3 слайди з однаковою hero-афішею, fade, стрілки, dots, клавіатура.
- **Контакти**: секція з email, телефоном і соцмережами (посилання з header).
- **Логотип**: `yum` — оранжевий, `box` — білий, квадратна рамка як у Figma.
- **Адаптивність**: desktop 1440, tablet 768, mobile 390/360.
- **Каталог**: 8 карток, ціна, стара ціна, кнопка «Добавити в кошик» (на desktop
  з’являється при наведенні, як у макеті; на mobile видима одразу).
- **Кошик**:
  - додавання / видалення товару;
  - `+` / `−` для кількості;
  - підрахунок кількості, суми, знижки та доставки;
  - збереження в `localStorage`;
  - порожній стан.
- **Знижка 10%** автоматично від **1 000 грн** (на суму товарів).
  Доставка — 50 ₴, самовивіз — 0 ₴.
- **Checkout**: форма з валідацією, доставка/самовивіз, підсумок, екран подяки.
  Після підтвердження замовлення виводиться **масивом** у консоль:

  ```js
  console.log(order);
  console.table(order);
  ```

  Формат елемента:

  ```js
  {
    id: 'set-21-classic',
    name: 'Yumbox 21 сет',
    variant: 'класичний',
    weight: 500,
    price: 799,
    quantity: 2,
    lineTotal: 1598
  }
  ```

- **Доступність**: skip-link, `aria-label`, focus trap у діалогах, закриття по
  `Escape`, блокування скролу, `aria-live` для кошика й тостів.
- **Тести** логіки кошика та форматування цін.

![Кошик Yumbox](docs/preview-cart.png)

### Контакти

![Контакти Yumbox](docs/preview-contacts.png)

### Мобільна версія

<img src="docs/preview-mobile.png" width="280" alt="Мобільна версія Yumbox" />

## Стек

- React 19 + Vite 8
- Swiper 14
- Montserrat локально через `@fontsource`
- CSS без UI-фреймворку
- Vitest

## Запуск на Windows 10 / VS Code

Потрібен Node.js **20.19+** (рекомендовано 22 LTS).

```powershell
cd yumbox
npm install
npm run dev
```

Відкрити `http://localhost:5173`.

У VS Code: **File → Open Folder… → папка `yumbox`** (там, де `package.json`).
Рекомендовані розширення — у `.vscode/extensions.json`.

```powershell
npm run build      # production-збірка
npm run preview    # перегляд production-збірки
npm test           # 7 unit-тестів логіки кошика
```

## Як замінити картинки

Усі зображення лежать у `public/images/`:

| Файл | Де використовується |
|---|---|
| `hero-figma-desktop.webp` | hero, desktop (усі 3 слайди) |
| `hero-figma-mobile.webp` | hero, mobile (усі 3 слайди) |
| `product-figma.webp` | картки товарів, desktop |
| `product-figma-mobile.webp` | картки товарів, mobile |
| `og-cover.jpg` | прев’ю для соцмереж |

Найпростіше — замінити файли з тими самими назвами. Якщо змінюєш назву або
формат, онови шлях у `src/data/products.js` (товари й hero) або в `index.html`
(og:image). Для hero краще використовувати PNG/WebP з прозорим фоном.

## Структура

```text
yumbox/
├─ public/images/        # фото
├─ src/
│  ├─ components/        # Header, HeroSlider, ProductCard, Contacts, CartDrawer, CheckoutModal…
│  ├─ context/           # CartContext + localStorage
│  ├─ data/products.js   # товари й hero-сети
│  ├─ hooks/useDialog.js # focus trap + scroll lock
│  ├─ styles/            # index.css, layout.css, cart.css
│  ├─ utils/cart.js      # підрахунки + тести
│  ├─ App.jsx
│  └─ main.jsx
├─ vercel.json
└─ vite.config.js
```

## Як перевірити логіку

1. Додай два сети — сума 1 598 грн, знижка 159,80 грн, доставка 50 грн,
   разом **1 488,20 грн**.
2. У кошику перевір `−` / `+` і видалення.
3. Натисни «Оформити», заповни ім’я, телефон, адресу, підтверди.
4. Відкрий **F12 → Console** — побачиш масив `order`.
5. Кошик очищується, на екрані з’являється номер замовлення.

## Деплой на Vercel

`vercel.json` налаштований: Vite, `npm run build`, output `dist`.

```powershell
npm install -g vercel
vercel login
cd yumbox
vercel --prod
```

Або імпортуй папку/репозиторій на [vercel.com/new](https://vercel.com/new) —
Framework Preset **Vite**.

## Примітки

- Дизайн-референс: [Ideil Frontend Test у Figma](https://www.figma.com/file/vrmkQVzB7pegTDdpXuQwGO/Ideil-Frontend-Test).
- Hero та фото товарів взяті з експорту макета; бренд Yumbox — з
  [yumbox.com.ua](https://yumbox.com.ua/). Це навчальний/тестовий проєкт.
- Дані кошика зберігаються лише в браузері, оплата не підключена.
