"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  type Experiment,
  type Localized,
  ui,
  type Work,
} from "@/data/portfolioData";
import { MediaFrame } from "./MediaFrame";
import { usePreferences } from "./Preferences";
import { Tags } from "./Tags";
import { WorkLinks } from "./WorkLinks";

type Props = { work: Work | Experiment | null; onClose: () => void };

export function WorkModal({ work, onClose }: Props) {
  const { t } = usePreferences();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (work && !ref.current?.open) ref.current?.showModal();
  }, [work]);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Esc closes a native dialog; the click is for the backdrop
    <dialog
      ref={ref}
      aria-labelledby="work-title"
      onCancel={(event) => {
        // Let the exit animation finish before the dialog really closes.
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 size-full max-h-none max-w-none overflow-y-auto overscroll-contain bg-transparent text-ink backdrop:bg-transparent sm:p-8"
    >
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
        {work && (
          <motion.div
            key="backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none fixed inset-0 bg-black/60"
          />
        )}
        {work && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="relative mx-auto min-h-full max-w-4xl bg-paper sm:min-h-0 sm:border sm:border-line"
          >
            <div className="sticky top-0 z-10 flex h-14 items-stretch justify-between border-line border-b bg-paper">
              <h2
                id="work-title"
                className="flex items-center gap-4 px-4 font-medium tracking-tight sm:px-6"
              >
                {t(work.title)}
                <span className="font-mono font-normal text-soft text-xs">
                  {work.year}
                </span>
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t(ui.close)}
                className="flex w-14 items-center justify-center border-line border-l text-soft transition-colors hover:text-ink"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>
            <MediaFrame key={work.id} {...work.media} controls />
            <div className="grid gap-8 border-line border-t px-4 py-8 sm:px-6 md:grid-cols-[14rem_1fr] md:gap-10">
              <div className="flex flex-col gap-6 text-sm">
                {"detail" in work && <Credits work={work} />}
                <Tags tags={work.tags} />
                <WorkLinks links={work.links} />
              </div>
              <div className="flex max-w-[62ch] flex-col gap-8">
                {"detail" in work ? (
                  <CaseStudy work={work} />
                ) : (
                  work.sections.map((section) => (
                    <Block key={section.title.en} title={section.title}>
                      <p>{t(section.body)}</p>
                    </Block>
                  ))
                )}
              </div>
            </div>
            {"pictures" in work &&
              work.pictures?.map((picture) => (
                <div
                  key={picture.src}
                  className="border-line border-t bg-white"
                >
                  <Image
                    src={picture.src}
                    alt={t(picture.alt)}
                    width={picture.width}
                    height={picture.height}
                    sizes="(min-width: 640px) 36rem, 100vw"
                    className="mx-auto h-auto w-full max-w-xl"
                  />
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

function Credits({ work }: { work: Work }) {
  const { t } = usePreferences();
  return (
    <>
      <div>
        <h3 className="mb-1 font-medium">{t(ui.role)}</h3>
        <p className="text-soft leading-relaxed">{t(work.role)}</p>
        <p className="text-soft leading-relaxed">{t(work.team)}</p>
      </div>
      {work.award && (
        <div>
          <h3 className="mb-1 font-medium">{t(ui.award)}</h3>
          <p className="text-soft leading-relaxed">{t(work.award)}</p>
        </div>
      )}
    </>
  );
}

function CaseStudy({ work }: { work: Work }) {
  const { t } = usePreferences();
  return (
    <>
      <Block title={ui.background}>
        <p>{t(work.detail.background)}</p>
      </Block>
      <Block title={ui.approach}>
        <p>{t(work.detail.approach)}</p>
      </Block>
      <Block title={ui.architecture}>
        <ol className="border-line border-t">
          {work.detail.architecture.map((step) => (
            <li key={step.en} className="border-line border-b py-2.5">
              {t(step)}
            </li>
          ))}
        </ol>
      </Block>
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: Localized;
  children: React.ReactNode;
}) {
  const { t } = usePreferences();
  return (
    <section>
      <h3 className="mb-2 font-medium">{t(title)}</h3>
      <div className="text-soft leading-relaxed">{children}</div>
    </section>
  );
}
