import ContactForm from "../../components/forms/ContactForm/ContactForm";
import ThemedPage from "../../components/layout/ThemedPage/ThemedPage";
import { SITE } from "../../data/site";
import styles from "./contactPage.module.scss";

function ContactPage() {
  return (
    <ThemedPage
      theme="contact"
      title="Контакты"
      description="Звоните, пишите или оставьте заявку - ответим в рабочее время."
      contentWidth="full"
    >
      <div className={styles.grid}>
        <div className={styles.info}>
          <div className={styles.card}>
            <h3>Телефон</h3>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </div>
          <div className={styles.card}>
            <h3>Email</h3>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className={styles.card}>
            <h3>Адрес</h3>
            <p>{SITE.address}</p>
          </div>
          <div className={styles.card}>
            <h3>Часы работы</h3>
            <p>Отдел продаж: {SITE.hours.sales}</p>
            <p>Сервис: {SITE.hours.service}</p>
          </div>
        </div>
        <div className={styles.form}>
          <h2>Форма связи</h2>
          <ContactForm />
        </div>
      </div>
    </ThemedPage>
  );
}

export default ContactPage;
