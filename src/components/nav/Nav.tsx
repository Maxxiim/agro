import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../data/site";
import styles from "./nav.module.scss";

interface NavProps {
  onNavigate?: () => void;
  layout?: "row" | "column";
}

const NAV_CLASS = {
  row: styles.nav,
  column: `${styles.nav} ${styles.column}`,
} as const;

function Nav({ onNavigate, layout = "row" }: NavProps) {
  return (
    <nav className={NAV_CLASS[layout]} aria-label="Основное меню">
      <ul>
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              onClick={onNavigate}
            >
              <span className={styles.label}>{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
