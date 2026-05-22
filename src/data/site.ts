export const SITE = {
  name: "Сельхозтехника",
  foundedYear: 2026,
  tagline: "Сельхозтехника с проверкой и доставкой",
  phone: "+1 (123) 456-78-90",
  phoneHref: "tel:+1234567890",
  email: "test@mail.ru",
  address: "г. Москва, ул. Ленина, 3",
  showroom: {
    line1: "Посетите нас",
    line2: "Сельхозтехника",
  },
  mapHref: "https://maps.app.goo.gl/MeWryVqLXfqq173J8",
  hours: {
    sales: "Пн–Пт: 9:00–18:00, Сб: 10:00–15:00",
    service: "Пн–Пт: 8:00–17:00",
    delivery: "Пн–Пт: 9:00–18:00, Сб: 10:00–15:00",
  },
  images: {
    home: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=75",
    catalog:
      "https://images.unsplash.com/photo-1595855975065-651aeb04e258?w=1200&q=75",
    service:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=75",
    delivery:
      "https://ngdostavka.com/wp-content/themes/negabarit/images/pages/selhoz/gal-6.jpg",
    guarantee:
      "https://www.agroinvestor.ru/upload/iblock/8ce/8ce1d288229876d0a9c5a237287502cb.png",
    about:
      "https://vestnikapk.ru/upload/iblock/a4f/a4fd1f25ee5d121dee71007c80711abb.jpg",
    contact:
      "https://images.unsplash.com/photo-1416879595882-3373a0488b5b?w=1200&q=75",
  },
} as const;

export type PageTheme = keyof typeof SITE.images;

export const NAV_LINKS = [
  { to: "/catalog", label: "Каталог" },
  { to: "/service", label: "Сервис" },
  { to: "/delivery", label: "Доставка" },
  { to: "/guarantee", label: "Гарантия" },
  { to: "/about", label: "О компании" },
  { to: "/contact", label: "Контакты" },
] as const;
