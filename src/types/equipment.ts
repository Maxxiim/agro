export type EquipmentCondition = "new" | "used" | "refurbished";

export type EquipmentCategory =
  | "tractors"
  | "combines"
  | "seeders"
  | "sprayers"
  | "forage"
  | "implements";

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface Equipment {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: EquipmentCategory;
  price: number;
  year: number;
  hours: number;
  condition: EquipmentCondition;
  featured?: boolean;
  shortDescription: string;
  description: string;
  specs: EquipmentSpec[];
  imageLabels: string[];
}

export type SortOption =
  | "price-asc"
  | "price-desc"
  | "year-desc"
  | "hours-asc"
  | "title-asc";

export interface CatalogFilters {
  category?: EquipmentCategory | "";
  brand?: string;
  condition?: EquipmentCondition | "";
  priceMin?: number;
  priceMax?: number;
  yearMin?: number;
  search?: string;
  sort: SortOption;
}
