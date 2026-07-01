"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { WIZARD_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number; // 1, 2, or 3
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const pct = ((currentStep - 1) / (WIZARD_STEPS.length - 1)) * 100;

  return (
    <div className="sticky top-16 z-40 -mx-5 mb-8 bg-qris-paper/90 px-5 py-4 backdrop-blur-md dark:bg-[#070B14]/90 sm:mx-0 sm:rounded-2xl sm:px-5">
      <div className="relative">
        <div className="absolute left-0 right-0 top-4 h-1 rounded-full bg-black/5 dark:bg-white/10" />
        <motion.div
          className="absolute left-0 top-4 h-1 rounded-full bg-qris-gradient"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        <div className="relative flex justify-between">
          {WIZARD_STEPS.map((step) => {
            const done = currentStep > step.number;
            const active = currentStep === step.number;
            return (
              <div key={step.number} className="flex flex-col items-center gap-1.5" style={{ width: `${100 / WIZARD_STEPS.length}%` }}>
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors",
                    done && "border-qris-blue bg-qris-blue text-white",
                    active && !done && "border-qris-blue bg-white text-qris-blue-700 dark:bg-[#070B14]",
                    !active && !done && "border-black/10 bg-white text-slate-400 dark:border-white/10 dark:bg-white/5"
                  )}
                >
                  {done ? <Check size={14} /> : step.number}
                </span>
                <span
                  className={cn(
                    "hidden text-center text-[11px] font-medium leading-tight sm:block",
                    active || done ? "text-qris-blue-700 dark:text-qris-blue-300" : "text-slate-400"
                  )}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
