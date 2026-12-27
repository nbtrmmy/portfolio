"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile, ui } from "@/data/portfolioData";
import { usePreferences } from "./Preferences";

type Status = "idle" | "copied" | "failed";

export function CopyEmail() {
  const { t } = usePreferences();
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const label = {
    idle: ui.copyEmail,
    copied: ui.copied,
    failed: ui.copyFailed,
  }[status];
  const Icon = status === "copied" ? Check : Copy;

  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="inline-flex h-11 min-w-40 items-center justify-center overflow-hidden bg-ink px-5 text-paper text-sm transition-colors hover:bg-accent dark:hover:text-ink"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-live="polite"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 34 }}
          className="inline-flex items-center gap-2"
        >
          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {t(label)}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
