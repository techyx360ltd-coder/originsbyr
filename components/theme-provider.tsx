"use client";

import * as React from "react";
import { THEME_DEFAULT, THEME_STORAGE_KEY } from "@/lib/theme-script";

type ThemeName = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  theme: string;
  setTheme: (theme: string) => void;
  resolvedTheme: ResolvedTheme;
};

const STORAGE_KEY = THEME_STORAGE_KEY;
const DEFAULT_THEME: ThemeName = THEME_DEFAULT;

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  resolvedTheme: "light",
});

const listeners = new Set<() => void>();

function emitThemeChange() {
  listeners.forEach((listener) => listener());
}

function readStoredTheme(): ThemeName {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    // Storage can be blocked by the browser.
  }
  return DEFAULT_THEME;
}

function readSystemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveTheme(theme: ThemeName, enableSystem: boolean): ResolvedTheme {
  if (theme === "system" && enableSystem) return readSystemTheme();
  return theme === "dark" ? "dark" : "light";
}

function applyTheme(resolved: ResolvedTheme, disableTransitionOnChange: boolean) {
  const root = document.documentElement;
  let restoreTransitions: (() => void) | undefined;

  if (disableTransitionOnChange) {
    const style = document.createElement("style");
    style.appendChild(
      document.createTextNode(
        "*,*::before,*::after{-webkit-transition:none!important;transition:none!important}"
      )
    );
    document.head.appendChild(style);
    restoreTransitions = () => {
      window.getComputedStyle(document.body);
      window.setTimeout(() => {
        document.head.removeChild(style);
      }, 1);
    };
  }

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  restoreTransitions?.();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", listener);
  };
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  enableSystem = true,
  disableTransitionOnChange = false,
}: {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}) {
  const theme = React.useSyncExternalStore(subscribe, readStoredTheme, () => defaultTheme);
  const systemTheme = React.useSyncExternalStore(subscribe, readSystemTheme, () => "light" as const);
  const resolvedTheme =
    theme === "system" && enableSystem ? systemTheme : theme === "dark" ? "dark" : "light";

  React.useEffect(() => {
    applyTheme(resolvedTheme, false);
  }, [resolvedTheme]);

  const setTheme = React.useCallback(
    (nextTheme: string) => {
      const value: ThemeName =
        nextTheme === "dark" || nextTheme === "system" || nextTheme === "light"
          ? nextTheme
          : DEFAULT_THEME;
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch {
        // Storage can be blocked by the browser.
      }
      applyTheme(resolveTheme(value, enableSystem), disableTransitionOnChange);
      emitThemeChange();
    },
    [disableTransitionOnChange, enableSystem]
  );

  const value = React.useMemo(
    () => ({ theme, setTheme, resolvedTheme }),
    [theme, setTheme, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
