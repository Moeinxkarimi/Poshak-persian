import React, { useEffect, useState } from 'react';
import { PRODUCTS, type Product } from '../data/catalog';
import { formatNumber, formatPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface SpecialOffersProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({
  onSelectProduct,
  onAddToCart,
}) => {
  const [totalSeconds, setTotalSeconds] = useState(8 * 3600 + 45 * 60 + 12);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const specialProducts = PRODUCTS.slice(0, 5);

  return (
    <section
      id="special-offers"
      aria-label="پیشنهاد شگفت‌انگیز"
      className="bg-primary-container rounded-xl p-4 md:p-6 text-on-primary-container"
    >
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Right Info & Countdown */}
        <div className="lg:w-48 shrink-0 flex flex-row lg:flex-col items-center justify-between lg:justify-center text-center gap-4 py-2">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-[36px] mb-1">bolt</span>
            <h2 className="text-[22px] leading-[30px] font-extrabold">پیشنهاد شگفت‌انگیز</h2>
          </div>

          {/* Live Countdown Timer */}
          <div
            dir="ltr"
            aria-label="زمان باقی‌مانده"
            className="flex items-center gap-1.5 bg-surface-container-lowest/20 px-3 py-2 rounded-xl text-[14px] font-bold tabular-nums"
          >
            <span className="bg-surface-container-lowest text-primary px-2 py-0.5 rounded-lg">
              {toPersianDigits(String(hours).padStart(2, '0'))}
            </span>
            <span>:</span>
            <span className="bg-surface-container-lowest text-primary px-2 py-0.5 rounded-lg">
              {toPersianDigits(String(minutes).padStart(2, '0'))}
            </span>
            <span>:</span>
            <span className="bg-surface-container-lowest text-primary px-2 py-0.5 rounded-lg">
              {toPersianDigits(String(seconds).padStart(2, '0'))}
            </span>
          </div>

          <a
            href="#popular-products"
            className="hidden lg:inline-flex items-center gap-1 text-[14px] font-bold hover:underline whitespace-nowrap"
          >
            <span>مشاهده همه</span>
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </a>
        </div>

        {/* Horizontal Scrollable Product Cards */}
        <div className="flex-1 flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {specialProducts.map((product) => (
            <div
              key={product.id}
              className="w-48 shrink-0 bg-surface-container-lowest text-on-surface rounded-xl p-3 flex flex-col justify-between gap-2 shadow-sm hover:-translate-y-0.5 transition-transform duration-150"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="text-right space-y-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              >
                <ProductVisual product={product} className="w-full h-36" />
                <h3 className="text-[12px] leading-[20px] font-medium text-on-surface line-clamp-2 h-10">
                  {product.title}
                </h3>
              </button>

              <div className="flex items-end justify-between pt-1 gap-2">
                <span className="text-[11px] font-bold text-primary bg-primary-fixed/60 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                  {toPersianDigits(product.discount)}٪ تخفیف
                </span>
                <div className="text-left min-w-0">
                  <div className="text-[13px] font-bold text-on-surface tabular-nums truncate">
                    {formatPrice(product.price)}
                  </div>
                  <div className="text-[11px] text-on-surface-variant line-through tabular-nums">
                    {formatNumber(product.oldPrice)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="w-full mt-1 py-1.5 px-3 rounded-lg bg-surface-container-low hover:bg-primary-fixed/50 text-primary text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                افزودن به سبد
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
