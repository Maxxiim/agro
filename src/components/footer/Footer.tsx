import { NavLink } from "react-router-dom";
import { NAV_LINKS, SITE } from "../../data/site";
import { formatCopyrightYears } from "../../utils/format";
import styles from "./footer.module.scss";

function Footer() {
  const copyrightYears = formatCopyrightYears(SITE.foundedYear);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <p className={styles.brand}>{SITE.name}</p>
            <p className={styles.text}>{SITE.tagline}</p>
            <p className={styles.text}>{SITE.address}</p>
          </div>
          <div>
            <p className={styles.heading}>Навигация</p>
            <ul className={styles.links}>
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      isActive
                        ? `${styles.footerLink} ${styles.active}`
                        : styles.footerLink
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.heading}>Контакты</p>
            <ul className={styles.links}>
              <li>
                <a href={SITE.phoneHref} className={styles.footerLink}>
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={styles.footerLink}>
                  {SITE.email}
                </a>
              </li>
              <li className={styles.static}>{SITE.hours.sales}</li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>
            © {copyrightYears} {SITE.name}. Все права защищены.
          </p>
          <p className={styles.disclaimer}>
            Информация на сайте носит ознакомительный характер и не является
            публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
