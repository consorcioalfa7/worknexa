/**
 * WorkNexa Ltd — Currency configuration
 *
 * Initial display currency is GBP. Architecture supports future
 * GBP / EUR / USD / BRL. We do NOT implement unreliable geolocation.
 */

import { CurrencyCode, currencySymbols, defaultCurrency } from "./pricing";

export const currencies = {
  default: defaultCurrency,
  supported: ["GBP", "EUR", "USD", "BRL"] as CurrencyCode[],
  symbols: currencySymbols,
};

export type { CurrencyCode };
