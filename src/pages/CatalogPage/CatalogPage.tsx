import { useSearchParams } from "react-router-dom";
import CatalogFiltersPanel from "../../components/catalog/CatalogFilters/CatalogFilters";
import EquipmentCard from "../../components/equipment/EquipmentCard/EquipmentCard";
import { SITE } from "../../data/site";
import { pageBackgroundImage } from "../../styles/pageBackground";
import type { CatalogFilters } from "../../types/equipment";
import {
  filtersToSearchParams,
  getFilteredCatalog,
  parseCatalogFilters,
} from "../../utils/catalog";
import styles from "./catalogPage.module.scss";

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseCatalogFilters(searchParams);
  const items = getFilteredCatalog(filters);

  const updateFilters = (patch: Partial<CatalogFilters>) => {
    const next = { ...filters, ...patch };
    setSearchParams(filtersToSearchParams(next), { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <div
      className={styles.page}
      style={{ backgroundImage: pageBackgroundImage(SITE.images.catalog) }}
    >
      <header className={styles.hero}>
        <div className="container">
          <span className={styles.eyebrow}>Каталог</span>
          <h1 className={styles.heroTitle}>Техника в наличии</h1>
          <p className={styles.heroSubtitle}>
            Фильтры по категории, бренду, цене и году выпуска — подберите машину
            под ваше хозяйство.
          </p>
        </div>
      </header>

      <div className={styles.body}>
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.sidebar}>
              <CatalogFiltersPanel
                filters={filters}
                onChange={updateFilters}
                onReset={resetFilters}
                total={items.length}
              />
            </div>
            <div className={styles.results}>
              {items.length === 0 ? (
                <div className={styles.empty}>
                  <p>По выбранным фильтрам ничего не найдено.</p>
                  <button type="button" onClick={resetFilters}>
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <div className={styles.grid}>
                  {items.map((item) => (
                    <EquipmentCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;
