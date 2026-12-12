import pricesConfig from '../config/prices.json';
import type { Locale } from '../i18n/routes';

export type CurrencyCode = keyof typeof pricesConfig.currencies;

export interface FormattedPrice {
  currency: CurrencyCode;
  amount: number;
  numericString: string;
  formatted: string;
  refundDays: number;
  hasVoluntaryRefund: boolean;
}

export function getPriceForLocale(locale: Locale): FormattedPrice {
  const currency = (pricesConfig.byLocale[locale] || 'EUR') as CurrencyCode;
  const spec = pricesConfig.currencies[currency];
  const fixed = spec.amount.toFixed(2);
  const localizedNumber = spec.decimalSeparator === ',' ? fixed.replace('.', ',') : fixed;
  const formatted = spec.position === 'before' ? `${spec.symbol}${localizedNumber}` : `${localizedNumber} ${spec.symbol}`;
  const refundDays = Number(pricesConfig.refundDays) || 0;
  return {
    currency,
    amount: spec.amount,
    numericString: fixed,
    formatted,
    refundDays,
    hasVoluntaryRefund: refundDays > 0
  };
}

export function getAllCurrencySummary(): Record<CurrencyCode, string> {
  const result = {} as Record<CurrencyCode, string>;
  for (const key of Object.keys(pricesConfig.currencies) as CurrencyCode[]) {
    const spec = pricesConfig.currencies[key];
    const fixed = spec.amount.toFixed(2);
    const num = spec.decimalSeparator === ',' ? fixed.replace('.', ',') : fixed;
    result[key] = spec.position === 'before' ? `${spec.symbol}${num}` : `${num} ${spec.symbol}`;
  }
  return result;
}
