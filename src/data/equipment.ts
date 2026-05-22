import type { Equipment } from "../types/equipment";

export const EQUIPMENT: Equipment[] = [
  {
    id: "1",
    slug: "john-deere-8r-410",
    title: "John Deere 8R 410",
    brand: "John Deere",
    category: "tractors",
    price: 18_900_000,
    year: 2023,
    hours: 890,
    condition: "used",
    featured: true,
    shortDescription: "Флагманский колёсный трактор с AutoTrac и полным ТО.",
    description:
      "Мощный колёсный трактор для крупных хозяйств. Прошёл полную диагностику, заменены фильтры и масла. Комплектация: GPS-навигация, климат-контроль, фронтальная гидравлика.",
    specs: [
      { label: "Мощность", value: "410 л.с." },
      { label: "Привод", value: "Полный" },
      { label: "Кабина", value: "CommandView III" },
      { label: "Вес", value: "14 200 кг" },
    ],
    imageLabels: ["вид спереди", "сбоку", "кабина", "задний вид"],
  },
  {
    id: "2",
    slug: "case-ih-magnum-340",
    title: "Case IH Magnum 340",
    brand: "Case IH",
    category: "tractors",
    price: 14_500_000,
    year: 2022,
    hours: 1_240,
    condition: "used",
    featured: true,
    shortDescription: "Надёжная машина для интенсивных смен в поле.",
    description:
      "Трактор в отличном техническом состоянии. Подходит для пахоты, посева и транспортировки. Доступна лизинговая программа.",
    specs: [
      { label: "Мощность", value: "340 л.с." },
      { label: "Трансмиссия", value: "PowerDrive" },
      { label: "Подъёмная сила", value: "9 500 кг" },
    ],
    imageLabels: ["общий вид", "мост", "кабина", "двигатель"],
  },
  {
    id: "3",
    slug: "claas-lexion-8800",
    title: "Claas Lexion 8800",
    brand: "Claas",
    category: "combines",
    price: 42_000_000,
    year: 2024,
    hours: 320,
    condition: "used",
    featured: true,
    shortDescription: "Высокопроизводительный зерноуборочный комбайн.",
    description:
      "Комбайн с низкой потерей урожая и интеллектуальной системой обмолота. Жатка 9 м в комплекте, сервисная история полная.",
    specs: [
      { label: "Бункер", value: "15 000 л" },
      { label: "Мощность", value: "790 л.с." },
      { label: "Жатка", value: "9 м" },
    ],
    imageLabels: ["в поле", "жатка", "бункер", "кабина", "деталь"],
  },
  {
    id: "4",
    slug: "rostselmash-torum-785",
    title: "Ростсельмаш Торум 785",
    brand: "Ростсельмаш",
    category: "combines",
    price: 28_900_000,
    year: 2023,
    hours: 610,
    condition: "used",
    featured: true,
    shortDescription: "Российский комбайн с адаптацией под региональные культуры.",
    description:
      "Оптимален для крупных массивов пшеницы и подсолнечника. Усиленный молотильный аппарат, экономичный расход топлива.",
    specs: [
      { label: "Бункер", value: "13 000 л" },
      { label: "Мощность", value: "780 л.с." },
      { label: "Привод", value: "Полный" },
    ],
    imageLabels: ["общий вид", "молотилка", "ходовая", "кабина"],
  },
  {
    id: "5",
    slug: "amazone-condor-12001",
    title: "Amazone Condor 12001",
    brand: "Amazone",
    category: "seeders",
    price: 6_750_000,
    year: 2021,
    hours: 980,
    condition: "used",
    shortDescription: "Пневматическая сеялка с точным дозированием.",
    description:
      "Сеялка для широкого спектра культур. Электронный контроль высева, секционное отключение рядов.",
    specs: [
      { label: "Рабочая ширина", value: "12 м" },
      { label: "Бункер", value: "5 800 л" },
      { label: "Ряды", value: "48" },
    ],
    imageLabels: ["транспорт", "бункер", "сошники", "рабочая позиция"],
  },
  {
    id: "6",
    slug: "horsch-pronto-6-dc",
    title: "Horsch Pronto 6 DC",
    brand: "Horsch",
    category: "seeders",
    price: 4_200_000,
    year: 2024,
    hours: 150,
    condition: "used",
    featured: true,
    shortDescription: "Комбинированный посевной комплекс.",
    description:
      "Минимальный пробег, идеален для раннего посева. Дисковые сошники, система прикатывания.",
    specs: [
      { label: "Ширина", value: "6 м" },
      { label: "Ёмкость", value: "3 500 л" },
    ],
    imageLabels: ["вид сбоку", "посев", "узел", "транспорт"],
  },
  {
    id: "7",
    slug: "rogator-rg1100",
    title: "RoGator RG1100",
    brand: "RoGator",
    category: "sprayers",
    price: 11_300_000,
    year: 2022,
    hours: 720,
    condition: "used",
    shortDescription: "Самоходный опрыскиватель с шарнирной рамой.",
    description:
      "Стабильная работа на склонах, точное внесение СЗР. Бак 4 500 л, штанга 36 м.",
    specs: [
      { label: "Бак", value: "4 500 л" },
      { label: "Штанга", value: "36 м" },
      { label: "Привод", value: "Полный" },
    ],
    imageLabels: ["штанга", "бак", "общий вид", "кабина"],
  },
  {
    id: "8",
    slug: "new-holland-t7-270",
    title: "New Holland T7.270",
    brand: "New Holland",
    category: "tractors",
    price: 9_800_000,
    year: 2020,
    hours: 2_100,
    condition: "used",
    shortDescription: "Универсальный трактор средней мощности.",
    description:
      "Подходит для животноводческих и полевых задач. Регулярное ТО у официального дилера.",
    specs: [
      { label: "Мощность", value: "270 л.с." },
      { label: "Гидравлика", value: "140 л/мин" },
    ],
    imageLabels: ["спереди", "сзади", "гидравлика", "кабина"],
  },
  {
    id: "9",
    slug: "krone-big-pack-1290",
    title: "Krone Big Pack 1290 HDP",
    brand: "Krone",
    category: "forage",
    price: 5_600_000,
    year: 2023,
    hours: 410,
    condition: "used",
    shortDescription: "Пресс-подборщик высокой плотности тюков.",
    description:
      "Стабильная формовка тюка, низкие потери корма. Готов к сезону кормозаготовки.",
    specs: [
      { label: "Тюк", value: "120×130 см" },
      { label: "Подача", value: "Роторная" },
    ],
    imageLabels: ["тюк", "рабочая зона", "транспорт", "деталь"],
  },
  {
    id: "10",
    slug: "kuhn-hr-6040",
    title: "Kuhn HR 6040",
    brand: "Kuhn",
    category: "forage",
    price: 1_850_000,
    year: 2022,
    hours: 560,
    condition: "used",
    shortDescription: "Роторная косилка-измельчитель.",
    description:
      "Равномерный срез, защита от камней. Подходит для кукурузы и многолетних трав.",
    specs: [
      { label: "Ширина", value: "6 м" },
      { label: "Роторы", value: "14" },
    ],
    imageLabels: ["складирование", "поле", "ротор", "транспорт"],
  },
  {
    id: "11",
    slug: "lemken-rubin-12",
    title: "Lemken Rubin 12",
    brand: "Lemken",
    category: "implements",
    price: 2_400_000,
    year: 2021,
    hours: 0,
    condition: "refurbished",
    shortDescription: "Дисковая борона после полного восстановления.",
    description:
      "Новые диски и подшипники, готова к работе без вложений. Идеальна для закрытия влаги.",
    specs: [
      { label: "Ширина", value: "6,2 м" },
      { label: "Диски", value: "48 шт." },
    ],
    imageLabels: ["рабочая", "транспорт", "диски", "сцепка"],
  },
  {
    id: "12",
    slug: "fendt-1050-vario",
    title: "Fendt 1050 Vario",
    brand: "Fendt",
    category: "tractors",
    price: 52_000_000,
    year: 2024,
    hours: 95,
    condition: "new",
    shortDescription: "Премиальный трактор с VarioDrive.",
    description:
      "Практически новая машина с заводской гарантией. Максимальная тяга и комфорт оператора.",
    specs: [
      { label: "Мощность", value: "517 л.с." },
      { label: "Трансмиссия", value: "Vario" },
      { label: "Гарантия", value: "24 мес." },
    ],
    imageLabels: ["премиум", "кабина", "сзади", "двигатель", "деталь"],
  },
];

export const BRANDS = [...new Set(EQUIPMENT.map((e) => e.brand))].sort();

export function getEquipmentBySlug(slug: string): Equipment | undefined {
  return EQUIPMENT.find((e) => e.slug === slug);
}

export function getFeaturedEquipment(): Equipment[] {
  return EQUIPMENT.filter((e) => e.featured).slice(0, 4);
}

export function getSimilarEquipment(item: Equipment, limit = 4): Equipment[] {
  return EQUIPMENT.filter(
    (e) => e.category === item.category && e.id !== item.id,
  ).slice(0, limit);
}
