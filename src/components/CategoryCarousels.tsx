import React from 'react';
import { PRODUCTS, type CategoryKey, type Product } from '../data/catalog';
import { formatPrice } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface CategoryCarouselsProps {
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (category: CategoryKey) => void;
}

export const CategoryCarousels: React.FC<CategoryCarouselsProps> = ({
  onSelectProduct,
  onSelectCategory,
}) => {
  const digitalItems = PRODUCTS.filter((p) => p.category === 'digital');
  const homeItems = PRODUCTS.filter((p) => p.category === 'home');

  const handleViewAll = (category: CategoryKey) => {
    onSelectCategory(category);
    const el = document.querySelector('#popular-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Digital Category */}
      <section
        id="digital-category"
        className="bg-surface-container-lowest rounded-xl p-4 md:p-6 border border-outline-variant/30 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-on-surface">موبایل و کالای دیجیتال</h2>
          <button
            type="button"
            onClick={() => handleViewAll('digital')}
            className="text-[14px] font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>مشاهده همه</span>
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {digitalItems.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="w-48 shrink-0 bg-surface-container-low hover:bg-surface-container rounded-xl p-3 flex flex-col justify-between gap-2 text-right transition-colors cursor-pointer"
            >
              <ProductVisual product={product} className="w-full h-36 bg-surface-container-lowest" />
              <h3 className="text-[12px] leading-[20px] text-on-surface line-clamp-2 h-10">
                {product.title}
              </h3>
              <div className="text-[14px] font-bold text-primary text-left tabular-nums">
                {formatPrice(product.price)}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Home Appliances Category */}
      <section
        id="home-appliances"
        className="bg-surface-container-lowest rounded-xl p-4 md:p-6 border border-outline-variant/30 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-on-surface">لوازم خانگی و آشپزخانه</h2>
          <button
            type="button"
            onClick={() => handleViewAll('home')}
            className="text-[14px] font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>مشاهده همه</span>
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {homeItems.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="w-48 shrink-0 bg-surface-container-low hover:bg-surface-container rounded-xl p-3 flex flex-col justify-between gap-2 text-right transition-colors cursor-pointer"
            >
              <ProductVisual product={product} className="w-full h-36 bg-surface-container-lowest" />
              <h3 className="text-[12px] leading-[20px] text-on-surface line-clamp-2 h-10">
                {product.title}
              </h3>
              <div className="text-[14px] font-bold text-primary text-left tabular-nums">
                {formatPrice(product.price)}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
