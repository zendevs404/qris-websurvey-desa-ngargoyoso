# Kuesioner Evaluasi Penggunaan QRIS — UMKM Desa Ngargoyoso

Website kuesioner evaluasi penggunaan QRIS bagi pelaku UMKM di Desa Ngargoyoso,
Kecamatan Ngargoyoso, Kabupaten Karanganyar, Jawa Tengah. Data disimpan di
Google Sheets melalui Google Apps Script Web App — **tanpa database**.

## Fitur

- Landing page dengan ilustrasi animasi QR scan (Framer Motion + SVG, tanpa aset eksternal)
- Alur pengisian 3 tahap dengan step indicator: (1) Data Profil UMKM, (2) Kuesioner QRIS, (3) Konfirmasi dan Submit
- Form profil responden UMKM: nama pemilik, nama usaha, jenis usaha (dengan opsi "Lainnya"), lokasi usaha, lama usaha berjalan — beserta notifikasi privasi data
- Form kuesioner 7 pertanyaan skala 1–5 + 1 pertanyaan terbuka, dengan progress bar & validasi
- Halaman konfirmasi yang merangkum data profil & jawaban sebelum dikirim, dengan opsi "Ubah" untuk kembali ke tahap sebelumnya
- Kirim jawaban (profil + kuesioner) langsung ke Google Sheets via Apps Script
- Halaman terima kasih dengan animasi checkmark
- Dashboard publik: total responden, rata-rata, persentase kebermanfaatan, jumlah saran
- Grafik Bar, Radar, dan Pie (Chart.js) + analisis otomatis berbasis data
- Analisis profil UMKM: jumlah jenis usaha, sebaran lama usaha, sebaran lokasi usaha, grafik pie jenis usaha, grafik bar lama usaha, dan kesimpulan otomatis
- Daftar saran responden dengan pencarian, filter tanggal, dan pagination
- Export hasil ke Excel (.xlsx, multi-sheet: ringkasan, data responden, sebaran jenis usaha/lama usaha/lokasi) dan PDF (termasuk data profil UMKM)
- Dark mode / light mode
- Mobile-first, responsive, SEO friendly

## Struktur Project

```
app/
  page.tsx                 # Landing / hero
  kuesioner/page.tsx        # Wizard 3 tahap: profil, kuesioner, konfirmasi
  terima-kasih/page.tsx     # Halaman sukses
  dashboard/page.tsx        # Dashboard hasil + analisis profil UMKM
  layout.tsx, globals.css
components/                 # RatingCard, ProgressBar, StepIndicator,
                             # RespondentProfileForm, ProfileBreakdownCard,
                             # Navbar, Footer, QRScanIllustration, StatCard,
                             # SuggestionsList, charts/ (Bar, Radar, Pie)
lib/
  constants.ts               # Daftar pertanyaan, jenis usaha, lama usaha & teks statis
  analysis.ts                 # Rumus rata-rata, persentase, kategori, insight profil & kuesioner
  googleSheets.ts              # Client fetch/submit ke Apps Script
  export.ts                     # Export Excel & PDF
google-apps-script/Code.gs     # Backend Apps Script (copy-paste ke Google Sheets)
```

## Setup Google Sheets + Apps Script

1. Buat Google Sheet baru.
2. Buka **Extensions → Apps Script**.
3. Hapus isi `Code.gs` default, lalu salin seluruh isi file
   `google-apps-script/Code.gs` dari project ini ke sana.
4. Jalankan fungsi `setupSheet` sekali (tombol ▶ Run) untuk membuat header
   kolom otomatis. Setujui izin akses saat diminta.
5. Klik **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Salin URL Web App yang muncul (formatnya seperti
   `https://script.google.com/macros/s/xxxxx/exec`).

Struktur kolom sheet yang dihasilkan:

```
Timestamp | Nama Pemilik | Nama Usaha | Jenis Usaha | Lokasi Usaha | Lama Usaha | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Average Score | Benefit Percentage | Suggestion
```

> Jika responden memilih jenis usaha "Lainnya", nilai yang tersimpan pada
> kolom **Jenis Usaha** adalah teks yang diketik manual oleh responden.

> **Upgrade dari struktur lama?** Jika sheet Anda masih memakai struktur lama
> (tanpa kolom profil UMKM), buat sheet baru lalu jalankan `setupSheet` di
> sana, atau sesuaikan header kolom pada sheet lama secara manual agar
> urutannya sama seperti di atas sebelum menerima data baru.

## Rumus Analisis

- **Rata-rata** = (Q1+Q2+Q3+Q4+Q5+Q6+Q7) ÷ 7
- **Persentase Kebermanfaatan** = (Rata-rata ÷ 5) × 100%
- **Kategori**:
  - 0–20% = Sangat Rendah
  - 21–40% = Rendah
  - 41–60% = Cukup
  - 61–80% = Baik
  - 81–100% = Sangat Baik

## Teknologi

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Chart.js (react-chartjs-2) · React Hook Form · Lucide React · SheetJS (xlsx) ·
jsPDF · Google Sheets + Google Apps Script · Vercel
