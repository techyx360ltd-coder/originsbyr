"use client";

import * as React from "react";
import { type CurrencyCode, useCurrencyStore } from "@/store/currency-store";

// Comma for thousands, dot for decimals, two decimal places (e.g. ₦50,000.00)
export const formatAmount = (amount: number, code: CurrencyCode) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

export function Price({ prices }: { prices: Record<CurrencyCode, number> }) {
  const currency = useCurrencyStore((s) => s.currency);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const code: CurrencyCode = mounted ? currency : "NGN";

  return <>{formatAmount(prices[code], code)}</>;
}
