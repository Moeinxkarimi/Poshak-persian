import React, { useState } from 'react';

interface FooterProps {
  onOpenInfoModal: (topic: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfoModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant text-on-surface">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Top Row: Logo & Back to Top */}
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-extrabold text-primary">نواکالا</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 border border-outline-variant rounded-xl px-4 py-2 text-[12px] font-semibold text-on-surface-variant hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <span className="material-symbols-outlined text-[18px]">keyboard_arrow_up</span>
          </button>
        </div>

        {/* Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-[14px] font-semibold mb-3">با نواکالا</h3>
            <ul className="space-y-2 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('درباره نواکالا')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  درباره نواکالا
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('تماس با ما')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  تماس با ما
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('فرصت‌های شغلی')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  فرصت‌های شغلی
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-semibold mb-3">خدمات مشتریان</h3>
            <ul className="space-y-2 text-[14px] text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('پاسخ به پرسش‌های متداول')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  پاسخ به پرسش‌های متداول
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('رویه بازگرداندن کالا')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  رویه بازگرداندن کالا
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('حریم خصوصی')}
                  className="hover:text-primary transition-colors duration-150 cursor-pointer"
                >
                  حریم خصوصی
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-[14px] font-semibold">از تخفیف‌ها باخبر شوید</h3>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="ایمیل خود را وارد کنید"
                aria-label="ایمیل خود را وارد کنید"
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-3 py-2 text-[14px] focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <button
                type="submit"
                className="bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                ثبت
              </button>
            </form>
            {subscribed && (
              <p className="text-[12px] font-semibold text-tertiary flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>ایمیل شما با موفقیت در خبرنامه تخفیف‌های نواکالا ثبت شد.</span>
              </p>
            )}

            <div className="flex items-center gap-3 pt-2">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-xl border border-outline-variant/50 flex flex-col items-center justify-center text-[10px] font-semibold text-on-surface-variant">
                <span className="material-symbols-outlined text-tertiary">verified_user</span>
                <span>اینماد</span>
              </div>
              <div className="w-16 h-16 bg-surface-container-lowest rounded-xl border border-outline-variant/50 flex flex-col items-center justify-center text-[10px] font-semibold text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary">security</span>
                <span>پرداخت امن</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-outline-variant/50 text-center text-[12px] text-on-surface-variant">
          تمامی حقوق این وب‌سایت متعلق به فروشگاه آنلاین نواکالا می‌باشد.
        </div>
      </div>
    </footer>
  );
};
