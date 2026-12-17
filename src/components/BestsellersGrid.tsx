import React from 'react';
import { PRODUCTS, type Product } from '../data/catalog';
import { formatPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface BestsellersGridProps {
  onSelectProduct: (product: Product) => void;
}

export const BestsellersGrid: React.FC<BestsellersGridProps> = ({ onSelectProduct }) => {
  const bestsellersList = [...PRODUCTS, ...PRODUCTS.slice(0, 4)];

  return (
    <section
      id="bestsellers"
      className="bg-surface-container-lowest rounded-xl p-4 md:p-6 border border-outline-variant/30 space-y-5"
    >
      <div className="flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-primary">local_fire_department</span>
        <h2 className="text-[18px] md:text-[22px] font-bold text-on-surface">
          پرفروش‌ترین کالاها
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {bestsellersList.map((product, idx) => (
          <button
            key={`${product.id}-${idx}`}
            type="button"
            onClick={() => onSelectProduct(product)}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-surface-container-low transition-colors text-right cursor-pointer"
          >
            <ProductVisual product={product} className="w-16 h-16 shrink-0 rounded-lg" />
            <span className="text-[22px] font-extrabold text-tertiary shrink-0 w-7 text-center tabular-nums">
              {toPersianDigits(idx + 1)}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[12px] leading-[20px] text-on-surface line-clamp-2">
                {product.title}
              </h3>
              <div className="text-[12px] font-semibold text-on-surface-variant mt-1 tabular-nums">
                {formatPrice(product.price)}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
