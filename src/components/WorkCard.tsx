"use client";

import { motion } from "motion/react";
import type { Work } from "@/data/portfolioData";
import { MediaFrame } from "./MediaFrame";
import { usePreferences } from "./Preferences";
import { Tags } from "./Tags";
import { WorkLinks } from "./WorkLinks";

type Props = {
  work: Work;
  /** Fills the whole row: media on the left, text on the right. */
  wide: boolean;
  onOpen: () => void;
};

export function WorkCard({ work, wide, onOpen }: Props) {
  const { t } = usePreferences();

  return (
    <motion.article
      whileTap={{ scale: 0.995 }}
      transition={{ type: "spring", stiffness: 500, damping: 35 }}
      className={`group relative flex h-full flex-col ${wide ? "md:grid md:grid-cols-2" : ""}`}
    >
      <div
        className={`overflow-hidden border-line border-b ${wide ? "md:border-r md:border-b-0" : ""}`}
      >
        <MediaFrame {...work.media} />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-6 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-medium text-2xl tracking-tight">
            {/* The button covers the whole card; links sit above it. */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={onOpen}
              className="text-left transition-colors after:absolute after:inset-0 group-hover:text-accent"
            >
              {t(work.title)}
            </button>
          </h3>
          <span className="font-mono text-soft text-xs">{work.year}</span>
        </div>
        <p className="max-w-[52ch] text-soft leading-relaxed">
          {t(work.summary)}
        </p>
        {work.award && <p className="text-sm">{t(work.award)}</p>}
        <div className="mt-auto flex flex-col gap-3 pt-3">
          <Tags tags={work.tags} />
          <WorkLinks links={work.links} />
        </div>
      </div>
    </motion.article>
  );
}
