"use client";

import { profile, ui } from "@/data/portfolioData";
import { AsciiName } from "./AsciiName";
import { usePreferences } from "./Preferences";
import { Tags } from "./Tags";

export function Hero() {
  const { t } = usePreferences();

  return (
    <section id="top" className="scroll-mt-14">
      <h1 className="sr-only">{profile.name}</h1>
      <div className="blueprint border-line border-b [--grid-columns:4] md:[--grid-columns:12]">
        <AsciiName lines={profile.heroLines} />
      </div>
      <div className="grid border-line border-b md:grid-cols-12">
        <p className="px-4 pt-8 text-2xl leading-tight tracking-tight sm:px-6 md:col-span-4 md:py-10">
          {profile.title}
        </p>
        <p className="max-w-[60ch] px-4 pt-4 pb-8 text-base text-soft leading-relaxed sm:px-6 md:col-span-5 md:py-10">
          {t(profile.statement)}
        </p>
        <div className="border-line border-t px-4 py-6 sm:px-6 md:col-span-3 md:border-t-0 md:border-l md:py-10">
          <h2 className="mb-3 text-sm">{t(ui.coreStack)}</h2>
          <Tags tags={profile.coreStack} />
        </div>
      </div>
    </section>
  );
}
