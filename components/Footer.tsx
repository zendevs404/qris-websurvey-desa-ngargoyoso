import { QrCode } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10 dark:border-white/5">
      <div className="container-app flex flex-col items-center gap-3 text-center text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2 font-display font-semibold text-slate-700 dark:text-slate-200">
          <QrCode size={16} className="text-qris-blue" />
          Kuesioner QRIS UMKM Desa Ngargoyoso
        </div>
        <p className="max-w-md">
          Program evaluasi digitalisasi UMKM &mdash; Desa Ngargoyoso, Kecamatan
          Ngargoyoso, Kabupaten Karanganyar, Jawa Tengah.
        </p>
        <p className="text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Data disimpan aman melalui Google Sheets.
        </p>
      </div>
    </footer>
  );
}
