import { BenefitCategory, DistributionItem, QuestionnaireAnswers, SurveyRow } from "@/types";
import { BUSINESS_DURATIONS, QUESTION_SHORT_LABELS } from "./constants";

/** Rata-rata: (Q1+Q2+...+Q7) / 7 */
export function calculateAverage(answers: Pick<QuestionnaireAnswers, "q1" | "q2" | "q3" | "q4" | "q5" | "q6" | "q7">): number {
  const sum =
    answers.q1 + answers.q2 + answers.q3 + answers.q4 + answers.q5 + answers.q6 + answers.q7;
  return Number((sum / 7).toFixed(2));
}

/** Persentase Kebermanfaatan: (Rata-rata / 5) * 100% */
export function calculateBenefitPercentage(average: number): number {
  return Number(((average / 5) * 100).toFixed(1));
}

export function categorize(percentage: number): BenefitCategory {
  if (percentage <= 20) return "Sangat Rendah";
  if (percentage <= 40) return "Rendah";
  if (percentage <= 60) return "Cukup";
  if (percentage <= 80) return "Baik";
  return "Sangat Baik";
}

export function categoryColor(category: BenefitCategory): string {
  switch (category) {
    case "Sangat Rendah":
      return "#E5484D";
    case "Rendah":
      return "#F5A524";
    case "Cukup":
      return "#FFC629";
    case "Baik":
      return "#6DE0AE";
    case "Sangat Baik":
      return "#00B368";
  }
}

export function computeQuestionAverages(rows: SurveyRow[]): number[] {
  if (rows.length === 0) return [0, 0, 0, 0, 0, 0, 0];
  const totals = [0, 0, 0, 0, 0, 0, 0];
  rows.forEach((r) => {
    totals[0] += r.q1;
    totals[1] += r.q2;
    totals[2] += r.q3;
    totals[3] += r.q4;
    totals[4] += r.q5;
    totals[5] += r.q6;
    totals[6] += r.q7;
  });
  return totals.map((t) => Number((t / rows.length).toFixed(2)));
}

/** Returns the label to display for a respondent's business type, honoring the free-text "Lainnya" field. */
export function effectiveBusinessType(row: Pick<SurveyRow, "businessType" | "businessTypeOther">): string {
  if (row.businessType === "Lainnya" && row.businessTypeOther?.trim()) {
    return row.businessTypeOther.trim();
  }
  return row.businessType || "Tidak Diketahui";
}

export function computeBusinessTypeDistribution(rows: SurveyRow[]): DistributionItem[] {
  const counts = new Map<string, number>();
  rows.forEach((r) => {
    const label = effectiveBusinessType(r);
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export function computeDurationDistribution(rows: SurveyRow[]): DistributionItem[] {
  return BUSINESS_DURATIONS.map((d) => ({
    label: d,
    count: rows.filter((r) => r.businessDuration === d).length,
  }));
}

export function computeLocationDistribution(rows: SurveyRow[]): DistributionItem[] {
  const counts = new Map<string, number>();
  rows.forEach((r) => {
    const label = r.location?.trim() || "Tidak Diketahui";
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export function generateProfileInsight(rows: SurveyRow[]): string {
  if (rows.length === 0) {
    return "Belum ada data profil responden yang cukup untuk menghasilkan analisis otomatis.";
  }

  const typeDistribution = computeBusinessTypeDistribution(rows);
  const topType = typeDistribution[0];
  const topTypePct = Number(((topType.count / rows.length) * 100).toFixed(0));

  const durationDistribution = computeDurationDistribution(rows);
  const topDuration = durationDistribution.reduce((max, d) => (d.count > max.count ? d : max), durationDistribution[0]);

  // Average benefit percentage per business type, to find where QRIS acceptance is highest.
  const acceptanceByType = new Map<string, { total: number; count: number }>();
  rows.forEach((r) => {
    const label = effectiveBusinessType(r);
    const entry = acceptanceByType.get(label) || { total: 0, count: 0 };
    entry.total += r.benefitPercentage;
    entry.count += 1;
    acceptanceByType.set(label, entry);
  });
  const acceptanceRanked = Array.from(acceptanceByType.entries())
    .map(([label, v]) => ({ label, avg: v.total / v.count }))
    .sort((a, b) => b.avg - a.avg);
  const topAcceptance = acceptanceRanked.slice(0, 2).map((a) => a.label);
  const topAcceptanceText =
    topAcceptance.length > 1
      ? `${topAcceptance[0]} dan ${topAcceptance[1]}`
      : topAcceptance[0] || topType.label;

  return `Sebagian besar responden berasal dari sektor usaha ${topType.label.toLowerCase()} sebesar ${topTypePct}%. Mayoritas UMKM telah menjalankan usaha selama ${topDuration.label.toLowerCase()}. Tingkat penerimaan QRIS tertinggi ditemukan pada kelompok usaha ${topAcceptanceText.toLowerCase()}.`;
}

export function generateAutoInsight(
  benefitPercentage: number,
  category: BenefitCategory,
  questionAverages: number[]
): string {
  if (questionAverages.every((v) => v === 0)) {
    return "Belum ada data responden yang cukup untuk menghasilkan analisis otomatis.";
  }
  const maxValue = Math.max(...questionAverages);
  const topIndexes = questionAverages
    .map((v, i) => ({ v, i }))
    .filter((x) => x.v === maxValue)
    .map((x) => QUESTION_SHORT_LABELS[x.i].toLowerCase());

  const topText =
    topIndexes.length > 1
      ? `${topIndexes.slice(0, -1).join(", ")} dan ${topIndexes[topIndexes.length - 1]}`
      : topIndexes[0];

  return `Berdasarkan hasil kuesioner, penggunaan QRIS pada UMKM Desa Ngargoyoso memperoleh tingkat kebermanfaatan sebesar ${benefitPercentage}% yang termasuk kategori ${category}. Indikator dengan nilai tertinggi adalah ${topText}.`;
}
