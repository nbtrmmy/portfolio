"use client";

import type { WorkLink } from "@/data/portfolioData";
import { usePreferences } from "./Preferences";

export function WorkLinks({ links }: { links: WorkLink[] }) {
  const { t } = usePreferences();
  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-block py-1 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {t(link.label)} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
