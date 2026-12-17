import React, { useEffect } from 'react';

interface InfoModalProps {
  topic: string | null;
  onClose: () => void;
}

const TOPIC_CONTENT: Record<string, string> = {
  'درباره نواکالا':
    'فروشگاه اینترنتی نواکالا با هدف ارائه تجربه خرید سریع، مطمئن و شفاف در دسته‌بندی‌های کالای دیجیتال، لوازم خانگی، مد و پوشاک و سوپرمارکت آنلاین فعالیت می‌کند.',
  'تماس با ما':
    'پشتیبانی مشتریان نواکالا در تمامی روزهای هفته از ساعت ۸ تا ۲۲ آماده پاسخگویی به پرسش‌های شماست. نشانی دفتر مرکزی: تهران، بلوار نلسون ماندلا، پلاک ۴۲.',
  'فرصت‌های شغلی':
    'تیم مهندسی، محصول و لجستیک نواکالا همواره پذیرای همکاران خلاق و متخصص در حوزه‌های توسعه نرم‌افزار، طراحی تجربه کاربری و عملیات ارسال است.',
  'پاسخ به پرسش‌های متداول':
    'تمامی سفارش‌های بالای ۵۰۰ هزار تومان در شهرهای منتخب با ارسال رایگان و امکان رهگیری لحظه‌ای تحویل داده می‌شوند.',
  'رویه بازگرداندن کالا':
    'در صورت مغایرت مشخصات فنی یا وجود ایراد ظاهری، تا ۷ روز پس از تحویل کالا امکان ثبت درخواست مرجوعی و بازگشت وجه وجود دارد.',
  'حریم خصوصی':
    'اطلاعات حساب کاربری و نشانی‌های ثبت‌شده مشتریان صرفاً برای پردازش سفارش‌ها و ارسال مرسولات استفاده شده و محرمانه باقی می‌ماند.',
};

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={topic}
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
          <h2 className="text-[16px] font-bold text-on-surface">{topic}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1 rounded-lg hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="text-[14px] leading-relaxed text-on-surface-variant">
          {TOPIC_CONTENT[topic] ?? 'اطلاعات تکمیلی این بخش از طریق پشتیبانی نواکالا در دسترس است.'}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[13px] font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          متوجه شدم
        </button>
      </div>
    </div>
  );
};
