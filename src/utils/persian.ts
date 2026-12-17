const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  return value.toString().replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatNumber(num: number): string {
  return toPersianDigits(num.toLocaleString('en-US'));
}

export function formatPrice(price: number): string {
  return `${formatNumber(price)} تومان`;
}
