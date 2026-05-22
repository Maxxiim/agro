import { Link } from "react-router-dom";
import type { Equipment } from "../../../types/equipment";
import { CATEGORY_MAP } from "../../../data/categories";
import ImageCarousel from "../../ui/ImageCarousel/ImageCarousel";
import {
  formatHours,
  formatPrice,
  conditionLabel,
} from "../../../utils/format";
import styles from "./equipmentCard.module.scss";

interface EquipmentCardProps {
  item: Equipment;
  deferCarousel?: boolean;
}

function EquipmentCard({ item, deferCarousel = false }: EquipmentCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <ImageCarousel
          title={item.title}
          labels={item.imageLabels}
          to={`/catalog/${item.slug}`}
          variant="card"
          deferSwiper={deferCarousel}
        />
        <span className={styles.badge}>{conditionLabel(item.condition)}</span>
      </div>
      <div className={styles.body}>
        <span className={styles.category}>
          {CATEGORY_MAP[item.category].label}
        </span>
        <h3 className={styles.title}>
          <Link to={`/catalog/${item.slug}`}>{item.title}</Link>
        </h3>
        <ul className={styles.meta}>
          <li>Год: {item.year}</li>
          <li>Наработка: {formatHours(item.hours)}</li>
          <li>{item.brand}</li>
        </ul>
        <p className={styles.price}>{formatPrice(item.price)}</p>
        <Link to={`/catalog/${item.slug}`} className={styles.more}>
          Подробнее
        </Link>
      </div>
    </article>
  );
}

export default EquipmentCard;
