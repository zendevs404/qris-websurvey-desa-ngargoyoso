"use client";

import { motion } from "framer-motion";
import { SCALE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RatingCardProps {
  questionNumber: number;
  questionText: string;
  value: number | undefined;
  onChange: (value: number) => void;
  error?: string;
}

const SCALE_COLORS = [
  { bg: "hover:bg-red-50 dark:hover:bg-red-500/10", active: "bg-red-500 border-red-500 text-white" },
  { bg: "hover:bg-orange-50 dark:hover:bg-orange-500/10", active: "bg-orange-500 border-orange-500 text-white" },
  { bg: "hover:bg-qris-yellow-50 dark:hover:bg-qris-yellow-500/10", active: "bg-qris-yellow-500 border-qris-yellow-500 text-qris-ink" },
  { bg: "hover:bg-qris-blue-50 dark:hover:bg-qris-blue-500/10", active: "bg-qris-blue-500 border-qris-blue-500 text-white" },
  { bg: "hover:bg-qris-green-50 dark:hover:bg-qris-green-500/10", active: "bg-qris-green-500 border-qris-green-500 text-white" },
];

export default function RatingCard({
  questionNumber,
  questionText,
  value,
  onChange,
  error,
}: RatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      className={cn(
        "glass-card rounded-3xl p-5 sm:p-6 transition-colors",
        error && "ring-2 ring-red-400/60"
      )}
    >
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-qris-blue/10 font-mono text-sm font-bold text-qris-blue-700 dark:bg-qris-blue-500/15 dark:text-qris-blue-300">
          {questionNumber}
        </span>
        <p className="pt-1 text-sm font-medium text-slate-700 dark:text-slate-100 sm:text-base">
          {questionText}
        </p>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const active = value === n;
          const colors = SCALE_COLORS[n - 1];
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl border-2 border-black/5 px-1.5 py-2.5 text-center transition-all dark:border-white/10",
                active ? colors.active : `bg-white/60 dark:bg-white/5 ${colors.bg}`
              )}
            >
              <span className="font-display text-base font-bold sm:text-lg">{n}</span>
              <span className="hidden text-[9px] leading-tight opacity-80 sm:block">
                {SCALE_LABELS[n]}
              </span>
            </button>
          );
        })}
      </div>
      {error && <p className="mt-2 text-xs font-medium text-red-500">{error}</p>}
    </motion.div>
  );
}
