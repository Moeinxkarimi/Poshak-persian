import React from 'react';
import { BRANDS } from '../data/catalog';

interface BrandsSectionProps {
  activeBrand: string | null;
  onSelectBrand: (brand: string | null) => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({
  activeBrand,
  onSelectBrand,
}) => {
  const handleBrandClick = (brandName: string) => {
    const nextBrand = activeBrand === brandName ? null : brandName;
    onSelectBrand(nextBrand);
    const el = document.querySelector('#popular-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="محبوب‌ترین برندها"
      className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30 space-y-4"
    >
      <div className="flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-primary">workspace_premium</span>
        <h2 className="text-[18px] font-bold text-on-surface">محبوب‌ترین برندها</h2>
      </div>

      <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-2">
        {BRANDS.map((brand) => {
          const isActive = activeBrand === brand.name;
          return (
            <button
              key={brand.id}
              type="button"
              onClick={() => handleBrandClick(brand.name)}
              className={`shrink-0 px-6 py-3 rounded-xl transition-colors cursor-pointer text-center border ${
                isActive
                  ? 'bg-primary-fixed/50 border-primary text-primary'
                  : 'bg-surface-container-low border-transparent text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              <div className="text-[16px] font-semibold whitespace-nowrap">{brand.name}</div>
              <div className="text-[11px] opacity-80 whitespace-nowrap">{brand.tagline}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
