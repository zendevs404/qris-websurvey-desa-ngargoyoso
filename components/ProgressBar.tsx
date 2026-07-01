"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  answered: number;
  total: number;
}

export default function ProgressBar({ answered, total }: ProgressBarProps) {
  const pct = Math.round((answered / total) * 100);

  return (
    <div className="sticky top-16 z-40 -mx-5 mb-8 bg-qris-paper/90 px-5 py-3 backdrop-blur-md dark:bg-[#070B14]/90 sm:mx-0 sm:rounded-2xl sm:px-4">
      <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>
          {answered} dari {total} pertanyaan terjawab
        </span>
        <span className="font-mono font-semibold text-qris-blue">{pct}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-qris-gradient"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
