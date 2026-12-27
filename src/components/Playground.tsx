"use client";

import { useState } from "react";
import { type Experiment, experiments, ui } from "@/data/portfolioData";
import { MediaFrame } from "./MediaFrame";
import { usePreferences } from "./Preferences";
import { Tags } from "./Tags";
import { WorkLinks } from "./WorkLinks";
import { WorkModal } from "./WorkModal";

export function Playground() {
  const { t } = usePreferences();
  const [active, setActive] = useState<Experiment | null>(null);
  if (experiments.length === 0) return null;

  return (
    <section id="playground" className="scroll-mt-14">
      <h2 className="border-line border-b px-4 pt-20 pb-6 font-medium text-4xl tracking-tight sm:px-6 md:text-5xl">
        {t(ui.playground)}
      </h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
        {experiments.map((experiment) => (
          <li
            key={experiment.id}
            className="group relative border-line border-r border-b"
          >
            <MediaFrame {...experiment.media} />
            <div className="flex flex-col gap-2 px-4 py-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium">
                  {/* The button covers the whole card; links sit above it. */}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setActive(experiment)}
                    className="text-left transition-colors after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {t(experiment.title)}
                  </button>
                </h3>
                <span className="font-mono text-soft text-xs">
                  {experiment.year}
                </span>
              </div>
              <p className="text-sm text-soft leading-relaxed">
                {t(experiment.note)}
              </p>
              <Tags tags={experiment.tags} />
              <WorkLinks links={experiment.links} />
            </div>
          </li>
        ))}
      </ul>
      <WorkModal work={active} onClose={() => setActive(null)} />
    </section>
  );
}
