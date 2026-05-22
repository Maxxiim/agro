import { Link } from "react-router-dom";

import { CATEGORIES } from "../../data/categories";
import { getFeaturedEquipment } from "../../data/equipment";
import { HOME_PAGE } from "../../data/home";
import { SITE } from "../../data/site";
import { pageBackgroundImage } from "../../styles/pageBackground";
import EquipmentCard from "../../components/equipment/EquipmentCard/EquipmentCard";
import ContactForm from "../../components/forms/ContactForm/ContactForm";
import Button from "../../components/ui/Button/Button";
import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";
import styles from "./homePage.module.scss";

function HomePage() {
  const featured = getFeaturedEquipment();

  const {
    hero,
    promo,
    featured: featuredSection,
    categories,
    about,
    contact,
  } = HOME_PAGE;

  return (
    <div
      className={styles.page}
      style={{ backgroundImage: pageBackgroundImage(SITE.images.home) }}
    >
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroPanel}>
            <h1>
              {hero.title} <span>{hero.titleHighlight}</span>
            </h1>
            <p>{hero.description}</p>
            <div className={styles.heroCta}>
              <Button to={hero.primaryCta.to} size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button to={hero.secondaryCta.to} variant="outline" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </div>
            <ul className={styles.heroStats}>
              {hero.stats.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.promo}>
        <div className="container">
          <div className={styles.promoGrid}>
            {promo.map((item) => (
              <article key={item.to} className={styles.promoCard}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <Link to={item.to}>{item.cta} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <SectionTitle
            eyebrow={featuredSection.eyebrow}
            title={featuredSection.title}
            subtitle={featuredSection.subtitle}
          />
          <div className={styles.featuredGrid}>
            {featured.map((item) => (
              <EquipmentCard key={item.id} item={item} deferCarousel />
            ))}
          </div>
          <div className={styles.centerCta}>
            <Button to="/catalog" variant="secondary">
              {featuredSection.catalogCta}
            </Button>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.categories}`}>
        <div className="container">
          <SectionTitle
            title={categories.title}
            subtitle={categories.subtitle}
            align="center"
          />
          <div className={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.id}`}
                className={styles.categoryCard}
              >
                <h3>{cat.label}</h3>
                <p>{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div>
              <SectionTitle
                eyebrow={about.eyebrow}
                title={about.title}
                subtitle={about.subtitle}
              />
              <p className={styles.aboutText}>{about.text}</p>
              <Button to={about.cta.to}>{about.cta.label}</Button>
            </div>
            <ul className={styles.benefits}>
              {about.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className="container">
          <div className={styles.contactGrid}>
            <div>
              <SectionTitle title={contact.title} subtitle={contact.subtitle} />
              <ul className={styles.contactList}>
                <li>
                  <a href={SITE.phoneHref}>{SITE.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>{SITE.address}</li>
              </ul>
            </div>
            <div className={styles.contactForm}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
