import type { CatalogFilters, Equipment, SortOption } from "../types/equipment";
import { EQUIPMENT } from "../data/equipment";

function compare(a: Equipment, b: Equipment, sort: SortOption): number {
  switch (sort) {
    case "price-asc":
      return a.price - b.price;
    case "price-desc":
      return b.price - a.price;
    case "year-desc":
      return b.year - a.year;
    case "hours-asc":
      return a.hours - b.hours;
    case "title-asc":
      return a.title.localeCompare(b.title, "ru");
    default:
      return 0;
  }
}

export function filterEquipment(
  items: Equipment[],
  filters: CatalogFilters,
): Equipment[] {
  const search = filters.search?.trim().toLowerCase();

  return items
    .filter((item) => {
      if (filters.category && item.category !== filters.category) return false;
      if (filters.brand && item.brand !== filters.brand) return false;
      if (filters.condition && item.condition !== filters.condition)
        return false;
      if (filters.priceMin != null && item.price < filters.priceMin)
        return false;
      if (filters.priceMax != null && item.price > filters.priceMax)
        return false;
      if (filters.yearMin != null && item.year < filters.yearMin) return false;
      if (search) {
        const haystack =
          `${item.title} ${item.brand} ${item.shortDescription}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    })
    .sort((a, b) => compare(a, b, filters.sort));
}

export function parseCatalogFilters(
  params: URLSearchParams,
): CatalogFilters {
  const num = (key: string) => {
    const v = params.get(key);
    return v ? Number(v) : undefined;
  };

  return {
    category: (params.get("category") as CatalogFilters["category"]) || "",
    brand: params.get("brand") || "",
    condition: (params.get("condition") as CatalogFilters["condition"]) || "",
    priceMin: num("priceMin"),
    priceMax: num("priceMax"),
    yearMin: num("yearMin"),
    search: params.get("q") || "",
    sort: (params.get("sort") as SortOption) || "year-desc",
  };
}

export function filtersToSearchParams(filters: CatalogFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (filters.category) p.set("category", filters.category);
  if (filters.brand) p.set("brand", filters.brand);
  if (filters.condition) p.set("condition", filters.condition);
  if (filters.priceMin != null) p.set("priceMin", String(filters.priceMin));
  if (filters.priceMax != null) p.set("priceMax", String(filters.priceMax));
  if (filters.yearMin != null) p.set("yearMin", String(filters.yearMin));
  if (filters.search) p.set("q", filters.search);
  if (filters.sort !== "year-desc") p.set("sort", filters.sort);
  return p;
}

export function getFilteredCatalog(filters: CatalogFilters): Equipment[] {
  return filterEquipment(EQUIPMENT, filters);
}
