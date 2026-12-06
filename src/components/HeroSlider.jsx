import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectFade, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { useCart } from '../context/CartContext';
import { formatMoney } from '../utils/cart';
import { IconArrowLeft, IconArrowRight } from './Icons';

export function HeroSlider({ sets, onOpenCart }) {
  const { addItem } = useCart();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleAdd = (set) => {
    addItem(set);
    onOpenCart?.();
  };

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <section className="hero" id="top" aria-label="Обрані сети Yumbox">
      <div className="container">
        <h1 className="sr-only">Yumbox — сети, бокси та кейтеринг у Луцьку</h1>

        <div className="hero__stage is-full">
          <Swiper
            className="hero__swiper"
            modules={[EffectFade, Keyboard, A11y]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={700}
            loop
            keyboard={{ enabled: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            a11y={{
              enabled: true,
              prevSlideMessage: 'Попередній сет',
              nextSlideMessage: 'Наступний сет',
            }}
          >
            {sets.map((set, index) => (
              <SwiperSlide key={`${set.id}-${index}`} aria-label={`${set.label}: ${set.name}`}>
                <div className="hero-slide hero-slide--full">
                  <picture>
                    <source media="(max-width: 640px)" srcSet={set.mobileImage} />
                    <img
                      className="hero__full-art"
                      src={set.desktopImage}
                      alt={`${set.name} — ${set.variant}`}
                      width="2553"
                      height="1006"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                    />
                  </picture>
                  <button
                    type="button"
                    className="hero__hotspot"
                    onClick={() => handleAdd(set)}
                    aria-label={`Додати ${set.label} за ${formatMoney(set.price)} в кошик`}
                    title={`Додати ${set.label} в кошик`}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            className="hero__arrow hero__arrow--prev"
            aria-label="Попередній сет"
            onClick={goPrev}
          >
            <IconArrowLeft />
          </button>
          <button
            type="button"
            className="hero__arrow hero__arrow--next"
            aria-label="Наступний сет"
            onClick={goNext}
          >
            <IconArrowRight />
          </button>
        </div>

        <div className="hero__bottom">
          <button
            type="button"
            className="hero__mobile-arrow hero__mobile-arrow--prev"
            aria-label="Попередній сет"
            onClick={goPrev}
          >
            <IconArrowLeft size={22} />
          </button>

          <div className="hero__dots" role="tablist" aria-label="Слайди з сетами">
            {sets.map((set, index) => (
              <button
                key={`${set.id}-dot-${index}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`Слайд ${index + 1}: ${set.label}`}
                className={`hero__dot ${activeIndex === index ? 'is-active' : ''}`}
                onClick={() => swiperRef.current?.slideToLoop(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className="hero__mobile-arrow hero__mobile-arrow--next"
            aria-label="Наступний сет"
            onClick={goNext}
          >
            <IconArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
