import { DashboardStats, SurveyRow } from "@/types";
import { effectiveBusinessType } from "./analysis";
import { QUESTION_SHORT_LABELS } from "./constants";

export async function exportToExcel(rows: SurveyRow[], stats: DashboardStats) {
  const XLSX = await import("xlsx");

  const sheetData = rows.map((r) => ({
    Timestamp: new Date(r.timestamp).toLocaleString("id-ID"),
    "Nama Pemilik": r.ownerName,
    "Nama Usaha": r.businessName,
    "Jenis Usaha": effectiveBusinessType(r),
    "Lokasi Usaha": r.location,
    "Lama Usaha": r.businessDuration,
    Q1: r.q1,
    Q2: r.q2,
    Q3: r.q3,
    Q4: r.q4,
    Q5: r.q5,
    Q6: r.q6,
    Q7: r.q7,
    "Average Score": r.averageScore,
    "Benefit Percentage": `${r.benefitPercentage}%`,
    Suggestion: r.suggestion,
  }));

  const summaryData = [
    { Metrik: "Total Responden", Nilai: stats.totalRespondents },
    { Metrik: "Jumlah Jenis Usaha", Nilai: stats.businessTypeCount },
    { Metrik: "Rata-rata Keseluruhan", Nilai: stats.overallAverage },
    { Metrik: "Persentase Kebermanfaatan", Nilai: `${stats.benefitPercentage}%` },
    { Metrik: "Kategori", Nilai: stats.category },
    { Metrik: "Jumlah Saran Masuk", Nilai: stats.totalSuggestions },
    ...stats.questionAverages.map((v, i) => ({
      Metrik: `Rata-rata ${QUESTION_SHORT_LABELS[i]}`,
      Nilai: v,
    })),
    { Metrik: "Analisis Otomatis Profil UMKM", Nilai: stats.profileInsight },
  ];

  const businessTypeData = stats.businessTypeDistribution.map((d) => ({
    "Jenis Usaha": d.label,
    "Jumlah Responden": d.count,
    Persentase: stats.totalRespondents
      ? `${Math.round((d.count / stats.totalRespondents) * 100)}%`
      : "0%",
  }));

  const durationData = stats.durationDistribution.map((d) => ({
    "Lama Usaha": d.label,
    "Jumlah Responden": d.count,
  }));

  const locationData = stats.locationDistribution.map((d) => ({
    "Lokasi Usaha": d.label,
    "Jumlah Responden": d.count,
  }));

  const wb = XLSX.utils.book_new();
  const wsSummary = XLSX.utils.json_to_sheet(summaryData);
  const wsResponses = XLSX.utils.json_to_sheet(sheetData);
  const wsBusinessType = XLSX.utils.json_to_sheet(businessTypeData);
  const wsDuration = XLSX.utils.json_to_sheet(durationData);
  const wsLocation = XLSX.utils.json_to_sheet(locationData);
  XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan");
  XLSX.utils.book_append_sheet(wb, wsResponses, "Data Responden");
  XLSX.utils.book_append_sheet(wb, wsBusinessType, "Sebaran Jenis Usaha");
  XLSX.utils.book_append_sheet(wb, wsDuration, "Sebaran Lama Usaha");
  XLSX.utils.book_append_sheet(wb, wsLocation, "Sebaran Lokasi Usaha");
  XLSX.writeFile(wb, `Hasil-Kuesioner-QRIS-Ngargoyoso-${dateStamp()}.xlsx`);
}

export async function exportToPDF(rows: SurveyRow[], stats: DashboardStats) {
  const { jsPDF } = await import("jspdf");
  const autoTableModule = await import("jspdf-autotable");
  const autoTable = autoTableModule.default;

  const doc = new jsPDF();

  doc.setFontSize(14);
  doc.setTextColor(11, 95, 255);
  doc.text("Hasil Kuesioner Evaluasi Penggunaan QRIS", 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  doc.text("UMKM Desa Ngargoyoso, Kecamatan Ngargoyoso, Kabupaten Karanganyar", 14, 24);

  doc.setFontSize(11);
  doc.setTextColor(20, 20, 20);
  const summaryLines = [
    `Total Responden: ${stats.totalRespondents}`,
    `Jumlah Jenis Usaha: ${stats.businessTypeCount}`,
    `Rata-rata Keseluruhan: ${stats.overallAverage}`,
    `Persentase Kebermanfaatan: ${stats.benefitPercentage}% (${stats.category})`,
    `Jumlah Saran Masuk: ${stats.totalSuggestions}`,
  ];
  summaryLines.forEach((line, i) => doc.text(line, 14, 34 + i * 6));

  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  const insightLines = doc.splitTextToSize(
    `Analisis Otomatis Profil UMKM: ${stats.profileInsight}`,
    180
  );
  doc.text(insightLines, 14, 34 + summaryLines.length * 6 + 4);

  const afterInsightY = 34 + summaryLines.length * 6 + 4 + insightLines.length * 4.5 + 4;

  autoTable(doc, {
    startY: afterInsightY,
    head: [["Nama Pemilik", "Nama Usaha", "Jenis Usaha", "Lokasi Usaha", "Lama Usaha"]],
    body: rows.map((r) => [r.ownerName, r.businessName, effectiveBusinessType(r), r.location, r.businessDuration]),
    styles: { fontSize: 7 },
    headStyles: { fillColor: [123, 63, 228] },
  });

  const afterProfileTableY = (doc as any).lastAutoTable.finalY + 8;

  autoTable(doc, {
    startY: afterProfileTableY,
    head: [["Timestamp", "Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Rata2", "%", "Saran"]],
    body: rows.map((r) => [
      new Date(r.timestamp).toLocaleDateString("id-ID"),
      r.q1,
      r.q2,
      r.q3,
      r.q4,
      r.q5,
      r.q6,
      r.q7,
      r.averageScore,
      `${r.benefitPercentage}%`,
      r.suggestion,
    ]),
    styles: { fontSize: 7 },
    headStyles: { fillColor: [11, 95, 255] },
    columnStyles: { 10: { cellWidth: 40 } },
  });

  doc.save(`Hasil-Kuesioner-QRIS-Ngargoyoso-${dateStamp()}.pdf`);
}

function dateStamp() {
  const d = new Date();
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}
function pad(n: number) {
  return n.toString().padStart(2, "0");
}
