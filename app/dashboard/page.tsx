"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Gauge,
  Percent,
  MessageSquareText,
  Sparkles,
  FileDown,
  FileSpreadsheet,
  Loader2,
  RefreshCcw,
  Store,
  MapPin,
  CalendarClock,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import QuestionBarChart from "@/components/charts/QuestionBarChart";
import BenefitRadarChart from "@/components/charts/BenefitRadarChart";
import CategoryPieChart from "@/components/charts/CategoryPieChart";
import BusinessTypePieChart from "@/components/charts/BusinessTypePieChart";
import BusinessDurationBarChart from "@/components/charts/BusinessDurationBarChart";
import SuggestionsList from "@/components/SuggestionsList";
import ProfileBreakdownCard from "@/components/ProfileBreakdownCard";
import { fetchSurveyData } from "@/lib/googleSheets";
import {
  calculateBenefitPercentage,
  categorize,
  computeBusinessTypeDistribution,
  computeDurationDistribution,
  computeLocationDistribution,
  computeQuestionAverages,
  generateAutoInsight,
  generateProfileInsight,
} from "@/lib/analysis";
import { DashboardStats, SurveyRow } from "@/types";
import { exportToExcel, exportToPDF } from "@/lib/export";

export default function DashboardPage() {
  const [rows, setRows] = useState<SurveyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState<"excel" | "pdf" | null>(null);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchSurveyData();
    setRows(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const stats: DashboardStats = useMemo(() => {
    const questionAverages = computeQuestionAverages(rows);
    const overallAverage =
      questionAverages.reduce((a, b) => a + b, 0) / (questionAverages.length || 1);
    const roundedAverage = Number(overallAverage.toFixed(2));
    const benefitPercentage = calculateBenefitPercentage(roundedAverage);
    const businessTypeDistribution = computeBusinessTypeDistribution(rows);
    const durationDistribution = computeDurationDistribution(rows);
    const locationDistribution = computeLocationDistribution(rows);
    return {
      totalRespondents: rows.length,
      overallAverage: roundedAverage,
      benefitPercentage,
      totalSuggestions: rows.filter((r) => r.suggestion?.trim()).length,
      questionAverages,
      category: categorize(benefitPercentage),
      rows,
      businessTypeCount: businessTypeDistribution.length,
      businessTypeDistribution,
      durationDistribution,
      locationDistribution,
      profileInsight: generateProfileInsight(rows),
    };
  }, [rows]);

  const insight = generateAutoInsight(stats.benefitPercentage, stats.category, stats.questionAverages);

  const handleExport = async (type: "excel" | "pdf") => {
    setExporting(type);
    try {
      if (type === "excel") await exportToExcel(rows, stats);
      else await exportToPDF(rows, stats);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="container-app py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">Dashboard Publik</span>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Hasil Evaluasi Penggunaan QRIS
          </h1>
          <p className="mt-2 max-w-lg text-sm text-slate-500 dark:text-slate-400">
            Data diambil langsung dari Google Sheets dan diperbarui setiap kali
            ada responden baru.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={loadData} className="btn-secondary !px-4 !py-2.5 text-sm">
            <RefreshCcw size={14} className={loading ? "animate-spin" : ""} /> Muat Ulang
          </button>
          <button
            onClick={() => handleExport("excel")}
            disabled={exporting !== null || rows.length === 0}
            className="btn-secondary !px-4 !py-2.5 text-sm"
          >
            {exporting === "excel" ? <Loader2 size={14} className="animate-spin" /> : <FileSpreadsheet size={14} />}
            Excel
          </button>
          <button
            onClick={() => handleExport("pdf")}
            disabled={exporting !== null || rows.length === 0}
            className="btn-primary !px-4 !py-2.5 text-sm"
          >
            {exporting === "pdf" ? <Loader2 size={14} className="animate-spin" /> : <FileDown size={14} />}
            PDF
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 size={28} className="animate-spin text-qris-blue" />
          <p className="text-sm">Memuat data dari Google Sheets...</p>
        </div>
      ) : (
        <>
          {/* STATS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Users} label="Total Responden" value={String(stats.totalRespondents)} accent="#0B5FFF" delay={0} />
            <StatCard icon={Gauge} label="Rata-rata Keseluruhan" value={stats.overallAverage.toFixed(2)} accent="#7B3FE4" delay={0.05} />
            <StatCard icon={Percent} label="Kebermanfaatan QRIS" value={`${stats.benefitPercentage}%`} accent="#00B368" delay={0.1} />
            <StatCard icon={MessageSquareText} label="Jumlah Saran Masuk" value={String(stats.totalSuggestions)} accent="#FFC629" delay={0.15} />
          </div>

          {/* AUTO INSIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-6 flex gap-3 rounded-3xl bg-qris-gradient p-5 text-white shadow-glow sm:p-6"
          >
            <Sparkles size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                Analisis Otomatis
              </p>
              <p className="mt-1.5 text-sm leading-relaxed sm:text-base">{insight}</p>
            </div>
          </motion.div>

          {/* CHARTS */}
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <h3 className="mb-4 font-display font-semibold text-slate-800 dark:text-slate-100">
                Rata-rata Skor per Pertanyaan
              </h3>
              <div className="h-64">
                <QuestionBarChart averages={stats.questionAverages} />
              </div>
            </div>
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <h3 className="mb-4 font-display font-semibold text-slate-800 dark:text-slate-100">
                Peta Kebermanfaatan QRIS
              </h3>
              <div className="h-64">
                <BenefitRadarChart averages={stats.questionAverages} />
              </div>
            </div>
            <div className="glass-card rounded-3xl p-5 sm:p-6 lg:col-span-1">
              <h3 className="mb-4 font-display font-semibold text-slate-800 dark:text-slate-100">
                Distribusi Kategori Kebermanfaatan
              </h3>
              <div className="h-64">
                <CategoryPieChart rows={rows} />
              </div>
            </div>
            <div className="lg:col-span-1">
              <SuggestionsList rows={rows} />
            </div>
          </div>

          {/* PROFILE ANALYTICS */}
          <div className="mt-10">
            <span className="section-eyebrow">Analisis Profil Responden</span>
            <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Profil UMKM Peserta Kuesioner
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Users} label="Total Responden" value={String(stats.totalRespondents)} accent="#0B5FFF" delay={0} />
            <StatCard icon={Store} label="Jumlah Jenis Usaha" value={String(stats.businessTypeCount)} accent="#7B3FE4" delay={0.05} />
            <StatCard
              icon={CalendarClock}
              label="Lama Usaha Terbanyak"
              value={
                stats.durationDistribution.reduce(
                  (max, d) => (d.count > max.count ? d : max),
                  stats.durationDistribution[0] || { label: "-", count: 0 }
                ).label
              }
              accent="#00B368"
              delay={0.1}
            />
            <StatCard
              icon={MapPin}
              label="Jumlah Lokasi Usaha"
              value={String(stats.locationDistribution.length)}
              accent="#FFC629"
              delay={0.15}
            />
          </div>

          {/* PROFILE AUTO INSIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-6 flex gap-3 rounded-3xl bg-qris-gradient p-5 text-white shadow-glow sm:p-6"
          >
            <Sparkles size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                Analisis Otomatis Profil UMKM
              </p>
              <p className="mt-1.5 text-sm leading-relaxed sm:text-base">{stats.profileInsight}</p>
            </div>
          </motion.div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <h3 className="mb-4 font-display font-semibold text-slate-800 dark:text-slate-100">
                Sebaran Jenis Usaha
              </h3>
              <div className="h-64">
                <BusinessTypePieChart distribution={stats.businessTypeDistribution} />
              </div>
            </div>
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <h3 className="mb-4 font-display font-semibold text-slate-800 dark:text-slate-100">
                Sebaran Lama Usaha Berjalan
              </h3>
              <div className="h-64">
                <BusinessDurationBarChart distribution={stats.durationDistribution} />
              </div>
            </div>
            <div className="lg:col-span-2">
              <ProfileBreakdownCard
                icon={MapPin}
                title="Sebaran Lokasi Usaha"
                items={stats.locationDistribution}
                accent="#0B5FFF"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
