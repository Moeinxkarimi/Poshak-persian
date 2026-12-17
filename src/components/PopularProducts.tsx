import React from 'react';
import { CATEGORY_SHORTCUTS, type CategoryKey, type Product } from '../data/catalog';
import { formatNumber, formatPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

export type SortOption = 'popular' | 'cheapest' | 'expensive' | 'discount';

interface PopularProductsProps {
  products: Product[];
  activeCategory: CategoryKey;
  activeBrand: string | null;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const PopularProducts: React.FC<PopularProductsProps> = ({
  products,
  activeCategory,
  activeBrand,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onAddToCart,
}) => {
  const categoryLabel =
    activeCategory !== 'all'
      ? CATEGORY_SHORTCUTS.find((c) => c.id === activeCategory)?.label
      : null;

  const hasActiveFilter = activeCategory !== 'all' || activeBrand !== null;

  return (
    <section id="popular-products" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[18px] md:text-[22px] font-bold text-on-surface">
            محبوب‌ترین کالاهای نواکالا
          </h2>

          {hasActiveFilter && (
            <div className="flex items-center gap-2 text-[12px] text-on-surface-variant">
              {categoryLabel && (
                <>
                  <span>دسته: {categoryLabel}</span>
                </>
              )}
              {categoryLabel && activeBrand && <span aria-hidden="true">·</span>}
              {activeBrand && <span>برند: {activeBrand}</span>}
              <button
                type="button"
                onClick={onResetFilters}
                className="text-primary hover:underline font-semibold mr-1 cursor-pointer"
              >
                نمایش همه
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3 py-1.5 text-[12px]">
            <span className="text-on-surface-variant">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="مرتب‌سازی کالاها"
              className="bg-transparent font-semibold text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="popular">پربازدیدترین</option>
              <option value="discount">بیشترین تخفیف</option>
              <option value="cheapest">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
            </select>
          </div>

          <a
            href="#bestsellers"
            className="text-[14px] font-bold text-primary flex items-center gap-1 hover:underline whitespace-nowrap shrink-0"
          >
            <span>مشاهده بیشتر</span>
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </a>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-10 text-center space-y-3">
          <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
            inventory_2
          </span>
          <p className="text-[15px] font-semibold text-on-surface">
            در این دسته‌بندی یا برند کالایی مطابق فیلتر شما یافت نشد.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            نمایش تمام محصولات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="text-right space-y-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              >
                <ProductVisual product={product} className="w-full h-48" />

                <div className="flex items-center justify-between text-[12px] text-on-surface-variant">
                  <span>{product.brand}</span>
                  <span className="text-primary font-bold tabular-nums">
                    {toPersianDigits(product.discount)}٪ تخفیف
                  </span>
                </div>

                <h3 className="text-[14px] leading-[22px] font-semibold text-on-surface line-clamp-2 h-11">
                  {product.title}
                </h3>

                <div className="flex items-center gap-1 text-[12px] font-semibold text-on-surface-variant">
                  <span className="material-symbols-outlined material-symbols-filled text-primary text-[16px]">
                    star
                  </span>
                  <span className="text-on-surface tabular-nums">{product.rating}</span>
                  <span>({product.reviews} دیدگاه)</span>
                </div>
              </button>

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30 gap-2">
                <div className="min-w-0">
                  <div className="text-[15px] font-bold text-on-surface tabular-nums truncate">
                    {formatPrice(product.price)}
                  </div>
                  <div className="text-[12px] text-on-surface-variant line-through tabular-nums">
                    {formatNumber(product.oldPrice)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="bg-primary-container hover:bg-primary text-on-primary-container text-[12px] font-bold px-3.5 py-2 rounded-xl transition-colors active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
                >
                  افزودن به سبد خرید
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
