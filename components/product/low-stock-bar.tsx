"use client";

import { motion } from "motion/react";

export const LOW_STOCK_THRESHOLD = 10;

export function LowStockBar({ stock, className }: { stock: number; className?: string }) {
  if (stock > LOW_STOCK_THRESHOLD) return null;

  return (
    <div className={className}>
      {stock === 0 ? (
        <p className="text-sm font-bold text-[#b4432a]">Sold out</p>
      ) : (
        <p className="text-sm font-medium">
          Hurry, only <span className="font-bold">{stock}</span>{" "}
          {stock === 1 ? "item" : "items"} left in stock!
        </p>
      )}
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(stock / LOW_STOCK_THRESHOLD) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="h-full rounded-full bg-secondary"
        />
      </div>
    </div>
  );
}
