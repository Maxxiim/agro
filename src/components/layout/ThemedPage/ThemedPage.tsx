import type { ReactNode } from "react";
import { SITE, type PageTheme } from "../../../data/site";
import { pageBackgroundImage } from "../../../styles/pageBackground";
import styles from "./themedPage.module.scss";

interface ThemedPageProps {
  theme: PageTheme;
  title: string;
  description: string;
  children: ReactNode;
  contentWidth?: "narrow" | "full";
}

const CONTENT_CLASS = {
  narrow: "container container--narrow",
  full: "container",
} as const;

function ThemedPage({
  theme,
  title,
  description,
  children,
  contentWidth = "narrow",
}: ThemedPageProps) {
  return (
    <div
      className={styles.page}
      style={{ backgroundImage: pageBackgroundImage(SITE.images[theme]) }}
    >
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroSubtitle}>{description}</p>
        </div>
      </header>

      <div className={styles.body}>
        <div className={CONTENT_CLASS[contentWidth]}>
          <div className={styles.panel}>{children}</div>
        </div>
      </div>
    </div>
  );
}

export default ThemedPage;
