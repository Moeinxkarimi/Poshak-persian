import React from 'react';
import { CATEGORY_SHORTCUTS, type CategoryKey } from '../data/catalog';

interface CategoryShortcutsProps {
  activeCategory: CategoryKey;
  onSelectCategory: (category: CategoryKey) => void;
}

export const CategoryShortcuts: React.FC<CategoryShortcutsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const handleClick = (category: CategoryKey, targetSection: string) => {
    onSelectCategory(category);
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="categories"
      aria-label="دسته‌بندی کالاها"
      className="bg-surface-container-lowest rounded-xl p-4 md:p-6 border border-outline-variant/30"
    >
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
        {CATEGORY_SHORTCUTS.map((item) => {
          const isActive = activeCategory === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id, item.targetSection)}
              className="flex flex-col items-center gap-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
            >
              <div
                className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-sm'
                    : `${item.bgClass} ${item.hoverBgClass}`
                }`}
              >
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
              </div>
              <span
                className={`text-[12px] font-semibold text-center transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface group-hover:text-primary'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
