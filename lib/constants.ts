import { BusinessDuration, BusinessType, Question } from "@/types";

export const BUSINESS_TYPES: BusinessType[] = [
  "Makanan",
  "Minuman",
  "Retail/Toko Kelontong",
  "Fashion",
  "Kerajinan",
  "Jasa",
  "Pertanian",
  "Peternakan",
  "Perdagangan",
  "Lainnya",
];

export const BUSINESS_DURATIONS: BusinessDuration[] = [
  "Kurang dari 1 Tahun",
  "1–3 Tahun",
  "4–5 Tahun",
  "6–10 Tahun",
  "Lebih dari 10 Tahun",
];

export const LOCATION_PLACEHOLDER = "Contoh: Dusun Kemuning, Desa Ngargoyoso";

export const PRIVACY_NOTICE =
  "Data identitas usaha hanya digunakan untuk keperluan penelitian dan evaluasi penggunaan QRIS pada UMKM Desa Ngargoyoso. Data tidak akan dipublikasikan secara individual.";

export const WIZARD_STEPS = [
  { number: 1, title: "Data Profil UMKM" },
  { number: 2, title: "Kuesioner QRIS" },
  { number: 3, title: "Konfirmasi dan Submit" },
];

export const QUESTIONS: Question[] = [
  { id: "q1", number: 1, text: "Saya sudah paham cara menggunakan QRIS." },
  { id: "q2", number: 2, text: "QRIS cepat dan praktis untuk digunakan." },
  { id: "q3", number: 3, text: "QRIS membantu pengelolaan keuangan usaha saya." },
  { id: "q4", number: 4, text: "Dana dari transaksi QRIS masuk dengan cepat." },
  { id: "q5", number: 5, text: "Saya berharap QRIS dapat menarik lebih banyak pelanggan." },
  { id: "q6", number: 6, text: "Saya mudah memantau saldo QRIS yang masuk." },
  { id: "q7", number: 7, text: "Saya akan menggunakan QRIS dalam jangka panjang." },
];

export const SCALE_LABELS: Record<number, string> = {
  1: "Sangat Tidak Setuju",
  2: "Tidak Setuju",
  3: "Netral / Cukup Setuju",
  4: "Setuju",
  5: "Sangat Setuju",
};

export const QUESTION_SHORT_LABELS = [
  "Pemahaman QRIS",
  "Kecepatan & Kepraktisan",
  "Bantu Kelola Keuangan",
  "Kecepatan Dana Masuk",
  "Harapan Tambah Pelanggan",
  "Kemudahan Pantau Saldo",
  "Niat Penggunaan Jangka Panjang",
];

export const SITE_TITLE =
  "Kuesioner Evaluasi Penggunaan QRIS bagi UMKM Desa Ngargoyoso";

export const SITE_DESCRIPTION =
  "Kuesioner evaluasi penggunaan QRIS bagi pelaku UMKM di Desa Ngargoyoso, Kecamatan Ngargoyoso, Kabupaten Karanganyar, Jawa Tengah.";

export const THANK_YOU_MESSAGE =
  "Terima kasih atas partisipasi Anda dalam evaluasi penggunaan QRIS. Masukan Anda sangat bermanfaat untuk pengembangan UMKM yang lebih digital dan modern.";

export const INTRO_MESSAGE =
  "Terima kasih telah berpartisipasi dalam evaluasi penggunaan QRIS. Data yang diberikan hanya digunakan untuk kebutuhan evaluasi dan pengembangan digitalisasi UMKM di Desa Ngargoyoso.";
