import React, { useEffect } from 'react';
import { CITIES } from '../data/catalog';

interface CityModalProps {
  isOpen: boolean;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  onClose: () => void;
}

export const CityModal: React.FC<CityModalProps> = ({
  isOpen,
  selectedCity,
  onSelectCity,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="انتخاب شهر"
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <h2 className="text-[16px] font-bold text-on-surface">انتخاب شهر محل تحویل</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1 rounded-lg hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="text-[13px] text-on-surface-variant">
          با انتخاب شهر خود، زمان ارسال فوری و موجودی کالاهای انبار نزدیک‌تر نمایش داده می‌شود.
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          {CITIES.map((city) => {
            const active = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`py-2.5 px-4 rounded-xl border text-[14px] font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                  active
                    ? 'border-primary bg-primary-fixed/40 text-primary'
                    : 'border-outline-variant/50 bg-surface-container-low text-on-surface hover:border-primary/60'
                }`}
              >
                <span>{city}</span>
                {active && <span className="material-symbols-outlined text-[18px]">check</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
