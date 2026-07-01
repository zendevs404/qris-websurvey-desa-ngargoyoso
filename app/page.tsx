"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ScanLine,
  ShieldCheck,
  TrendingUp,
  Users,
  Smartphone,
  BarChart3,
} from "lucide-react";
import QRScanIllustration from "@/components/QRScanIllustration";

const FEATURES = [
  {
    icon: ScanLine,
    title: "Cepat & Praktis",
    desc: "Isi kuesioner dalam waktu kurang dari 3 menit, tanpa perlu login.",
    color: "text-qris-blue bg-qris-blue/10",
  },
  {
    icon: ShieldCheck,
    title: "Aman & Privat",
    desc: "Data tersimpan langsung ke Google Sheets, hanya untuk kebutuhan evaluasi.",
    color: "text-qris-purple bg-qris-purple/10",
  },
  {
    icon: BarChart3,
    title: "Hasil Transparan",
    desc: "Lihat dashboard hasil evaluasi secara publik dan real-time.",
    color: "text-qris-green bg-qris-green/10",
  },
];

const STEPS = [
  { title: "Buka kuesioner", desc: "Klik tombol mulai dan baca deskripsi singkat evaluasi." },
  { title: "Nilai 7 pernyataan", desc: "Pilih skala 1–5 sesuai pengalaman Anda menggunakan QRIS." },
  { title: "Tulis saran", desc: "Sampaikan masukan agar QRIS makin bermanfaat bagi UMKM." },
  { title: "Kirim & selesai", desc: "Jawaban otomatis tersimpan dan berkontribusi ke dashboard desa." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-qris-gradient-soft dark:bg-none">
        <div className="pointer-events-none absolute inset-0 bg-qris-mesh opacity-70" />
        <div className="container-app relative grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">
              <Smartphone size={13} /> Digitalisasi UMKM Desa Ngargoyoso
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Kuesioner Evaluasi{" "}
              <span className="gradient-text">Penggunaan QRIS</span> bagi UMKM
            </h1>
            <p className="mt-5 max-w-lg text-slate-600 dark:text-slate-300">
              Bantu kami mengukur pemahaman, manfaat, dan penerimaan QRIS di
              kalangan pelaku UMKM Desa Ngargoyoso, Kecamatan Ngargoyoso,
              Kabupaten Karanganyar &mdash; suara Anda menentukan arah
              pengembangan pembayaran digital di desa.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/kuesioner" className="btn-primary">
                Mulai Isi Kuesioner <ArrowRight size={18} />
              </Link>
              <Link href="/dashboard" className="btn-secondary">
                <TrendingUp size={18} /> Lihat Dashboard Hasil
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Users size={14} /> Terbuka untuk seluruh pelaku UMKM Desa Ngargoyoso
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <QRScanIllustration />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-app py-16 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6"
            >
              <span className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${f.color}`}>
                <f.icon size={20} />
              </span>
              <h3 className="font-display text-lg font-semibold text-slate-800 dark:text-slate-100">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white/60 py-16 dark:bg-white/[0.02] sm:py-20">
        <div className="container-app">
          <div className="mb-10 max-w-xl">
            <span className="section-eyebrow">Alur Pengisian</span>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Empat langkah, kurang dari 3 menit
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative rounded-3xl border border-black/5 bg-white p-5 shadow-softer dark:border-white/10 dark:bg-white/5"
              >
                <span className="font-mono text-xs font-bold text-qris-blue">
                  0{i + 1}
                </span>
                <h4 className="mt-2 font-display font-semibold text-slate-800 dark:text-slate-100">
                  {s.title}
                </h4>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-app py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-qris-gradient px-6 py-14 text-center sm:px-12"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-14 -left-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Suara Anda membentuk masa depan UMKM digital
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/85">
            Luangkan waktu sebentar untuk berbagi pengalaman menggunakan QRIS
            di usaha Anda.
          </p>
          <Link
            href="/kuesioner"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-qris-blue-700 shadow-lg transition-transform hover:scale-105"
          >
            Isi Kuesioner Sekarang <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </>
  );
}
