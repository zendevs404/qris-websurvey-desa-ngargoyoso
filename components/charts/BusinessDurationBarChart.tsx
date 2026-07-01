"use client";

import "./ChartSetup";
import { Bar } from "react-chartjs-2";
import { DistributionItem } from "@/types";

export default function BusinessDurationBarChart({ distribution }: { distribution: DistributionItem[] }) {
  const data = {
    labels: distribution.map((d) => d.label),
    datasets: [
      {
        label: "Jumlah Responden",
        data: distribution.map((d) => d.count),
        backgroundColor: "#7B3FE4",
        borderRadius: 10,
        maxBarThickness: 42,
      },
    ],
  };

  return (
    <Bar
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 } },
          x: { ticks: { font: { size: 10 } } },
        },
      }}
    />
  );
}
