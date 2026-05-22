import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CATEGORY_MAP } from "../../data/categories";
import { getEquipmentBySlug, getSimilarEquipment } from "../../data/equipment";
import { SITE } from "../../data/site";
import EquipmentCard from "../../components/equipment/EquipmentCard/EquipmentCard";
import ImageCarousel from "../../components/ui/ImageCarousel/ImageCarousel";
import RequestForm from "../../components/forms/RequestForm/RequestForm";
import Button from "../../components/ui/Button/Button";
import {
  conditionLabel,
  formatHours,
  formatPrice,
} from "../../utils/format";

import styles from "./productPage.module.scss";

const DETAIL_TABS = [
  { id: "description", label: "Описание" },
  { id: "specs", label: "Характеристики" },
] as const;

type DetailTab = (typeof DETAIL_TABS)[number]["id"];

function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getEquipmentBySlug(slug) : undefined;
  const [activeTab, setActiveTab] = useState<DetailTab>("description");

  if (!item) {
    return (
      <div className="container">
        <div className={styles.notFound}>
          <h1>Техника не найдена</h1>
          <Button to="/catalog">Вернуться в каталог</Button>
        </div>
      </div>
    );
  }

  const similar = getSimilarEquipment(item);

  return (
    <article className={styles.page}>
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/catalog">Каталог</Link>
            <span>/</span>
            <span>{item.title}</span>
          </nav>

          <div className={styles.top}>
            <div className={styles.gallery}>
              <ImageCarousel
                title={item.title}
                labels={item.imageLabels}
                variant="gallery"
              />
            </div>

            <div className={styles.summary}>
              <span className={styles.category}>
                {CATEGORY_MAP[item.category].label}
              </span>
              <h1>{item.title}</h1>
              <p className={styles.price}>{formatPrice(item.price)}</p>
              <ul className={styles.quickFacts}>
                <li>
                  <span>Состояние</span>
                  <strong>{conditionLabel(item.condition)}</strong>
                </li>
                <li>
                  <span>Год</span>
                  <strong>{item.year}</strong>
                </li>
                <li>
                  <span>Наработка</span>
                  <strong>{formatHours(item.hours)}</strong>
                </li>
                <li>
                  <span>Бренд</span>
                  <strong>{item.brand}</strong>
                </li>
              </ul>
              <p className={styles.short}>{item.shortDescription}</p>
              <div className={styles.ctaRow}>
                <a href={SITE.phoneHref} className={styles.phoneBtn}>
                  Позвонить
                </a>
                <Button to="/contact" variant="outline">
                  Написать
                </Button>
              </div>
            </div>
          </div>

          <div className={styles.details}>
            <section className={styles.infoSection}>
              <div
                className={styles.tabs}
                role="tablist"
                aria-label="Информация о технике"
              >
                {DETAIL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls={`panel-${tab.id}`}
                    className={
                      activeTab === tab.id ? styles.tabActive : styles.tab
                    }
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div
                id="panel-description"
                role="tabpanel"
                aria-labelledby="tab-description"
                hidden={activeTab !== "description"}
                className={styles.tabPanel}
              >
                <p>{item.description}</p>
              </div>

              <div
                id="panel-specs"
                role="tabpanel"
                aria-labelledby="tab-specs"
                hidden={activeTab !== "specs"}
                className={styles.tabPanel}
              >
                <table className={styles.specs}>
                  <tbody>
                    {item.specs.map((s) => (
                      <tr key={s.label}>
                        <th>{s.label}</th>
                        <td>{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <aside className={styles.formBox}>
              <h2>Заявка на технику</h2>
              <RequestForm equipmentTitle={item.title} />
            </aside>
          </div>

          {similar.length > 0 && (
            <section className={styles.similar}>
              <h2>Похожая техника</h2>
              <div className={styles.similarGrid}>
                {similar.map((s) => (
                  <EquipmentCard key={s.id} item={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
  );
}

export default ProductPage;
