"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/components/theme-provider";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Transition,
  type Variants,
} from "motion/react";
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import {
  CURRENCIES,
  type CurrencyCode,
  useCurrencyStore,
} from "@/store/currency-store";
import { ACCESSORIES_MENU, COLLECTIONS_MENU } from "@/lib/data/navigation";
import { MegaMenu } from "@/components/layout/mega-menu";
import { selectCartCount, useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useAccountStore } from "@/store/account-store";

type MegaMenuKey = "collections" | "accessories";

const MEGA_MENUS = {
  collections: COLLECTIONS_MENU,
  accessories: ACCESSORIES_MENU,
} as const;

const OTHERS_LINKS = [
  { label: "About", href: "/about" },
  { label: "Gift cards", href: "/gift-cards" },
  { label: "Size chart", href: "/size-chart" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

const NAV_LINKS: Array<{
  label: string;
  href?: string;
  mega?: MegaMenuKey;
  dropdown?: typeof OTHERS_LINKS;
}> = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/shop", mega: "collections" },
  { label: "Accessories", href: "/shop?category=accessories", mega: "accessories" },
  { label: "Try on", href: "/try-on" },
  { label: "Others", dropdown: OTHERS_LINKS },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const iconSpring: Transition = { type: "spring", stiffness: 500, damping: 28 };
const lineSpring: Transition = { type: "spring", stiffness: 420, damping: 30 };
const drawerSpring: Transition = { type: "spring", stiffness: 320, damping: 36 };

const topLine: Variants = {
  closed: { y: 0, rotate: 0, width: "100%" },
  open: { y: 6, rotate: 45, width: "100%" },
};
const middleLine: Variants = {
  closed: { opacity: 1, scaleX: 1 },
  open: { opacity: 0, scaleX: 0 },
};
const bottomLine: Variants = {
  closed: { y: 0, rotate: 0, width: "60%" },
  open: { y: -6, rotate: -45, width: "100%" },
};

const drawerList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const drawerItem: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: lineSpring },
};

function MenuIcon({
  open,
  initial = false,
}: {
  open: boolean;
  initial?: false | "closed" | "open";
}) {
  return (
    <motion.span
      aria-hidden
      className="relative block h-[14px] w-5"
      initial={initial}
      animate={open ? "open" : "closed"}
      transition={lineSpring}
    >
      <motion.span
        variants={topLine}
        transition={lineSpring}
        className="absolute left-0 top-0 h-[2px] rounded-full bg-current"
      />
      <motion.span
        variants={middleLine}
        transition={lineSpring}
        className="absolute left-0 top-[6px] h-[2px] w-[80%] origin-left rounded-full bg-current"
      />
      <motion.span
        variants={bottomLine}
        transition={lineSpring}
        className="absolute left-0 top-[12px] h-[2px] rounded-full bg-current"
      />
    </motion.span>
  );
}

function SwapIcon({ swapKey, children }: { swapKey: string; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={swapKey}
        className="flex"
        initial={{ rotate: -90, scale: 0, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0, opacity: 0 }}
        transition={iconSpring}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

export function SiteHeader() {
  const { currency, setCurrency } = useCurrencyStore();
  const { resolvedTheme, setTheme } = useTheme();
  const cartCount = useCartStore(selectCartCount);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const openCart = useCartStore((s) => s.openCart);
  const openAccount = useAccountStore((s) => s.openAccount);
  const accountUser = useAccountStore((s) => s.user);
  const [mounted, setMounted] = React.useState(false);
  const [currencyOpen, setCurrencyOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [activeMega, setActiveMega] = React.useState<MegaMenuKey | null>(null);
  const [othersOpen, setOthersOpen] = React.useState(false);
  const [mobileOpenMega, setMobileOpenMega] = React.useState<MegaMenuKey | null>(null);
  const [mobileOpenCategory, setMobileOpenCategory] = React.useState<string | null>(null);
  const [mobileOthersOpen, setMobileOthersOpen] = React.useState(false);
  const currencyRef = React.useRef<HTMLDivElement>(null);
  const othersRef = React.useRef<HTMLDivElement>(null);
  const megaCloseTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const othersCloseTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = React.useCallback((key: MegaMenuKey) => {
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    setSearchOpen(false);
    setOthersOpen(false);
    setActiveMega(key);
  }, []);

  const scheduleMegaClose = React.useCallback(() => {
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = setTimeout(() => setActiveMega(null), 200);
  }, []);

  const closeMega = React.useCallback(() => {
    if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
    setActiveMega(null);
  }, []);

  const openOthers = React.useCallback(() => {
    if (othersCloseTimer.current) clearTimeout(othersCloseTimer.current);
    setSearchOpen(false);
    closeMega();
    setOthersOpen(true);
  }, [closeMega]);

  const scheduleOthersClose = React.useCallback(() => {
    if (othersCloseTimer.current) clearTimeout(othersCloseTimer.current);
    othersCloseTimer.current = setTimeout(() => setOthersOpen(false), 180);
  }, []);

  const closeOthers = React.useCallback(() => {
    if (othersCloseTimer.current) clearTimeout(othersCloseTimer.current);
    setOthersOpen(false);
  }, []);

  React.useEffect(
    () => () => {
      if (megaCloseTimer.current) clearTimeout(megaCloseTimer.current);
      if (othersCloseTimer.current) clearTimeout(othersCloseTimer.current);
    },
    []
  );

  const isDark = mounted && resolvedTheme === "dark";

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(event.target as Node)
      ) {
        setCurrencyOpen(false);
      }
      if (
        othersRef.current &&
        !othersRef.current.contains(event.target as Node)
      ) {
        setOthersOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setCurrencyOpen(false);
        setActiveMega(null);
        setOthersOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  const handleSelectCurrency = (code: CurrencyCode) => {
    setCurrency(code);
    setCurrencyOpen(false);
  };

  const toggleMenu = () => {
    setSearchOpen(false);
    setMobileMenuOpen((prev) => !prev);
  };

  const toggleSearch = () => {
    setMobileMenuOpen(false);
    closeMega();
    setSearchOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setMobileOpenMega(null);
    setMobileOpenCategory(null);
    setMobileOthersOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Top Header — Secondary Colour (#DCA95F), scrolls away on scroll */}
      <div className="relative z-[60] w-full bg-secondary text-secondary-foreground border-b border-primary/15">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-[11px] font-medium tracking-[0.14em] uppercase">
            <p className="font-sans font-bold normal-case tracking-wide text-xs">
              MyRhobes
            </p>

            <p className="hidden md:block text-center truncate">
              Complimentary shipping on orders over ₦150,000.00
            </p>

            <div className="flex items-center gap-3">
              <div className="relative flex items-center" ref={currencyRef}>
                <button
                  type="button"
                  onClick={() => setCurrencyOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-secondary-foreground hover:opacity-75 transition-opacity cursor-pointer"
                  aria-expanded={currencyOpen}
                  aria-label="Select currency"
                >
                  <span>{activeCurrency.code}</span>
                  <span className="opacity-75">({activeCurrency.symbol})</span>
                  <ChevronDown
                    className={`size-3 transition-transform duration-200 ${
                      currencyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {currencyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-1.5 w-32 rounded-md border border-secondary/30 bg-primary py-1 text-primary-foreground shadow-lg z-50"
                    >
                      {CURRENCIES.map((option) => (
                        <button
                          key={option.code}
                          type="button"
                          onClick={() => handleSelectCurrency(option.code)}
                          className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs tracking-wider transition-colors cursor-pointer ${
                            option.code === currency
                              ? "bg-secondary/20 text-secondary font-semibold"
                              : "text-primary-foreground/85 hover:bg-white/5 hover:text-secondary"
                          }`}
                        >
                          <span>{option.code}</span>
                          <span className="opacity-75">{option.symbol}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <span
                aria-hidden
                className="hidden sm:block h-3.5 w-px bg-secondary-foreground/25"
              />

              <div className="hidden sm:flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center justify-center text-secondary-foreground hover:opacity-70 transition-opacity"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Header — Primary Colour (#211008), stays fixed on scroll */}
        <header className="sticky top-0 z-50 w-full">
          <div className="relative bg-primary text-primary-foreground border-b border-secondary/20">
          <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Left: Menu Button + Logo */}
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                onClick={toggleMenu}
                whileTap={{ scale: 0.88 }}
                className="inline-flex lg:hidden items-center justify-center rounded-full p-2.5 text-primary-foreground/90 hover:text-secondary transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-drawer"
              >
                <MenuIcon open={mobileMenuOpen} />
              </motion.button>

              <Link href="/" aria-label="Origins by R home" className="inline-flex">
                <Image
                  src="/images/logo.png"
                  alt="Origins by R"
                  width={146}
                  height={76}
                  priority
                  className="h-10 w-auto sm:h-[52px]"
                />
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {NAV_LINKS.map((link) => {
                if (link.dropdown) {
                  return (
                    <div
                      key={link.label}
                      ref={othersRef}
                      className="relative"
                      onMouseEnter={openOthers}
                      onMouseLeave={scheduleOthersClose}
                    >
                      <button
                        type="button"
                        onClick={() => (othersOpen ? closeOthers() : openOthers())}
                        aria-haspopup="true"
                        aria-expanded={othersOpen}
                        aria-controls="others-dropdown"
                        className={`font-heading relative inline-flex items-center gap-1 py-1 text-base font-normal tracking-[0.16em] uppercase transition-colors cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-secondary after:transition-all after:duration-300 ${
                          othersOpen
                            ? "text-secondary after:w-full"
                            : "text-primary-foreground/90 hover:text-secondary after:w-0 hover:after:w-full"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`size-3.5 transition-transform duration-300 ${
                            othersOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {othersOpen && (
                          <motion.div
                            id="others-dropdown"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="absolute left-0 top-full mt-3 w-48 rounded-md border border-secondary/25 bg-background py-1.5 text-foreground shadow-xl z-50"
                          >
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeOthers}
                                className="block px-4 py-2 text-sm font-medium tracking-wide text-foreground/85 hover:bg-muted hover:text-secondary transition-colors"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (!link.mega) {
                  return (
                    <Link
                      key={link.label}
                      href={link.href!}
                      className="font-heading relative py-1 text-base font-normal tracking-[0.16em] uppercase text-primary-foreground/90 hover:text-secondary transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {link.label}
                    </Link>
                  );
                }

                const megaKey = link.mega;
                const isOpen = activeMega === megaKey;

                return (
                  <Link
                    key={link.label}
                    href={link.href!}
                    onMouseEnter={() => openMega(megaKey)}
                    onMouseLeave={scheduleMegaClose}
                    onFocus={() => openMega(megaKey)}
                    onClick={closeMega}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`${megaKey}-mega-menu`}
                    className={`font-heading relative inline-flex items-center gap-1 py-1 text-base font-normal tracking-[0.16em] uppercase transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-secondary after:transition-all after:duration-300 ${
                      isOpen
                        ? "text-secondary after:w-full"
                        : "text-primary-foreground/90 hover:text-secondary after:w-0 hover:after:w-full"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: Action Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <motion.button
                type="button"
                onClick={toggleSearch}
                whileTap={{ scale: 0.88 }}
                className={`inline-flex items-center justify-center rounded-full p-2 transition-colors cursor-pointer ${
                  searchOpen
                    ? "text-secondary"
                    : "text-primary-foreground/85 hover:text-secondary"
                }`}
                aria-label={searchOpen ? "Close search" : "Search"}
                aria-expanded={searchOpen}
              >
                <SwapIcon swapKey={searchOpen ? "close" : "search"}>
                  {searchOpen ? (
                    <X className="size-[18px]" />
                  ) : (
                    <Search className="size-[18px]" />
                  )}
                </SwapIcon>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                whileTap={{ scale: 0.88 }}
                className="inline-flex items-center justify-center rounded-full p-2 text-primary-foreground/85 hover:text-secondary transition-colors cursor-pointer"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                <SwapIcon swapKey={isDark ? "sun" : "moon"}>
                  {isDark ? (
                    <Sun className="size-[18px]" />
                  ) : (
                    <Moon className="size-[18px]" />
                  )}
                </SwapIcon>
              </motion.button>

              <Link
                href="/account/wishlist"
                className="relative hidden sm:inline-flex items-center justify-center rounded-full p-2 text-primary-foreground/85 hover:text-secondary transition-colors"
                aria-label={`Wishlist, ${mounted ? wishlistCount : 0} items`}
              >
                <Heart className="size-[18px]" />
                <motion.span
                  key={mounted ? wishlistCount : 0}
                  initial={mounted ? { scale: 1.6 } : false}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="absolute -right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground"
                >
                  {mounted ? Math.min(wishlistCount, 99) : 0}
                </motion.span>
              </Link>

              {mounted && accountUser ? (
                <Link
                  href="/account"
                  className="hidden sm:inline-flex items-center justify-center rounded-full p-2 text-primary-foreground/85 hover:text-secondary transition-colors"
                  aria-label="Account"
                >
                  <User className="size-[18px]" />
                </Link>
              ) : (
                <button
                  type="button"
                  data-account-trigger=""
                  onClick={openAccount}
                  className="hidden sm:inline-flex items-center justify-center rounded-full p-2 text-primary-foreground/85 hover:text-secondary transition-colors cursor-pointer"
                  aria-label="Account"
                  aria-haspopup="dialog"
                >
                  <User className="size-[18px]" />
                </button>
              )}

              <button
                type="button"
                onClick={openCart}
                className="relative inline-flex items-center justify-center rounded-full p-2 text-primary-foreground/85 hover:text-secondary transition-colors cursor-pointer"
                aria-label={`Open cart, ${mounted ? cartCount : 0} items`}
              >
                <ShoppingBag className="size-[18px]" />
                <motion.span
                  key={mounted ? cartCount : 0}
                  initial={mounted ? { scale: 1.6 } : false}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="absolute -right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground"
                >
                  {mounted ? Math.min(cartCount, 99) : 0}
                </motion.span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {activeMega && (
              <MegaMenu
                key={`${activeMega}-mega-menu`}
                id={`${activeMega}-mega-menu`}
                categories={MEGA_MENUS[activeMega]}
                onMouseEnter={() => openMega(activeMega)}
                onMouseLeave={scheduleMegaClose}
                onNavigate={closeMega}
              />
            )}
          </AnimatePresence>

          {/* Search Panel — overlays the page instead of pushing it */}
          <AnimatePresence>
            {searchOpen && (
              <>
                <motion.div
                  key="search-backdrop"
                  aria-hidden
                  onClick={() => setSearchOpen(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-[2px]"
                />
                <motion.div
                  key="search-panel"
                  initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
                  transition={drawerSpring}
                  className="absolute inset-x-0 top-full border-t border-secondary/15 bg-primary shadow-2xl"
                >
                  <form
                    action="/search"
                    role="search"
                    className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8"
                  >
                    <label htmlFor="site-search" className="sr-only">
                      Search
                    </label>
                    <div className="relative flex items-center gap-3 pb-2">
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ ...lineSpring, delay: 0.08 }}
                        className="flex"
                      >
                        <Search className="size-5 text-secondary" />
                      </motion.span>
                      <motion.input
                        id="site-search"
                        type="search"
                        name="q"
                        autoFocus
                        autoComplete="off"
                        placeholder="Search attire, accessories, collections..."
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ ...lineSpring, delay: 0.12 }}
                        className="w-full bg-transparent py-1 text-base sm:text-lg font-light tracking-wide text-primary-foreground placeholder:text-primary-foreground/45 focus:outline-none"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-primary-foreground/15" />
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-secondary"
                      />
                    </div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 }}
                      className="mt-3 hidden sm:block text-[11px] tracking-[0.14em] uppercase text-primary-foreground/50"
                    >
                      Press Enter to search · Esc to close
                    </motion.p>
                  </form>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Drawer — slides in from the left as a modal */}
        {mounted &&
          createPortal(
            <MotionConfig reducedMotion="user">
              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    key="mobile-drawer"
                    className="fixed inset-0 z-[100] lg:hidden"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                    id="mobile-drawer"
                  >
                    <motion.div
                      aria-hidden
                      onClick={closeMenu}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                    />

                    <motion.aside
                      initial={{ x: "-100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "-100%" }}
                      transition={drawerSpring}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={{ left: 0.5, right: 0 }}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -80 || info.velocity.x < -500) {
                          closeMenu();
                        }
                      }}
                      className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-primary text-primary-foreground shadow-2xl"
                    >
                      <div className="flex h-16 items-center justify-between border-b border-secondary/15 px-5">
                        <Link href="/" onClick={closeMenu} aria-label="Origins by R home">
                          <Image
                            src="/images/logo.png"
                            alt="Origins by R"
                            width={146}
                            height={76}
                            className="h-10 w-auto"
                          />
                        </Link>
                        <motion.button
                          type="button"
                          onClick={closeMenu}
                          whileTap={{ scale: 0.88 }}
                          className="inline-flex items-center justify-center rounded-full p-2.5 text-primary-foreground/90 hover:text-secondary transition-colors cursor-pointer"
                          aria-label="Close menu"
                        >
                          <MenuIcon open initial="closed" />
                        </motion.button>
                      </div>

                      <motion.ul
                        variants={drawerList}
                        initial="hidden"
                        animate="show"
                        className="flex flex-1 flex-col overflow-y-auto px-5 py-4"
                      >
                        {NAV_LINKS.map((link) => {
                          if (link.dropdown) {
                            return (
                              <motion.li
                                key={link.label}
                                variants={drawerItem}
                                className="border-b border-secondary/10"
                              >
                                <button
                                  type="button"
                                  onClick={() => setMobileOthersOpen((prev) => !prev)}
                                  aria-expanded={mobileOthersOpen}
                                  className={`font-heading flex w-full items-center justify-between py-4 text-base tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                                    mobileOthersOpen
                                      ? "text-secondary"
                                      : "text-primary-foreground/90 hover:text-secondary"
                                  }`}
                                >
                                  {link.label}
                                  <ChevronDown
                                    className={`size-4 text-secondary/70 transition-transform duration-300 ${
                                      mobileOthersOpen ? "rotate-180 text-secondary" : ""
                                    }`}
                                  />
                                </button>

                                <AnimatePresence initial={false}>
                                  {mobileOthersOpen && (
                                    <motion.ul
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                      className="overflow-hidden border-l border-secondary/20 ml-3 pl-3.5 pb-3"
                                    >
                                      {link.dropdown.map((item) => (
                                        <li key={item.href}>
                                          <Link
                                            href={item.href}
                                            onClick={closeMenu}
                                            className="block py-2 text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                                          >
                                            {item.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </motion.ul>
                                  )}
                                </AnimatePresence>
                              </motion.li>
                            );
                          }

                          if (!link.mega) {
                            return (
                              <motion.li key={link.label} variants={drawerItem}>
                                <Link
                                  href={link.href!}
                                  onClick={closeMenu}
                                  className="font-heading group flex items-center justify-between border-b border-secondary/10 py-4 text-base tracking-[0.18em] uppercase text-primary-foreground/90 hover:text-secondary transition-colors"
                                >
                                  {link.label}
                                  <ChevronRight className="size-4 text-secondary/70 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                              </motion.li>
                            );
                          }

                          const megaKey = link.mega;
                          const isMegaOpen = mobileOpenMega === megaKey;
                          const categories = MEGA_MENUS[megaKey];

                          return (
                            <motion.li
                              key={link.label}
                              variants={drawerItem}
                              className="border-b border-secondary/10"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setMobileOpenMega((prev) => (prev === megaKey ? null : megaKey));
                                  setMobileOpenCategory(null);
                                }}
                                aria-expanded={isMegaOpen}
                                className={`font-heading flex w-full items-center justify-between py-4 text-base tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                                  isMegaOpen
                                    ? "text-secondary"
                                    : "text-primary-foreground/90 hover:text-secondary"
                                }`}
                              >
                                {link.label}
                                <ChevronDown
                                  className={`size-4 text-secondary/70 transition-transform duration-300 ${
                                    isMegaOpen ? "rotate-180 text-secondary" : ""
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isMegaOpen && (
                                  <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden pb-3 pl-3"
                                  >
                                    {categories.map((category) => {
                                      const categoryKey = `${megaKey}:${category.slug}`;
                                      const isCatOpen = mobileOpenCategory === categoryKey;

                                      return (
                                        <li key={category.slug}>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setMobileOpenCategory((prev) =>
                                                prev === categoryKey ? null : categoryKey
                                              )
                                            }
                                            aria-expanded={isCatOpen}
                                            className={`font-heading flex w-full items-center justify-between py-2.5 text-sm font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                                              isCatOpen
                                                ? "text-secondary"
                                                : "text-primary-foreground/85 hover:text-secondary"
                                            }`}
                                          >
                                            {category.label}
                                            <ChevronDown
                                              className={`size-3.5 text-secondary/60 transition-transform duration-200 ${
                                                isCatOpen ? "rotate-180 text-secondary" : ""
                                              }`}
                                            />
                                          </button>

                                          <AnimatePresence initial={false}>
                                            {isCatOpen && (
                                              <motion.ul
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                                className="overflow-hidden border-l border-secondary/20 pl-3.5 pb-2"
                                              >
                                                {category.items.map((item) => (
                                                  <li key={`${item.label}-${item.href}`}>
                                                    <Link
                                                      href={item.href}
                                                      onClick={closeMenu}
                                                      className="block py-1.5 text-sm text-primary-foreground/75 hover:text-secondary transition-colors"
                                                    >
                                                      {item.label}
                                                    </Link>
                                                  </li>
                                                ))}
                                                <li>
                                                  <Link
                                                    href={category.href}
                                                    onClick={closeMenu}
                                                    className="inline-flex items-center gap-1 pt-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-secondary hover:opacity-80 transition-opacity"
                                                  >
                                                    View all {category.label}
                                                    <ChevronRight className="size-3" />
                                                  </Link>
                                                </li>
                                              </motion.ul>
                                            )}
                                          </AnimatePresence>
                                        </li>
                                      );
                                    })}
                                  </motion.ul>
                                )}
                              </AnimatePresence>
                            </motion.li>
                          );
                        })}
                      </motion.ul>

                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...lineSpring, delay: 0.45 }}
                        className="mt-auto border-t border-secondary/15 px-5 py-5"
                      >
                        <div className="flex items-center gap-6 text-xs tracking-[0.14em] uppercase text-primary-foreground/80">
                          {mounted && accountUser ? (
                            <Link
                              href="/account"
                              onClick={closeMenu}
                              className="inline-flex items-center gap-2 hover:text-secondary transition-colors"
                            >
                              <User className="size-4" />
                              Account
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                closeMenu();
                                openAccount();
                              }}
                              className="inline-flex items-center gap-2 hover:text-secondary transition-colors cursor-pointer"
                            >
                              <User className="size-4" />
                              Account
                            </button>
                          )}
                          <Link
                            href="/account/wishlist"
                            onClick={closeMenu}
                            className="inline-flex items-center gap-2 hover:text-secondary transition-colors"
                            aria-label={`Wishlist, ${mounted ? wishlistCount : 0} items`}
                          >
                            <span className="relative inline-flex">
                              <Heart className="size-4" />
                              <span className="absolute -right-2 -top-1.5 flex size-3.5 items-center justify-center rounded-full bg-secondary text-[9px] font-bold text-secondary-foreground">
                                {mounted ? Math.min(wishlistCount, 99) : 0}
                              </span>
                            </span>
                            Wishlist
                          </Link>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <p className="font-sans font-bold text-xs tracking-wide text-primary-foreground/75">
                            MyRhobes
                          </p>
                          <div className="flex items-center gap-3 text-primary-foreground/70">
                            {SOCIAL_LINKS.map((social) => (
                              <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="hover:text-secondary transition-colors"
                              >
                                {social.icon}
                              </a>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </motion.aside>
                  </motion.div>
                )}
              </AnimatePresence>
            </MotionConfig>,
            document.body
          )}
      </header>
    </MotionConfig>
  );
}
