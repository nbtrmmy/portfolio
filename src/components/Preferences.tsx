"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Locale, Localized } from "@/data/portfolioData";

const LOCALE_KEY = "locale";
const THEME_KEY = "theme";
const LOCALE_EVENT = "localechange";

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private mode: the choice still applies until the page is closed.
  }
}

// Kept outside React so the choice survives even when storage is blocked.
let chosenLocale: Locale | null = null;

function getLocale(): Locale {
  chosenLocale ??= read(LOCALE_KEY) === "ja" ? "ja" : "en";
  return chosenLocale;
}

function subscribeLocale(onChange: () => void) {
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => window.removeEventListener(LOCALE_EVENT, onChange);
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  save(THEME_KEY, next);
}

type PreferencesValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Picks the text for the current language. */
  t: (text: Localized) => string;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function Preferences({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    getLocale,
    () => "en",
  );

  const setLocale = useCallback((next: Locale) => {
    chosenLocale = next;
    save(LOCALE_KEY, next);
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Follow the system theme until the visitor picks one.
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (read(THEME_KEY)) return;
      document.documentElement.dataset.theme = system.matches
        ? "dark"
        : "light";
    };
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, t: (text: Localized) => text[locale] }),
    [locale, setLocale],
  );

  return (
    <PreferencesContext value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PreferencesContext>
  );
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("usePreferences needs <Preferences>");
  return value;
}
