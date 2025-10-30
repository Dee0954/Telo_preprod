import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

Swiper.use([Navigation]);

export function initServicesCarousel() {
  new Swiper('.js-fc-swiper', {
    loop: true,
    navigation: {
      nextEl: '.js-fc-btn-next',
      prevEl: '.js-fc-btn-prev',
    },
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
}
