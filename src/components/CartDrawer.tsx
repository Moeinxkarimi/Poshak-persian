import React, { useState } from 'react';
import type { Product } from '../data/catalog';
import { formatNumber, formatPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  qty: number;
  selectedColor?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  selectedCity: string;
  onClose: () => void;
  onUpdateQty: (productId: number, selectedColor: string | undefined, delta: number) => void;
  onRemoveItem: (productId: number, selectedColor: string | undefined) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  selectedCity,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [orderNumber] = useState('');
  const [confirmedTotal] = useState(0);
  const [checkoutNotice, setCheckoutNotice] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const totalSavings = items.reduce(
    (sum, item) => sum + (item.product.oldPrice - item.product.price) * item.qty,
    0,
  );
  const freeShippingThreshold = 500000;
  const qualifiesFreeShipping = subtotal >= freeShippingThreshold || subtotal === 0;

  const handleClose = () => {
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutNotice(
      'ثبت سفارش واقعی هنوز به سامانهٔ سفارش و درگاه پرداخت متصل نشده است. هیچ سفارشی ثبت یا پرداختی انجام نشد و اقلام سبد خرید شما محفوظ مانده‌اند.',
    );
  };

  return (
    <div
      className="fixed inset-0 bg-on-surface/50 z-50 transition-opacity flex"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید شما"
    >
      <div className="fixed top-0 left-0 h-full w-full max-w-md bg-surface-container-lowest shadow-xl flex flex-col justify-between p-6">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant/40">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">
              {step === 'checkout'
                ? 'local_shipping'
                : step === 'confirmed'
                  ? 'verified'
                  : 'shopping_cart'}
            </span>
            <h2 className="text-[18px] font-bold text-on-surface">
              {step === 'cart' && 'سبد خرید شما'}
              {step === 'checkout' && 'تکمیل اطلاعات ارسال'}
              {step === 'confirmed' && 'رسید ثبت سفارش'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="p-1.5 rounded-xl hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-on-surface-variant gap-3 text-center">
                  <span className="material-symbols-outlined text-[48px] opacity-60">
                    shopping_bag
                  </span>
                  <p className="text-[15px] font-medium">سبد خرید شما در حال حاضر خالی است</p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-[13px] font-bold text-primary hover:underline cursor-pointer"
                  >
                    مشاهده محصولات نواکالا
                  </button>
                </div>
              ) : (
                <>
                  {/* Free Shipping Status */}
                  <div className="p-3 rounded-xl bg-tertiary-fixed/30 border border-tertiary/20 flex items-center gap-2 text-[12px] font-semibold text-tertiary">
                    <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                    <span>
                      {qualifiesFreeShipping
                        ? 'سفارش شما مشمول ارسال رایگان نواکالا است.'
                        : `با خرید ${formatPrice(freeShippingThreshold - subtotal)} دیگر، ارسال رایگان می‌شود.`}
                    </span>
                  </div>

                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedColor ?? 'default'}`}
                      className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl"
                    >
                      <ProductVisual
                        product={item.product}
                        className="w-16 h-16 shrink-0 rounded-lg bg-surface-container-lowest"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[13px] font-medium text-on-surface line-clamp-1">
                          {item.product.title}
                        </h4>
                        {item.selectedColor && (
                          <div className="text-[11px] text-on-surface-variant mt-0.5">
                            رنگ: {item.selectedColor}
                          </div>
                        )}
                        <div className="text-[13px] font-bold text-primary mt-1 tabular-nums">
                          {formatPrice(item.product.price)}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label="افزایش تعداد"
                              onClick={() => onUpdateQty(item.product.id, item.selectedColor, 1)}
                              className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                            >
                              +
                            </button>
                            <span className="text-[13px] font-bold px-1 tabular-nums">
                              {toPersianDigits(item.qty)}
                            </span>
                            <button
                              type="button"
                              aria-label="کاهش تعداد"
                              onClick={() => onUpdateQty(item.product.id, item.selectedColor, -1)}
                              className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                            >
                              -
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label="حذف کالا"
                            onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                            className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="p-3 rounded-xl bg-surface-container-low text-[13px] flex items-center justify-between">
                <span className="text-on-surface-variant">شهر مقصد:</span>
                <span className="font-bold text-on-surface">{selectedCity || 'تهران'}</span>
              </div>

              {checkoutNotice && (
                <div role="alert" className="rounded-xl border border-error/30 bg-error/5 p-3 text-[12px] leading-6 text-error">
                  {checkoutNotice}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-on-surface-variant block">
                  نام و نام خانوادگی تحویل‌گیرنده
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثلاً: علی محمدی"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-on-surface-variant block">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}"
                  title="شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2.5 text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-on-surface-variant block">
                  نشانی کامل پستی
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، واحد"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-[14px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-on-surface-variant block">
                  کد پستی ۱۰ رقمی
                </label>
                <input
                  type="text"
                  required
                  dir="ltr"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="1234567890"
                  pattern="[0-9۰-۹٠-٩]{10}"
                  title="کد پستی باید دقیقاً ۱۰ رقم باشد"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2.5 text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-[12px] font-semibold text-on-surface-variant block">
                  شیوه پرداخت
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('online')}
                    className={`p-3 rounded-xl border text-[13px] font-bold transition-colors cursor-pointer ${
                      paymentMethod === 'online'
                        ? 'border-primary bg-primary-fixed/40 text-primary'
                        : 'border-outline-variant/60 bg-surface-container-low text-on-surface'
                    }`}
                  >
                    پرداخت اینترنتی
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-xl border text-[13px] font-bold transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-primary bg-primary-fixed/40 text-primary'
                        : 'border-outline-variant/60 bg-surface-container-low text-on-surface'
                    }`}
                  >
                    پرداخت در محل
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[34px]">check_circle</span>
              </div>
              <h3 className="text-[18px] font-extrabold text-on-surface">
                سفارش #{orderNumber} با موفقیت ثبت شد
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                سفارش شما در حال آماده‌سازی برای ارسال به شهر{' '}
                <strong className="text-on-surface">{selectedCity || 'تهران'}</strong> است. پیامک
                اطلاع‌رسانی به شماره {toPersianDigits(phone || '۰۹۱۲...')} ارسال خواهد شد.
              </p>
              <div className="bg-surface-container-low rounded-xl p-4 text-right space-y-2 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">تحویل‌گیرنده:</span>
                  <span className="font-semibold">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">مبلغ کل سفارش:</span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatPrice(confirmedTotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">روش پرداخت:</span>
                  <span className="font-semibold">
                    {paymentMethod === 'online' ? 'پرداخت آنلاین انجام شد' : 'پرداخت هنگام تحویل'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="pt-4 border-t border-outline-variant/40 space-y-3">
          {step === 'cart' && (
            <>
              {totalSavings > 0 && (
                <div className="flex items-center justify-between text-[12px] text-tertiary font-semibold">
                  <span>سود شما از این خرید:</span>
                  <span className="tabular-nums">{formatNumber(totalSavings)} تومان</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-on-surface-variant">جمع کل:</span>
                <span className="text-[18px] font-bold text-primary tabular-nums">
                  {items.length > 0 ? formatPrice(subtotal) : '۰ تومان'}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full bg-primary-container hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed text-on-primary-container text-[14px] font-bold py-3 rounded-xl transition-colors cursor-pointer"
              >
                تکمیل سفارش و پرداخت
              </button>
            </>
          )}

          {step === 'checkout' && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="px-4 py-3 rounded-xl border border-outline-variant text-[13px] font-bold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                بازگشت
              </button>
              <button
                type="submit"
                form="checkout-form"
                className="flex-1 bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold py-3 rounded-xl transition-colors cursor-pointer"
              >
                ثبت نهایی سفارش ({formatPrice(subtotal)})
              </button>
            </div>
          )}

          {step === 'confirmed' && (
            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold py-3 rounded-xl transition-colors cursor-pointer"
            >
              بازگشت به فروشگاه
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
