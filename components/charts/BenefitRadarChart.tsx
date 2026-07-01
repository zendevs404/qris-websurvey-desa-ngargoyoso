"use client";

import "./ChartSetup";
import { Radar } from "react-chartjs-2";
import { QUESTION_SHORT_LABELS } from "@/lib/constants";

export default function BenefitRadarChart({ averages }: { averages: number[] }) {
  const data = {
    labels: QUESTION_SHORT_LABELS,
    datasets: [
      {
        label: "Tingkat Kebermanfaatan",
        data: averages,
        backgroundColor: "rgba(11, 95, 255, 0.18)",
        borderColor: "#0B5FFF",
        pointBackgroundColor: "#7B3FE4",
        pointBorderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  return (
    <Radar
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, backdropColor: "transparent" },
            pointLabels: { font: { size: 10 } },
          },
        },
      }}
    />
  );
}
