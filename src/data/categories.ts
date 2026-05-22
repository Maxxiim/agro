import type { EquipmentCategory } from "../types/equipment";

export interface CategoryMeta {
  id: EquipmentCategory;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "tractors",
    label: "Тракторы",
    description: "Колёсные и гусеничные машины для полевых работ",
  },
  {
    id: "combines",
    label: "Комбайны",
    description: "Зерноуборочная и кормоуборочная техника",
  },
  {
    id: "seeders",
    label: "Сеялки",
    description: "Посевной комплекс для точного высева",
  },
  {
    id: "sprayers",
    label: "Опрыскиватели",
    description: "Самоходная и прицепная защита растений",
  },
  {
    id: "forage",
    label: "Кормозаготовка",
    description: "Косилки, пресс-подборщики, грабли",
  },
  {
    id: "implements",
    label: "Навесное",
    description: "Плуги, культиваторы, дисковые бороны",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<EquipmentCategory, CategoryMeta>;
