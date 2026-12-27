"use client";

import { Moon, Sun } from "lucide-react";
import { type Locale, profile, ui } from "@/data/portfolioData";
import { toggleTheme, usePreferences } from "./Preferences";

const locales: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "ja", label: "JP" },
];

export function Header() {
  const { locale, setLocale, t } = usePreferences();

  return (
    <header className="sticky top-0 z-20 flex h-14 items-stretch justify-between border-line border-b bg-paper text-sm">
      <a
        href="#top"
        className="flex items-center px-4 font-medium tracking-tight sm:px-6"
      >
        {profile.name}
      </a>
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:flex focus:items-center"
      >
        {t(ui.skip)}
      </a>
      <div className="flex items-stretch font-mono text-xs">
        <nav aria-label="Links" className="hidden items-stretch md:flex">
          {profile.socials
            .filter((social) => social.href)
            .map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center border-line border-l px-4 text-soft transition-colors hover:text-ink"
              >
                {social.label} ↗
              </a>
            ))}
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center border-line border-l px-4 text-soft transition-colors hover:text-ink"
          >
            Email
          </a>
        </nav>
        <fieldset className="flex items-stretch border-line border-l px-1.5">
          <legend className="sr-only">{t(ui.language)}</legend>
          {locales.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={locale === value}
              onClick={() => setLocale(value)}
              className="px-2.5 text-soft underline-offset-4 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline"
            >
              {label}
            </button>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={t(ui.toggleTheme)}
          className="flex w-14 items-center justify-center border-line border-l text-soft transition-colors hover:text-ink"
        >
          <Moon className="size-4 dark:hidden" strokeWidth={1.5} />
          <Sun className="hidden size-4 dark:block" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
