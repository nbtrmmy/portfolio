"use client";

import { profile, ui } from "@/data/portfolioData";
import { CopyEmail } from "./CopyEmail";
import { usePreferences } from "./Preferences";

export function Footer() {
  const { t } = usePreferences();

  return (
    <footer>
      <div className="flex flex-col gap-8 px-4 pt-24 pb-16 sm:px-6">
        <h2 className="font-medium text-4xl tracking-tight md:text-5xl">
          {t(ui.contact)}
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="text-lg underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
          >
            {profile.email}
          </a>
          <CopyEmail />
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-line border-t px-4 py-5 text-sm text-soft sm:px-6">
        <span>© 2026 {profile.name}</span>
        <span className="flex gap-5">
          {profile.socials
            .filter((social) => social.href)
            .map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                {social.label} ↗
              </a>
            ))}
        </span>
      </div>
    </footer>
  );
}
