export type CategoryKey =
  | 'all'
  | 'mobile'
  | 'digital'
  | 'fashion'
  | 'home'
  | 'beauty'
  | 'sports'
  | 'books'
  | 'supermarket';

export interface Product {
  id: number;
  title: string;
  brand: string;
  price: number;
  oldPrice: number;
  discount: number;
  rating: string;
  ratingValue: number;
  reviews: string;
  category: 'digital' | 'home' | 'fashion';
  filterCategory: CategoryKey;
  imageSrc?: string;
  visualKind?: 'laptop' | 'vacuum' | 'airfryer' | 'sneaker';
  alt: string;
  warranty: string;
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
  description: string;
  inStock: boolean;
}

export interface CategoryShortcut {
  id: CategoryKey;
  label: string;
  icon: string;
  bgClass: string;
  hoverBgClass: string;
  targetSection: string;
}

export interface BrandItem {
  id: string;
  name: string;
  tagline: string;
}

export interface HeroSlide {
  id: number;
  badge: string;
  badgeClass: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  filterCategory?: CategoryKey;
  imageSrc?: string;
  bannerKind?: 'lifestyle';
  alt: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'گوشی موبایل سامسونگ مدل Galaxy S24 Ultra ظرفیت ۲۵۶ گیگابایت',
    brand: 'سامسونگ',
    price: 64500000,
    oldPrice: 69000000,
    discount: 7,
    rating: '۴.۸',
    ratingValue: 4.8,
    reviews: '۱۲۴',
    category: 'digital',
    filterCategory: 'mobile',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/product_smartphone_1797491419688.jpg`,
    alt: 'گوشی موبایل پرچمدار سامسونگ Galaxy S24 Ultra با بدنه تیتانیوم خاکستری',
    warranty: 'گارانتی ۱۸ ماهه داریا همراه پایتخت',
    colors: [
      { name: 'تیتانیوم خاکستری', hex: '#717378' },
      { name: 'تیتانیوم مشکی', hex: '#232528' },
      { name: 'تیتانیوم بنفش', hex: '#635c75' },
    ],
    specs: [
      { label: 'حافظه داخلی', value: '۲۵۶ گیگابایت' },
      { label: 'مقدار رم', value: '۱۲ گیگابایت' },
      { label: 'اندازه صفحه نمایش', value: '۶.۸ اینچ Dynamic AMOLED 2X' },
      { label: 'دوربین اصلی', value: '۲۰۰ مگاپیکسل + قلم S Pen' },
    ],
    description:
      'پرچمدار سری S سامسونگ با فریم تیتانیومی مقاوم، نمایشگر ضدانعکاس، پردازنده اسنپدراگون نسل سوم و قابلیت‌های هوشمند پردازش تصویر.',
    inStock: true,
  },
  {
    id: 2,
    title: 'هدفون بی‌سیم اپل مدل AirPods Pro 2nd Generation',
    brand: 'اپل',
    price: 11800000,
    oldPrice: 13200000,
    discount: 11,
    rating: '۴.۹',
    ratingValue: 4.9,
    reviews: '۳۱۰',
    category: 'digital',
    filterCategory: 'digital',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/product_earbuds_1797491416706.jpg`,
    alt: 'هدفون بی‌سیم اپل AirPods Pro نسل دوم به همراه محفظه شارژ سفید',
    warranty: 'گارانتی ۱۲ ماهه شرکتی نواکالا',
    colors: [{ name: 'سفید', hex: '#f4f4f5' }],
    specs: [
      { label: 'نوع اتصال', value: 'بلوتوث ۵.۳ بی‌سیم' },
      { label: 'حذف نویز فعال', value: 'ANC نسل دوم تا ۲ برابر قوی‌تر' },
      { label: 'درگاه شارژ', value: 'USB-C و MagSafe' },
      { label: 'شارژدهی کلی', value: 'تا ۳۰ ساعت با کیس شارژ' },
    ],
    description:
      'تجربه صدای فضایی فراگیر با تراشه اختصاصی H2، قابلیت Adaptive Audio و مقاومت در برابر تعریق و پاشش آب با استاندارد IP54.',
    inStock: true,
  },
  {
    id: 3,
    title: 'ساعت هوشمند شیائومی مدل Watch S3 بند سیلیکونی',
    brand: 'شیائومی',
    price: 6200000,
    oldPrice: 7100000,
    discount: 13,
    rating: '۴.۶',
    ratingValue: 4.6,
    reviews: '۸۹',
    category: 'digital',
    filterCategory: 'digital',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/product_smartwatch_1797491419945.jpg`,
    alt: 'ساعت هوشمند شیائومی Watch S3 با صفحه دایره‌ای مشکی مات و بند سیلیکونی',
    warranty: 'گارانتی ۱۸ ماهه تسکو',
    colors: [
      { name: 'مشکی مات', hex: '#1f2023' },
      { name: 'نقره‌ای', hex: '#d4d6db' },
    ],
    specs: [
      { label: 'صفحه نمایش', value: '۱.۴۳ اینچ AMOLED' },
      { label: 'مقاومت در برابر آب', value: '۵ اتمسفر (5ATM)' },
      { label: 'عمر باتری', value: 'تا ۱۵ روز استفاده معمولی' },
      { label: 'امکانات ورزشی', value: 'بیش از ۱۵۰ حالت ورزشی + GPS دوگانه' },
    ],
    description:
      'طراحی کلاسیک با قابلیت تعویض قاب دور ساعت، پشتیبانی از مکالمه بلوتوثی، پایش دقیق ضربان قلب و اکسیژن خون.',
    inStock: true,
  },
  {
    id: 4,
    title: 'اسپرسوساز دلونگی مدل EC685 با بدنه استیل',
    brand: 'دلونگی',
    price: 12400000,
    oldPrice: 14000000,
    discount: 11,
    rating: '۴.۷',
    ratingValue: 4.7,
    reviews: '۲۱۵',
    category: 'home',
    filterCategory: 'home',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/product_espresso_1797491419837.jpg`,
    alt: 'دستگاه اسپرسوساز تمام استیل مدل EC685 روی سطح سنگی روشن',
    warranty: 'گارانتی ۲۴ ماهه نواکالا سرویس',
    colors: [
      { name: 'نقره‌ای استیل', hex: '#c8ccd0' },
      { name: 'مشکی', hex: '#232528' },
      { name: 'قرمز', hex: '#ba042e' },
    ],
    specs: [
      { label: 'فشار بخار', value: '۱۵ بار واقعی' },
      { label: 'توان مصرفی', value: '۱۳۵۰ وات' },
      { label: 'ظرفیت مخزن آب', value: '۱.۱ لیتر قابل جدا شدن' },
      { label: 'نازل بخار', value: 'حرفه‌ای برای فوم شیر و کاپوچینو' },
    ],
    description:
      'اسپرسوساز کم‌عرض و قدرتمند با سیستم گرمایش سریع Thermoblock، بدنه استیل ضدزنگ و قابلیت تنظیم دمای آب برای عصاره‌گیری حرفه‌ای.',
    inStock: true,
  },
  {
    id: 5,
    title: 'لپ‌تاپ اپل مدل MacBook Air M3 13.6 inch',
    brand: 'اپل',
    price: 78900000,
    oldPrice: 82500000,
    discount: 4,
    rating: '۴.۹',
    ratingValue: 4.9,
    reviews: '۶۷',
    category: 'digital',
    filterCategory: 'digital',
    visualKind: 'laptop',
    alt: 'لپ‌تاپ فوق باریک اپل مک‌بوک ایر M3 با بدنه آلومینیومی نقره‌ای',
    warranty: 'گارانتی ۱۸ ماهه الماس رایان',
    colors: [
      { name: 'نقره‌ای', hex: '#d7dadf' },
      { name: 'سرمه‌ای تیره', hex: '#273043' },
      { name: 'خاکستری فضایی', hex: '#5f6368' },
    ],
    specs: [
      { label: 'تراشه', value: 'Apple M3 8-Core CPU' },
      { label: 'حافظه رم / SSD', value: '۸ گیگابایت / ۲۵۶ گیگابایت SSD' },
      { label: 'نمایشگر', value: '۱۳.۶ اینچ Liquid Retina' },
      { label: 'شارژدهی باتری', value: 'تا ۱۸ ساعت پخش ویدیو' },
    ],
    description:
      'سبک‌ترین و سریع‌ترین لپ‌تاپ روزمره اپل با طراحی بدون فن و بی‌صدا، دوربین ۱۰۸۰p FaceTime و پورت شارژ MagSafe 3.',
    inStock: true,
  },
  {
    id: 6,
    title: 'جاروبرقی رباتیک شیائومی مدل S10 Plus',
    brand: 'شیائومی',
    price: 18500000,
    oldPrice: 21000000,
    discount: 12,
    rating: '۴.۵',
    ratingValue: 4.5,
    reviews: '۵۴',
    category: 'home',
    filterCategory: 'home',
    visualKind: 'vacuum',
    alt: 'جاروبرقی رباتیک هوشمند شیائومی مدل S10 Plus به رنگ سفید مینیمال',
    warranty: 'گارانتی ۱۸ ماهه حامی سرویس',
    colors: [{ name: 'سفید', hex: '#f1f3f5' }],
    specs: [
      { label: 'قدرت مکش', value: '۴۰۰۰ پاسکال' },
      { label: 'سیستم مسیریابی', value: 'لیزری LDS سه‌بعدی با تشخیص موانع' },
      { label: 'قابلیت تی‌کشی', value: 'پدهای چرخان دوگانه با فشار کنترل‌شده' },
      { label: 'ظرفیت باتری', value: '۵۲۰۰ میلی‌آمپر ساعت' },
    ],
    description:
      'نظافت هوشمند خانه با نقشه‌برداری دقیق چندطبقه، تشخیص خودکار فرش و کنترل کامل از طریق اپلیکیشن Mi Home.',
    inStock: true,
  },
  {
    id: 7,
    title: 'سرخ‌کن بدون روغن فیلیپس مدل HD9270 ظرفیت ۶.۲ لیتر',
    brand: 'فیلیپس',
    price: 9800000,
    oldPrice: 11200000,
    discount: 13,
    rating: '۴.۸',
    ratingValue: 4.8,
    reviews: '۴۱۲',
    category: 'home',
    filterCategory: 'home',
    visualKind: 'airfryer',
    alt: 'سرخ‌کن بدون روغن دیجیتال فیلیپس مدل HD9270 با ظرفیت بزرگ خانوادگی',
    warranty: 'گارانتی ۲۴ ماهه شکوفا الکتریک',
    colors: [{ name: 'مشکی براق', hex: '#1c1d20' }],
    specs: [
      { label: 'ظرفیت سبد', value: '۶.۲ لیتر (مناسب ۵ تا ۶ نفر)' },
      { label: 'توان مصرفی', value: '۲۰۰۰ وات با فناوری Rapid Air' },
      { label: 'برنامه‌های پخت', value: '۷ برنامه پیش‌فرض لمسی' },
      { label: 'شست‌وشو', value: 'قطعات قابل شست‌وشو در ماشین ظرفشویی' },
    ],
    description:
      'تهیه غذاهای ترد و سالم با ۹۰ درصد چربی کمتر به کمک فناوری گردش هوای سریع ستاره‌ای و صفحه نمایش لمسی دقیق.',
    inStock: true,
  },
  {
    id: 8,
    title: 'کفش پیاده‌روی مردانه نایکی مدل Revolution 6',
    brand: 'نایکی',
    price: 4300000,
    oldPrice: 4900000,
    discount: 12,
    rating: '۴.۴',
    ratingValue: 4.4,
    reviews: '۹۸',
    category: 'fashion',
    filterCategory: 'fashion',
    visualKind: 'sneaker',
    alt: 'کفش ورزشی و پیاده‌روی نایکی مدل Revolution 6 مشکی و سفید',
    warranty: 'ضمانت اصالت و ۷ روز مهلت بازگشت کالا',
    colors: [
      { name: 'مشکی و سفید', hex: '#232528' },
      { name: 'سرمه‌ای', hex: '#2b3a67' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'مش تنفس‌پذیر مهندسی‌شده' },
      { label: 'زیره میانی', value: 'فوم نرم ضربه‌گیر EVA' },
      { label: 'کاربری', value: 'پیاده‌روی روزمره و دویدن سبک' },
      { label: 'سایزبندی موجود', value: '۴۱ تا ۴۴' },
    ],
    description:
      'راحتی بی‌نظیر در گام‌های روزمره با رویه سبک و تنفس‌پذیر، انعطاف‌پذیری بالا در پنجه و زیره مقاوم در برابر سایش.',
    inStock: true,
  },
];

export const CATEGORY_SHORTCUTS: CategoryShortcut[] = [
  {
    id: 'mobile',
    label: 'موبایل',
    icon: 'smartphone',
    bgClass: 'bg-primary-fixed/50 text-primary',
    hoverBgClass: 'group-hover:bg-primary-container group-hover:text-on-primary-container',
    targetSection: '#popular-products',
  },
  {
    id: 'digital',
    label: 'کالای دیجیتال',
    icon: 'laptop_mac',
    bgClass: 'bg-secondary-fixed/60 text-secondary',
    hoverBgClass: 'group-hover:bg-secondary group-hover:text-on-secondary',
    targetSection: '#digital-category',
  },
  {
    id: 'fashion',
    label: 'مد و پوشاک',
    icon: 'checkroom',
    bgClass: 'bg-primary-fixed/50 text-primary',
    hoverBgClass: 'group-hover:bg-primary-container group-hover:text-on-primary-container',
    targetSection: '#popular-products',
  },
  {
    id: 'home',
    label: 'خانه و آشپزخانه',
    icon: 'kitchen',
    bgClass: 'bg-tertiary-fixed/50 text-tertiary',
    hoverBgClass: 'group-hover:bg-tertiary group-hover:text-on-tertiary',
    targetSection: '#home-appliances',
  },
  {
    id: 'beauty',
    label: 'زیبایی و سلامت',
    icon: 'spa',
    bgClass: 'bg-primary-fixed/50 text-primary',
    hoverBgClass: 'group-hover:bg-primary-container group-hover:text-on-primary-container',
    targetSection: '#popular-products',
  },
  {
    id: 'sports',
    label: 'ورزش و سفر',
    icon: 'hiking',
    bgClass: 'bg-secondary-fixed/60 text-secondary',
    hoverBgClass: 'group-hover:bg-secondary group-hover:text-on-secondary',
    targetSection: '#popular-products',
  },
  {
    id: 'books',
    label: 'کتاب و لوازم‌تحریر',
    icon: 'menu_book',
    bgClass: 'bg-tertiary-fixed/50 text-tertiary',
    hoverBgClass: 'group-hover:bg-tertiary group-hover:text-on-tertiary',
    targetSection: '#popular-products',
  },
  {
    id: 'supermarket',
    label: 'سوپرمارکت',
    icon: 'local_grocery_store',
    bgClass: 'bg-primary-fixed/50 text-primary',
    hoverBgClass: 'group-hover:bg-primary-container group-hover:text-on-primary-container',
    targetSection: '#supermarket',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    badge: 'فروش ویژه تابستانه',
    badgeClass: 'bg-primary-container text-on-primary-container',
    title: 'جشنواره بزرگ تکنولوژی نواکالا',
    subtitle: 'تا ۴۰ درصد تخفیف ویژه روی جدیدترین گوشی‌های هوشمند و گجت‌های دیجیتال',
    ctaLabel: 'مشاهده پیشنهادها',
    ctaHref: '#special-offers',
    filterCategory: 'digital',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/hero_tech_banner_1797491416398.jpg`,
    alt: 'جشنواره بزرگ تکنولوژی نواکالا با گوشی پرچمدار، هدفون بی‌سیم و ساعت هوشمند',
  },
  {
    id: 1,
    badge: 'خانه و آشپزخانه',
    badgeClass: 'bg-tertiary text-on-tertiary',
    title: 'نوسازی آشپزخانه با برندهای برتر',
    subtitle: 'ارسال فوری و ضمانت اصالت کالا برای تمام لوازم خانگی برقی',
    ctaLabel: 'خرید آنلاین',
    ctaHref: '#home-appliances',
    filterCategory: 'home',
    imageSrc: `${import.meta.env.BASE_URL}src/assets/images/hero_kitchen_banner_1797491419626.jpg`,
    alt: 'آشپزخانه مدرن با اسپرسوساز استیل و لوازم برقی آشپزخانه',
  },
  {
    id: 2,
    badge: 'مد و پوشاک',
    badgeClass: 'bg-secondary text-on-secondary',
    title: 'کالکشن جدید استایل روزمره',
    subtitle: 'تنوع بی‌نظیر پوشاک، کیف و کفش از برندهای معتبر داخلی و خارجی',
    ctaLabel: 'کشف استایل جدید',
    ctaHref: '#popular-products',
    filterCategory: 'fashion',
    bannerKind: 'lifestyle',
    alt: 'کالکشن جدید استایل روزمره، کفش ورزشی و اکسسوری‌های مدرن',
  },
];

export const BRANDS: BrandItem[] = [
  { id: 'سامسونگ', name: 'سامسونگ', tagline: 'موبایل و دیجیتال' },
  { id: 'اپل', name: 'اپل', tagline: 'مک‌بوک و ایرپاد' },
  { id: 'شیائومی', name: 'شیائومی', tagline: 'خانه هوشمند' },
  { id: 'سونی', name: 'سونی', tagline: 'صوتی و گیمینگ' },
  { id: 'دلونگی', name: 'دلونگی', tagline: 'قهوه‌ساز و اسپرسوساز' },
  { id: 'فیلیپس', name: 'فیلیپس', tagline: 'لوازم خانگی و دیجیتال' },
  { id: 'نایکی', name: 'نایکی', tagline: 'ورزش و استایل' },
];

export const CITIES: string[] = [
  'تهران',
  'مشهد',
  'اصفهان',
  'شیراز',
  'تبریز',
  'کرج',
  'اهواز',
  'رشت',
];
