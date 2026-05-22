import ContactForm from "../../components/forms/ContactForm/ContactForm";
import PageContactBlock from "../../components/pageContact/PageContactBlock";
import { SITE } from "../../data/site";
import InfoPage from "../InfoPage/InfoPage";
import styles from "./deliveryPage.module.scss";

function DeliveryPage() {
  return (
    <InfoPage
      theme="delivery"
      title="Доставка по России"
      description="Безопасная перевозка сельхозтехники низкорамником с страхованием груза."
    >
      <p>
        Организуем доставку от площадки до вашего хозяйства. Маршрут, сроки и
        стоимость фиксируем до оплаты.
      </p>

      <h3>Как это работает</h3>
      <ul>
        <li>Подбор транспорта под габариты и массу техники</li>
        <li>Погрузка и крепление по регламенту</li>
        <li>Страхование на время перевозки</li>
        <li>Фото-отчёт при погрузке и выгрузке</li>
      </ul>

      <div className={styles.contactSection}>
        <PageContactBlock
          title="Контакты отдела доставки"
          hours={SITE.hours.delivery}
        />
        <div className={styles.formBlock}>
          <h3>Заявка на доставку</h3>
          <p className={styles.formHint}>
            Оставьте контакты и опишите маршрут — рассчитаем стоимость и сроки
            перевозки.
          </p>
          <ContactForm />
        </div>
      </div>
    </InfoPage>
  );
}

export default DeliveryPage;
