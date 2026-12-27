"use client";

import { useState } from "react";
import { ui, type Work, works } from "@/data/portfolioData";
import { usePreferences } from "./Preferences";
import { WorkCard } from "./WorkCard";
import { WorkModal } from "./WorkModal";

export function SelectedWorks() {
  const { t } = usePreferences();
  const [active, setActive] = useState<Work | null>(null);

  return (
    <section id="works" className="scroll-mt-14">
      <h2 className="border-line border-b px-4 pt-20 pb-6 font-medium text-4xl tracking-tight sm:px-6 md:text-5xl">
        {t(ui.selectedWorks)}
      </h2>
      <ul className="grid md:grid-cols-2">
        {works.map((work, index) => (
          <li
            key={work.id}
            className="border-line border-b md:odd:border-r md:last:odd:col-span-2 md:last:odd:border-r-0"
          >
            <WorkCard
              work={work}
              wide={index === works.length - 1 && index % 2 === 0}
              onOpen={() => setActive(work)}
            />
          </li>
        ))}
      </ul>
      <WorkModal work={active} onClose={() => setActive(null)} />
    </section>
  );
}
