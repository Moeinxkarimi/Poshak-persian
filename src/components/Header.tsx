import React, { useEffect, useRef, useState } from 'react';
import { PRODUCTS, type Product } from '../data/catalog';
import { formatPrice, normalizePersianText, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface HeaderProps {
  selectedCity: string;
  userName: string | null;
  cartCount: number;
  onOpenCityModal: () => void;
  onOpenAuthModal: () => void;
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
  onResetFilters: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCity,
  userName,
  cartCount,
  onOpenCityModal,
  onOpenAuthModal,
  onOpenCart,
  onSelectProduct,
  onResetFilters,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = normalizePersianText(trimmedQuery);
  const matchedProducts = normalizedQuery
    ? PRODUCTS.filter(
        (p) =>
          normalizePersianText(p.title).includes(normalizedQuery) ||
          normalizePersianText(p.brand).includes(normalizedQuery),
      )
    : [];

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setDropdownOpen(value.trim().length > 0);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setDropdownOpen(false);
  };

  const handleResultClick = (product: Product) => {
    setDropdownOpen(false);
    onSelectProduct(product);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface-container-lowest shadow-sm border-b border-outline-variant/25">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col">
        {/* Upper Header Row */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Brand & Search */}
          <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
            <a
              href="#"
              onClick={() => onResetFilters()}
              className="text-[22px] leading-[34px] font-extrabold text-primary tracking-tight shrink-0 whitespace-nowrap"
            >
              نواکالا
            </a>

            {/* Search Bar with Live Dropdown */}
            <div className="relative flex-1 max-w-2xl" ref={searchContainerRef}>
              <div className="flex items-center bg-surface-container-low rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
                <span className="material-symbols-outlined text-on-surface-variant ml-2 text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => {
                    if (trimmedQuery.length > 0) setDropdownOpen(true);
                  }}
                  placeholder="جستجو در نواکالا..."
                  aria-label="جستجو در نواکالا"
                  className="w-full bg-transparent border-none focus:outline-none text-[14px] text-on-surface placeholder:text-on-surface-variant p-0"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="پاک کردن جستجو"
                    className="text-on-surface-variant hover:text-primary transition-colors p-0.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                )}
              </div>

              {/* Live Search Suggestions Dropdown */}
              {dropdownOpen && trimmedQuery.length > 0 && (
                <div className="absolute top-full right-0 left-0 mt-2 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/40 z-50 overflow-hidden">
                  <div className="px-3 py-2.5 bg-surface-container-low text-[12px] font-semibold text-on-surface-variant">
                    پیشنهادهای جستجو
                  </div>
                  <ul className="divide-y divide-outline-variant/30 max-h-72 overflow-y-auto">
                    {matchedProducts.length > 0 ? (
                      matchedProducts.map((product) => (
                        <li key={product.id}>
                          <button
                            type="button"
                            onClick={() => handleResultClick(product)}
                            className="w-full p-3 hover:bg-surface-container-low cursor-pointer flex items-center justify-between gap-3 text-right transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <ProductVisual
                                product={product}
                                className="w-10 h-10 shrink-0 rounded-lg"
                              />
                              <span className="text-[13px] text-on-surface truncate">
                                {product.title}
                              </span>
                            </div>
                            <span className="text-[13px] text-primary font-bold tabular-nums shrink-0 whitespace-nowrap">
                              {formatPrice(product.price)}
                            </span>
                          </button>
                        </li>
                      ))
                    ) : (
                      <li className="p-4 text-center text-[13px] text-on-surface-variant">
                        کالایی با این عنوان یافت نشد
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Trailing Actions */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCityModal}
              className="hidden md:flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors duration-150 px-2.5 py-2 rounded-lg hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span>{selectedCity ? `ارسال به ${selectedCity}` : 'انتخاب شهر'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAuthModal}
              className="hidden sm:flex items-center gap-2 border border-outline-variant rounded-xl px-3.5 py-2 text-[13px] font-bold text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">
                {userName ? 'person' : 'login'}
              </span>
              <span>{userName ? userName : 'ورود | ثبت‌نام'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              className="relative p-2.5 rounded-xl hover:bg-surface-container-low text-on-surface hover:text-primary transition-colors duration-150 active:scale-95 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -left-0.5 bg-primary-container text-on-primary-container text-[10px] font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center tabular-nums">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Lower Navigation Row (Desktop Only) */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center justify-between py-2.5 border-t border-outline-variant/20"
        >
          <ul className="flex items-center gap-6 text-[14px] font-bold">
            <li>
              <a
                href="#categories"
                className="flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">menu</span>
                <span>دسته‌بندی کالاها</span>
              </a>
            </li>
            <li>
              <a
                href="#special-offers"
                className="text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                شگفت‌انگیزها
              </a>
            </li>
            <li>
              <a
                href="#supermarket"
                className="text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                سوپرمارکت
              </a>
            </li>
            <li>
              <a
                href="#bestsellers"
                className="text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                پرفروش‌ترین‌ها
              </a>
            </li>
            <li>
              <a
                href="#popular-products"
                className="text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                تخفیف‌ها و پیشنهادها
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-tertiary text-[18px]">verified</span>
            <span>ارسال رایگان برای سفارش‌های بالای ۵۰۰ هزار تومان</span>
          </div>
        </nav>
      </div>
    </header>
  );
};
