"use client";

import * as React from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import {
  PRODUCT_TABS,
  getProductsByTab,
  type ProductCollectionTab,
} from "@/lib/data/products";
import { ProductCard } from "@/components/product/product-card";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
};

export function ProductLineup({ title = "The Festive Lineup" }: { title?: string }) {
  const [activeTab, setActiveTab] = React.useState<ProductCollectionTab>(PRODUCT_TABS[0].id);
  const products = getProductsByTab(activeTab);

  return (
    <section
      aria-labelledby="product-lineup-title"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="product-lineup-title"
          className="font-heading text-2xl text-foreground sm:text-3xl"
        >
          {title}
        </h2>

        <div role="tablist" aria-label="Product groups" className="flex items-center gap-6">
          {PRODUCT_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-1.5 text-sm font-bold transition-colors cursor-pointer ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="product-lineup-tab"
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-secondary"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={activeTab}
          role="tabpanel"
          variants={grid}
          initial="hidden"
          animate="show"
          exit="exit"
          className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5"
        >
          {products.map((product) => (
            <motion.li key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}
