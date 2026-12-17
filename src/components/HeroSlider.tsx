import React, { useEffect, useState } from 'react';
import { HERO_SLIDES, type CategoryKey } from '../data/catalog';
import { BannerVisual } from './BannerVisual';

interface HeroSliderProps {
  onSelectCategory: (category: CategoryKey) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onSelectCategory }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  return (
    <section
      aria-label="بنرهای تبلیغاتی"
      className="relative w-full h-56 sm:h-72 md:h-96 rounded-xl overflow-hidden shadow-sm group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex w-full h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(${currentSlide * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.id} className="w-full h-full shrink-0 relative">
            <BannerVisual
              imageSrc={slide.imageSrc}
              alt={slide.alt}
              kind={slide.bannerKind}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-on-surface/80 via-on-surface/35 to-transparent flex flex-col justify-center p-6 md:p-12 text-on-primary">
              <span
                className={`inline-block ${slide.badgeClass} text-[12px] font-semibold px-3 py-1 rounded-lg w-fit mb-3`}
              >
                {slide.badge}
              </span>
              {idx === 0 ? (
                <h1 className="text-[22px] sm:text-[28px] md:text-[36px] leading-tight font-extrabold mb-2 max-w-xl text-balance">
                  {slide.title}
                </h1>
              ) : (
                <h2 className="text-[22px] sm:text-[28px] md:text-[36px] leading-tight font-extrabold mb-2 max-w-xl text-balance">
                  {slide.title}
                </h2>
              )}
              <p className="text-[13px] sm:text-[15px] md:text-[16px] opacity-90 max-w-md mb-5 leading-relaxed">
                {slide.subtitle}
              </p>
              <a
                href={slide.ctaHref}
                onClick={() => {
                  if (slide.filterCategory) {
                    onSelectCategory(slide.filterCategory);
                  }
                }}
                className="bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold px-6 py-2.5 rounded-xl w-fit transition-colors whitespace-nowrap"
              >
                {slide.ctaLabel}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Prev/Next Buttons */}
      <button
        type="button"
        aria-label="اسلاید قبلی"
        onClick={() => goToSlide(currentSlide - 1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:text-primary shadow-md flex items-center justify-center opacity-85 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <span className="material-symbols-outlined">chevron_right</span>
      </button>

      <button
        type="button"
        aria-label="اسلاید بعدی"
        onClick={() => goToSlide(currentSlide + 1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:text-primary shadow-md flex items-center justify-center opacity-85 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <span className="material-symbols-outlined">chevron_left</span>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`رفتن به اسلاید ${idx + 1}`}
            onClick={() => goToSlide(idx)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === currentSlide
                ? 'w-6 bg-surface-container-lowest'
                : 'w-2 bg-surface-container-lowest/50 hover:bg-surface-container-lowest/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
