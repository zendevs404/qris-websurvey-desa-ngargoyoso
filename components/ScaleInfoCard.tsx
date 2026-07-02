"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, ListChecks, X } from "lucide-react";
import { SCALE_LABELS } from "@/lib/constants";

const SCALE_ENTRIES = Object.entries(SCALE_LABELS) as unknown as [string, string][];

function ScaleList({ dense = false }: { dense?: boolean }) {
  return (
    <ul className={dense ? "space-y-2" : "space-y-2 sm:space-y-2.5"}>
      {SCALE_ENTRIES.map(([n, label]) => (
        <li
          key={n}
          className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-qris-blue text-xs font-bold text-white">
            {n}
          </span>
          <span className="font-medium text-slate-700 dark:text-slate-100">{label}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Information card explaining the meaning of each rating scale value (1-5).
 * Shown above question 1 on the questionnaire page.
 */
export function ScaleInfoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-4 flex gap-3 rounded-3xl border border-qris-blue/15 bg-gradient-to-br from-qris-blue-50 to-qris-green-50 p-4 shadow-softer dark:border-white/10 dark:from-white/5 dark:to-white/5 sm:p-5"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-qris-blue-700 shadow-sm dark:bg-white/10 dark:text-qris-blue-300">
        <Info size={18} />
      </span>
      <div className="w-full">
        <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100 sm:text-base">
          Keterangan Skala Penilaian
        </p>
        <ScaleList />
      </div>
    </motion.div>
  );
}

/**
 * Small floating button (mobile only) that appears once the user has scrolled
 * past the info card, opening a bottom sheet with the same scale legend so
 * they don't need to scroll back up while answering.
 */
export function ScaleInfoStickyButton() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {visible && !open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-qris-blue/20 bg-white/95 px-4 py-2.5 text-xs font-semibold text-qris-blue-700 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/95 dark:text-qris-blue-300 sm:hidden"
          >
            <ListChecks size={15} />
            Lihat Keterangan Skala
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 sm:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-black/5 bg-qris-paper p-5 pb-8 shadow-soft dark:border-white/10 dark:bg-slate-900 sm:hidden"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-black/10 dark:bg-white/20" />
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Keterangan Skala Penilaian
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-slate-500 dark:bg-white/10 dark:text-slate-300"
                  aria-label="Tutup"
                >
                  <X size={16} />
                </button>
              </div>
              <ScaleList dense />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default ScaleInfoCard;
