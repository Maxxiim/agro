import { SITE } from "../../data/site";
import styles from "./pageContact.module.scss";

interface PageContactBlockProps {
  title: string;
  hours: string;
  showEmail?: boolean;
}

function PageContactBlock({
  title,
  hours,
  showEmail,
}: PageContactBlockProps) {
  const withEmail = showEmail !== false;

  return (
    <div className={styles.contactBox}>
      <h3>{title}</h3>
      <dl className={styles.contactList}>
        <div>
          <dt>Телефон</dt>
          <dd>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </dd>
        </div>
        <div>
          <dt>Часы работы</dt>
          <dd>{hours}</dd>
        </div>
        {withEmail && (
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </dd>
          </div>
        )}
        <div>
          <dt>Адрес</dt>
          <dd>{SITE.address}</dd>
        </div>
      </dl>
    </div>
  );
}

export default PageContactBlock;
