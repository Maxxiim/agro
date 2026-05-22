import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../data/site";
import Nav from "../nav/Nav";
import Burger from "../Burger/Burger";
import styles from "./header.module.scss";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link
            to="/"
            className={styles.logo}
            onClick={() => setMenuOpen(false)}
          >
            {SITE.name}
          </Link>
          <a href={SITE.phoneHref} className={styles.phone}>
            {SITE.phone}
          </a>
        </div>

        <div className={styles.desktopNav}>
          <Nav />
        </div>

        <a
          href={SITE.mapHref}
          className={styles.showroom}
          target="_blank"
          rel="noopener noreferrer"
          title={SITE.address}
        >
          <span className={styles.showroomLine1}>{SITE.showroom.line1}</span>
          <span className={styles.showroomLine2}>{SITE.showroom.line2}</span>
        </a>

        <Burger menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />
      </div>
    </header>
  );
}

export default Header;
