import type { ReactNode } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import styles from "./imageCarousel.module.scss";

interface ImageCarouselSwiperProps {
  variant: "card" | "gallery";
  slides: string[];
  renderSlide: (label: string, index: number) => ReactNode;
}

function ImageCarouselSwiper({
  variant,
  slides,
  renderSlide,
}: ImageCarouselSwiperProps) {
  const isGallery = variant === "gallery";

  return (
    <Swiper
      modules={[Pagination]}
      pagination={isGallery ? { type: "fraction" } : { clickable: true }}
      loop={isGallery}
      grabCursor={isGallery}
      className={styles.swiper}
    >
      {slides.map((label, index) => (
        <SwiperSlide key={`${label}-${index}`}>
          {renderSlide(label, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ImageCarouselSwiper;
