import { QuestionnaireAnswers, QuestionnaireSubmission, RespondentProfile, SurveyRow } from "@/types";
import { calculateAverage, calculateBenefitPercentage } from "./analysis";

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "";

/**
 * Submits a questionnaire response (respondent profile + Likert answers) to
 * the Google Apps Script Web App, which appends a row to the connected
 * Google Sheet.
 */
export async function submitQuestionnaire(
  profile: RespondentProfile,
  answers: QuestionnaireAnswers
): Promise<{ success: boolean; message?: string }> {
  const average = calculateAverage(answers);
  const benefitPercentage = calculateBenefitPercentage(average);

  const payload: QuestionnaireSubmission = {
    ...profile,
    ...answers,
    timestamp: new Date().toISOString(),
    averageScore: average,
    benefitPercentage,
  };

  if (!APPS_SCRIPT_URL) {
    // Allows local UI testing without a deployed Apps Script URL yet.
    console.warn(
      "NEXT_PUBLIC_APPS_SCRIPT_URL belum diset. Data tidak dikirim ke Google Sheets."
    );
    await new Promise((r) => setTimeout(r, 800));
    return { success: true, message: "Simulasi berhasil (mode demo tanpa Apps Script URL)." };
  }

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      // Apps Script Web Apps behave best with text/plain to avoid CORS preflight
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "submit", data: payload }),
    });

    const json = await res.json();
    if (json.status === "success") {
      return { success: true };
    }
    return { success: false, message: json.message || "Gagal mengirim data." };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Tidak dapat terhubung ke server. Coba lagi." };
  }
}

/**
 * Fetches all survey rows from the Google Sheet via Apps Script.
 */
export async function fetchSurveyData(): Promise<SurveyRow[]> {
  if (!APPS_SCRIPT_URL) {
    return generateDummyData(24);
  }

  try {
    const res = await fetch(`${APPS_SCRIPT_URL}?action=list`, {
      method: "GET",
      cache: "no-store",
    });
    const json = await res.json();
    if (json.status === "success" && Array.isArray(json.data)) {
      return json.data as SurveyRow[];
    }
    return [];
  } catch (err) {
    console.error(err);
    return [];
  }
}

/**
 * Dummy data generator used for local development/testing when no
 * Apps Script URL has been configured yet.
 */
export function generateDummyData(count: number): SurveyRow[] {
  const suggestions = [
    "Semoga proses pencairan dana QRIS bisa lebih cepat lagi.",
    "Perlu sosialisasi lebih lanjut untuk pedagang yang belum paham QRIS.",
    "Fitur laporan transaksi harian sangat membantu, pertahankan.",
    "Biaya admin QRIS sebaiknya lebih transparan.",
    "Jaringan internet di desa kadang mengganggu transaksi QRIS.",
    "Pelatihan penggunaan QRIS untuk UMKM baru sangat diperlukan.",
    "QRIS sangat membantu transaksi tanpa uang tunai, terima kasih.",
    "Perlu ada bantuan teknis jika terjadi kendala saat transaksi.",
  ];
  const owners = [
    "Sri Wahyuni", "Budi Santoso", "Ani Kurniawati", "Joko Prasetyo", "Siti Aminah",
    "Agus Wijaya", "Dewi Lestari", "Hendra Kusuma", "Rina Marlina", "Tono Sugiarto",
  ];
  const businessNames = [
    "Warung Makan Sedap", "Kedai Kopi Kemuning", "Toko Kelontong Berkah", "Batik Ngargoyoso",
    "Kerajinan Bambu Asri", "Salon Cantika", "Tani Sayur Segar", "Peternakan Ayam Makmur",
    "Toko Sembako Jaya", "Fashion Store Modis",
  ];
  const businessTypes: SurveyRow["businessType"][] = [
    "Makanan", "Minuman", "Retail/Toko Kelontong", "Fashion", "Kerajinan",
    "Jasa", "Pertanian", "Peternakan", "Perdagangan", "Lainnya",
  ];
  const locations = [
    "Dusun Kemuning, Desa Ngargoyoso", "Dusun Segorogunung, Desa Ngargoyoso",
    "Dusun Jetis, Desa Ngargoyoso", "Dusun Puntukrejo, Desa Ngargoyoso",
    "Dusun Girimulyo, Desa Ngargoyoso",
  ];
  const durations: SurveyRow["businessDuration"][] = [
    "Kurang dari 1 Tahun", "1–3 Tahun", "4–5 Tahun", "6–10 Tahun", "Lebih dari 10 Tahun",
  ];

  const rows: SurveyRow[] = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const q1 = randScore();
    const q2 = randScore();
    const q3 = randScore();
    const q4 = randScore();
    const q5 = randScore();
    const q6 = randScore();
    const q7 = randScore();
    const average = calculateAverage({ q1, q2, q3, q4, q5, q6, q7 });
    const benefitPercentage = calculateBenefitPercentage(average);
    const businessType = businessTypes[i % businessTypes.length];
    rows.push({
      timestamp: new Date(now - i * 86400000 * Math.random() * 3).toISOString(),
      ownerName: owners[i % owners.length],
      businessName: businessNames[i % businessNames.length],
      businessType,
      businessTypeOther: businessType === "Lainnya" ? "Percetakan & Sablon" : undefined,
      location: locations[i % locations.length],
      businessDuration: durations[i % durations.length],
      q1,
      q2,
      q3,
      q4,
      q5,
      q6,
      q7,
      averageScore: average,
      benefitPercentage,
      suggestion: Math.random() > 0.3 ? suggestions[i % suggestions.length] : "",
    });
  }
  return rows;
}

function randScore(): number {
  // Skewed toward positive scores (3-5) to reflect a generally successful rollout
  const weights = [0.03, 0.07, 0.2, 0.35, 0.35];
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (r <= acc) return i + 1;
  }
  return 5;
}
