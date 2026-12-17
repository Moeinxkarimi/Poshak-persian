import React from 'react';
import { toPersianDigits } from '../utils/persian';

interface MobileBottomNavProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuthModal: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartCount,
  onOpenCart,
  onOpenAuthModal,
}) => {
  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-2 py-1.5 md:hidden bg-surface-container-lowest border-t border-outline-variant/30 shadow-lg"
    >
      <a
        href="#"
        className="flex flex-col items-center justify-center bg-primary-fixed text-primary rounded-xl px-3 py-1 active:scale-95 transition-transform duration-150"
      >
        <span className="material-symbols-outlined text-[22px]">home</span>
        <span className="text-[10px] font-semibold">خانه</span>
      </a>

      <a
        href="#categories"
        className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-3 py-1 active:scale-95 transition-transform duration-150"
      >
        <span className="material-symbols-outlined text-[22px]">category</span>
        <span className="text-[10px] font-semibold">دسته‌بندی</span>
      </a>

      <button
        type="button"
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-3 py-1 active:scale-95 transition-transform duration-150 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
        {cartCount > 0 && (
          <span className="absolute top-0 left-2 bg-primary-container text-on-primary-container text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center tabular-nums">
            {toPersianDigits(cartCount)}
          </span>
        )}
        <span className="text-[10px] font-semibold">سبد خرید</span>
      </button>

      <button
        type="button"
        onClick={onOpenAuthModal}
        className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-3 py-1 active:scale-95 transition-transform duration-150 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[22px]">person</span>
        <span className="text-[10px] font-semibold">نواکالا من</span>
      </button>
    </nav>
  );
};
