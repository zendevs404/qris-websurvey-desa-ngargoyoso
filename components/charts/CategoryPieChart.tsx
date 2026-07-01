"use client";

import "./ChartSetup";
import { Pie } from "react-chartjs-2";
import { BenefitCategory, SurveyRow } from "@/types";
import { categorize, categoryColor } from "@/lib/analysis";

const CATEGORIES: BenefitCategory[] = ["Sangat Rendah", "Rendah", "Cukup", "Baik", "Sangat Baik"];

export default function CategoryPieChart({ rows }: { rows: SurveyRow[] }) {
  const counts = CATEGORIES.map(
    (cat) => rows.filter((r) => categorize(r.benefitPercentage) === cat).length
  );

  const data = {
    labels: CATEGORIES,
    datasets: [
      {
        data: counts,
        backgroundColor: CATEGORIES.map((c) => categoryColor(c)),
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  return (
    <Pie
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } },
        },
      }}
    />
  );
}
