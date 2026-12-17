import React, { useEffect, useState } from 'react';
import type { Product } from '../data/catalog';
import { formatNumber, formatPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedColor?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (product && product.colors.length > 0) {
      setSelectedColor(product.colors[0].name);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/40 w-full max-w-3xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/30">
          <div className="flex items-center gap-2 text-[13px] text-on-surface-variant">
            <span className="font-bold text-primary">{product.brand}</span>
            <span aria-hidden="true">/</span>
            <span>مشخصات و خرید کالا</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1.5 rounded-xl hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left/Right Studio Visual */}
          <div className="space-y-4">
            <ProductVisual product={product} className="w-full h-64 md:h-72" />
            <div className="bg-surface-container-low rounded-xl p-3 flex items-center gap-2 text-[12px] text-on-surface-variant">
              <span className="material-symbols-outlined text-tertiary text-[18px]">
                verified_user
              </span>
              <span>{product.warranty}</span>
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <h2 className="text-[18px] leading-[28px] font-bold text-on-surface">
                {product.title}
              </h2>

              <div className="flex items-center gap-3 text-[12px] text-on-surface-variant">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined material-symbols-filled text-primary text-[16px]">
                    star
                  </span>
                  <span className="font-bold text-on-surface tabular-nums">{product.rating}</span>
                  <span>({product.reviews} دیدگاه)</span>
                </div>
                <span aria-hidden="true">·</span>
                <span className="text-tertiary font-semibold">موجود در انبار نواکالا</span>
              </div>

              <p className="text-[13px] leading-relaxed text-on-surface-variant">
                {product.description}
              </p>

              {/* Color Variants */}
              {product.colors.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-[12px] font-semibold text-on-surface">
                    رنگ انتخابی: <span className="text-primary">{selectedColor}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => {
                      const active = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-primary bg-primary-fixed/40 text-primary'
                              : 'border-outline-variant/60 bg-surface-container-low text-on-surface'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Specs */}
              <div className="pt-2 space-y-1.5 border-t border-outline-variant/30">
                <div className="text-[12px] font-bold text-on-surface">ویژگی‌های کلیدی</div>
                <ul className="space-y-1 text-[12px]">
                  {product.specs.map((spec) => (
                    <li key={spec.label} className="flex justify-between gap-2 py-0.5">
                      <span className="text-on-surface-variant">{spec.label}:</span>
                      <span className="font-semibold text-on-surface text-left">{spec.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing & CTA */}
            <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-primary bg-primary-fixed/60 px-2 py-0.5 rounded-md tabular-nums">
                    {toPersianDigits(product.discount)}٪ تخفیف
                  </span>
                  <span className="text-[12px] text-on-surface-variant line-through tabular-nums">
                    {formatNumber(product.oldPrice)}
                  </span>
                </div>
                <div className="text-[18px] font-extrabold text-on-surface mt-1 tabular-nums">
                  {formatPrice(product.price)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedColor);
                  onClose();
                }}
                className="bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold px-5 py-3 rounded-xl transition-colors active:scale-95 cursor-pointer whitespace-nowrap"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
