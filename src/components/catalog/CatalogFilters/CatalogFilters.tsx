import type { CatalogFilters } from "../../../types/equipment";
import { CATEGORIES } from "../../../data/categories";
import { BRANDS } from "../../../data/equipment";
import styles from "./catalogFilters.module.scss";

interface CatalogFiltersProps {
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onReset: () => void;
  total: number;
}

const SORT_OPTIONS = [
  { value: "year-desc", label: "Сначала новые" },
  { value: "price-asc", label: "Цена ↑" },
  { value: "price-desc", label: "Цена ↓" },
  { value: "hours-asc", label: "Меньше наработка" },
  { value: "title-asc", label: "По названию" },
] as const;

function CatalogFiltersPanel({
  filters,
  onChange,
  onReset,
  total,
}: CatalogFiltersProps) {
  return (
    <aside className={styles.panel} aria-label="Фильтры каталога">
      <div className={styles.head}>
        <h2>Фильтры</h2>
        <span className={styles.count}>{total} ед.</span>
      </div>

      <div className={styles.field}>
        <label htmlFor="search">Поиск</label>
        <input
          id="search"
          type="search"
          placeholder="Марка, модель…"
          value={filters.search ?? ""}
          onChange={(e) => onChange({ search: e.target.value })}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="category">Категория</label>
        <select
          id="category"
          value={filters.category ?? ""}
          onChange={(e) =>
            onChange({
              category: e.target.value as CatalogFilters["category"],
            })
          }
        >
          <option value="">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="brand">Бренд</label>
        <select
          id="brand"
          value={filters.brand ?? ""}
          onChange={(e) => onChange({ brand: e.target.value })}
        >
          <option value="">Все бренды</option>
          {BRANDS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="condition">Состояние</label>
        <select
          id="condition"
          value={filters.condition ?? ""}
          onChange={(e) =>
            onChange({
              condition: e.target.value as CatalogFilters["condition"],
            })
          }
        >
          <option value="">Любое</option>
          <option value="new">Новая</option>
          <option value="used">Б/у</option>
          <option value="refurbished">Восстановленная</option>
        </select>
      </div>

      <div className={styles.priceGroup}>
        <div className={styles.field}>
          <label htmlFor="priceMin">Цена от, ₽</label>
          <input
            id="priceMin"
            type="number"
            min={0}
            step={100000}
            value={filters.priceMin ?? ""}
            onChange={(e) =>
              onChange({
                priceMin: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="priceMax">Цена до, ₽</label>
          <input
            id="priceMax"
            type="number"
            min={0}
            step={100000}
            value={filters.priceMax ?? ""}
            onChange={(e) =>
              onChange({
                priceMax: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="yearMin">Год от</label>
        <input
          id="yearMin"
          type="number"
          min={1990}
          max={2030}
          value={filters.yearMin ?? ""}
          onChange={(e) =>
            onChange({
              yearMin: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="sort">Сортировка</label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) =>
            onChange({ sort: e.target.value as CatalogFilters["sort"] })
          }
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className={styles.reset} onClick={onReset}>
        Сбросить фильтры
      </button>
    </aside>
  );
}

export default CatalogFiltersPanel;
