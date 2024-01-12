import styles from './photosSwiper.module.css';
import { Swiper, SwiperProps } from 'swiper/react';
import 'swiper/css';
import { EffectCards } from "swiper/modules";
// const TierImagesSwiper: React.FC<SwiperProps> = ({ children }: JSX.Element[]) => {
const TierImagesSwiper = ({ children }: JSX.Element[]) => {

    return (
      <Swiper
          effect="cards"
          grabCursor={true}
          modules={[EffectCards]}
          className={styles.mySwiper}
          slidesPerView="auto"
          loop={true}
        >
            {children}
      </Swiper>
  )
}

export default TierImagesSwiper