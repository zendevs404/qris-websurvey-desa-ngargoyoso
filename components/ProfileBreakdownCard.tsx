"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { DistributionItem } from "@/types";

interface ProfileBreakdownCardProps {
  icon: LucideIcon;
  title: string;
  items: DistributionItem[];
  accent?: string;
  maxItems?: number;
}

export default function ProfileBreakdownCard({
  icon: Icon,
  title,
  items,
  accent = "#0B5FFF",
  maxItems = 6,
}: ProfileBreakdownCardProps) {
  const total = items.reduce((a, b) => a + b.count, 0);
  const shown = items.slice(0, maxItems);
  const rest = items.slice(maxItems).reduce((a, b) => a + b.count, 0);

  return (
    <div className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${accent}1A`, color: accent }}>
          <Icon size={16} />
        </span>
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      </div>

      {total === 0 ? (
        <p className="py-4 text-sm text-slate-400">Belum ada data.</p>
      ) : (
        <ul className="space-y-3">
          {shown.map((item, i) => {
            const pct = total ? Math.round((item.count / total) * 100) : 0;
            return (
              <li key={item.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">{item.label}</span>
                  <span className="font-mono text-slate-400">
                    {item.count} &middot; {pct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: accent }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.04 }}
                  />
                </div>
              </li>
            );
          })}
          {rest > 0 && (
            <li className="text-xs text-slate-400">+{rest} responden dari lokasi lainnya</li>
          )}
        </ul>
      )}
    </div>
  );
}
