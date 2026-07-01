"use client";

import "./ChartSetup";
import { Bar } from "react-chartjs-2";
import { QUESTION_SHORT_LABELS } from "@/lib/constants";

export default function QuestionBarChart({ averages }: { averages: number[] }) {
  const data = {
    labels: QUESTION_SHORT_LABELS.map((l, i) => `Q${i + 1}`),
    datasets: [
      {
        label: "Rata-rata Skor",
        data: averages,
        backgroundColor: ["#0B5FFF", "#7B3FE4", "#00B368", "#FFC629", "#0B5FFF", "#7B3FE4", "#00B368"],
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
          tooltip: {
            callbacks: {
              title: (items) => QUESTION_SHORT_LABELS[items[0].dataIndex],
            },
          },
        },
        scales: {
          y: { min: 0, max: 5, ticks: { stepSize: 1 } },
        },
      }}
    />
  );
}
