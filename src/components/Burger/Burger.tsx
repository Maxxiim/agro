import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../../data/site";
import Nav from "../nav/Nav";
import Button from "../ui/Button/Button";
import styles from "./burger.module.scss";

interface BurgerProps {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
}

function Burger({ menuOpen, onMenuOpenChange }: BurgerProps) {
  const location = useLocation();

  const closeMenu = () => onMenuOpenChange(false);

  useEffect(() => {
    onMenuOpenChange(false);
  }, [location.pathname, onMenuOpenChange]);

  return (
    <>
      <button
        type="button"
        className={styles.burger}
        aria-expanded={menuOpen}
        aria-label="Меню"
        onClick={() => onMenuOpenChange(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <div className={styles.menu}>
          <div className={styles.contacts}>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a
              href={SITE.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              title={SITE.address}
            >
              {SITE.showroom.line1} {SITE.showroom.line2}
            </a>
          </div>
          <Nav layout="column" onNavigate={closeMenu} />
          <Button to="/contact" fullWidth onClick={closeMenu}>
            Связаться
          </Button>
        </div>
      )}
    </>
  );
}

export default Burger;
