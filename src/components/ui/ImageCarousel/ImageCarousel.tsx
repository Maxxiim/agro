import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./imageCarousel.module.scss";

const LazyImageCarouselSwiper = lazy(() => import("./ImageCarouselSwiper"));

interface ImageCarouselProps {
  title: string;
  labels: string[];
  to?: string;
  variant?: "card" | "gallery";
  deferSwiper?: boolean;
}

const CAROUSEL_CLASS = {
  card: `${styles.carousel} ${styles.card}`,
  gallery: `${styles.carousel} ${styles.gallery}`,
} as const;

const PLACEHOLDER_SHADES = [
  styles.shade0,
  styles.shade1,
  styles.shade2,
  styles.shade3,
  styles.shade4,
] as const;

interface PlaceholderSlideProps {
  title: string;
  label: string;
  shadeIndex: number;
}

function PlaceholderSlide({ title, label, shadeIndex }: PlaceholderSlideProps) {
  const shadeClass = PLACEHOLDER_SHADES[shadeIndex % PLACEHOLDER_SHADES.length];

  return (
    <div
      className={`${styles.placeholder} ${shadeClass}`}
      role="img"
      aria-label={`${title} — ${label}`}
    >
      <span className={styles.placeholderTitle}>{title}</span>
      <span className={styles.placeholderLabel}>{label}</span>
    </div>
  );
}

function ImageCarousel({
  title,
  labels,
  to,
  variant = "card",
  deferSwiper = false,
}: ImageCarouselProps) {
  const slides = labels.length > 0 ? labels : ["фото"];
  const hasMultiple = slides.length > 1;
  const [swiperReady, setSwiperReady] = useState(!deferSwiper);

  useEffect(() => {
    if (!deferSwiper || !hasMultiple) return;

    const enableSwiper = () => setSwiperReady(true);

    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(enableSwiper, { timeout: 2000 });
      return () => cancelIdleCallback(id);
    }

    const timer = setTimeout(enableSwiper, 300);
    return () => clearTimeout(timer);
  }, [deferSwiper, hasMultiple]);

  const renderSlide = (label: string, index: number) => {
    const slide = (
      <PlaceholderSlide
        title={title}
        label={label}
        shadeIndex={index}
      />
    );
    if (to) {
      return (
        <Link to={to} className={styles.slideLink}>
          {slide}
        </Link>
      );
    }
    return slide;
  };

  const frameClass = CAROUSEL_CLASS[variant];
  const firstSlide = renderSlide(slides[0], 0);

  if (!hasMultiple) {
    return <div className={frameClass}>{firstSlide}</div>;
  }

  if (!swiperReady) {
    return <div className={frameClass}>{firstSlide}</div>;
  }

  return (
    <div className={frameClass}>
      <Suspense fallback={firstSlide}>
        <LazyImageCarouselSwiper
          variant={variant}
          slides={slides}
          renderSlide={renderSlide}
        />
      </Suspense>
    </div>
  );
}

export default ImageCarousel;
