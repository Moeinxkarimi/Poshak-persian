import React from 'react';
import type { CategoryKey } from '../data/catalog';
import { BannerVisual } from './BannerVisual';

interface PromoBannersProps {
  onSelectCategory: (category: CategoryKey) => void;
}

export const PromoBanners: React.FC<PromoBannersProps> = ({ onSelectCategory }) => {
  const handleBannerAction = (category: CategoryKey, targetId: string) => {
    onSelectCategory(category);
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section aria-label="بنرهای دسته‌بندی ویژه" className="space-y-4">
      {/* 2-Column Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handleBannerAction('digital', '#digital-category')}
          className="relative h-44 md:h-52 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            kind="laptop"
            alt="لپ‌تاپ و تجهیزات حرفه‌ای کار و بازی"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-on-surface/80 via-on-surface/40 to-transparent flex flex-col justify-center p-6 text-on-primary">
            <span className="text-[12px] font-semibold text-primary-fixed mb-1">
              لپ‌تاپ و تجهیزات
            </span>
            <h3 className="text-[18px] leading-[28px] font-bold mb-2">
              حرفه‌ای‌ترین ابزارهای کار و بازی
            </h3>
            <span className="text-[14px] font-bold underline">خرید با اقساط ویژه</span>
          </div>
        </button>

        <button
          type="button"
          id="supermarket"
          onClick={() => handleBannerAction('home', '#popular-products')}
          className="relative h-44 md:h-52 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            kind="supermarket"
            alt="سوپرمارکت آنلاین نواکالا با ارسال سریع"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-tertiary/90 via-tertiary/55 to-transparent flex flex-col justify-center p-6 text-on-tertiary">
            <span className="text-[12px] font-semibold text-tertiary-fixed mb-1">
              سوپرمارکت آنلاین
            </span>
            <h3 className="text-[18px] leading-[28px] font-bold mb-2">
              تازه‌ترین محصولات با ارسال ۴۵ دقیقه‌ای
            </h3>
            <span className="text-[14px] font-bold underline">سفارش فوری</span>
          </div>
        </button>
      </div>

      {/* 4-Column Banners */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => handleBannerAction('digital', '#popular-products')}
          className="relative h-36 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            imageSrc={`${import.meta.env.BASE_URL}src/assets/images/product_smartwatch_1797491419945.jpg`}
            alt="ساعت‌های هوشمند مدرن"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-on-surface/25 to-transparent flex items-end p-4 text-on-primary">
            <span className="text-[14px] font-semibold">ساعت‌های هوشمند</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleBannerAction('all', '#popular-products')}
          className="relative h-36 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            kind="skincare"
            alt="محصولات مراقبت از پوست"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-on-surface/25 to-transparent flex items-end p-4 text-on-primary">
            <span className="text-[14px] font-semibold">مراقبت از پوست</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleBannerAction('digital', '#popular-products')}
          className="relative h-36 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            kind="gaming"
            alt="تجهیزات گیمینگ و کنسول"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-on-surface/25 to-transparent flex items-end p-4 text-on-primary">
            <span className="text-[14px] font-semibold">تجهیزات گیمینگ</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleBannerAction('fashion', '#popular-products')}
          className="relative h-36 rounded-xl overflow-hidden group block text-right cursor-pointer"
        >
          <BannerVisual
            kind="sports"
            alt="لوازم ورزشی و کفش پیاده‌روی"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-on-surface/25 to-transparent flex items-end p-4 text-on-primary">
            <span className="text-[14px] font-semibold">لوازم ورزشی</span>
          </div>
        </button>
      </div>
    </section>
  );
};
