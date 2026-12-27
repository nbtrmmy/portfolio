"use client";

import { experiments, ui } from "@/data/portfolioData";
import { MediaFrame } from "./MediaFrame";
import { usePreferences } from "./Preferences";
import { Tags } from "./Tags";

export function Playground() {
  const { t } = usePreferences();
  if (experiments.length === 0) return null;

  return (
    <section id="playground" className="scroll-mt-14">
      <h2 className="border-line border-b px-4 pt-20 pb-6 font-medium text-4xl tracking-tight sm:px-6 md:text-5xl">
        {t(ui.playground)}
      </h2>
      <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {experiments.map((experiment) => (
          <li
            key={experiment.id}
            className="group border-line border-r border-b"
          >
            <MediaFrame {...experiment.media} />
            <div className="flex flex-col gap-1 px-4 py-4">
              <h3 className="font-medium text-sm">{t(experiment.title)}</h3>
              {/* Shown on hover with a mouse, always shown on touch screens. */}
              <div className="flex flex-col gap-1 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                <p className="text-sm text-soft">{t(experiment.note)}</p>
                <Tags tags={experiment.tools} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
