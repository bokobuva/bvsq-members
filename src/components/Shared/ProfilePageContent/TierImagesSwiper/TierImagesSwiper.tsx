import styles from './photosSwiper.module.css';
import { Swiper } from 'swiper/react';
import 'swiper/css';
import { EffectCards } from "swiper/modules";

interface TierImagesSwiperProps {
  children: JSX.Element
}

const TierImagesSwiper = ({ children }: TierImagesSwiperProps ) => {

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