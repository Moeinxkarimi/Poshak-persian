import React, { useEffect, useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  userName: string | null;
  onLogin: (name: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  userName,
  onLogin,
  onLogout,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'کاربر نواکالا';
    onLogin(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری نواکالا"
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 w-full max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
          <span className="text-[20px] font-extrabold text-primary">نواکالا</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1 rounded-lg hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {userName ? (
          <div className="space-y-4 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-primary-fixed/50 text-primary flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[32px]">person</span>
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-on-surface">خوش آمدید، {userName}</h2>
              <p className="text-[13px] text-on-surface-variant mt-1">
                حساب کاربری شما فعال است و سبد خریدتان ذخیره می‌شود.
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                ادامه خرید
              </button>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl border border-outline-variant text-[13px] font-bold text-on-surface-variant hover:text-error hover:border-error transition-colors cursor-pointer"
              >
                خروج
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="text-[18px] font-bold text-on-surface">ورود | ثبت‌نام</h2>
              <p className="text-[13px] text-on-surface-variant mt-1">
                سلام! لطفاً نام و شماره موبایل خود را برای ورود به نواکالا وارد کنید.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-on-surface-variant block">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="مثلاً: سارا رضایی"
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
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="09123456789"
                pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}"
                title="شماره موبایل باید ۱۱ رقم باشد"
                className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2.5 text-[14px] text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-container hover:bg-primary text-on-primary-container text-[14px] font-bold py-3 rounded-xl transition-colors cursor-pointer"
            >
              ورود به نواکالا
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
