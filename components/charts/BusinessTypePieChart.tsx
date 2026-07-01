"use client";

import "./ChartSetup";
import { Pie } from "react-chartjs-2";
import { DistributionItem } from "@/types";

const PALETTE = [
  "#0B5FFF",
  "#7B3FE4",
  "#00B368",
  "#FFC629",
  "#E5484D",
  "#F5A524",
  "#22C3DD",
  "#EC4899",
  "#84CC16",
  "#94A3B8",
];

export default function BusinessTypePieChart({ distribution }: { distribution: DistributionItem[] }) {
  const data = {
    labels: distribution.map((d) => d.label),
    datasets: [
      {
        data: distribution.map((d) => d.count),
        backgroundColor: distribution.map((_, i) => PALETTE[i % PALETTE.length]),
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  if (distribution.length === 0 || distribution.every((d) => d.count === 0)) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-400">
        Belum ada data jenis usaha.
      </div>
    );
  }

  return (
    <Pie
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (item) => {
                const total = distribution.reduce((a, b) => a + b.count, 0);
                const pct = total ? Math.round((Number(item.raw) / total) * 100) : 0;
                return `${item.label}: ${item.raw} (${pct}%)`;
              },
            },
          },
        },
      }}
    />
  );
}
