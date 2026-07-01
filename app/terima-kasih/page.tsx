"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Home, LayoutDashboard, Share2 } from "lucide-react";
import { useState } from "react";
import { THANK_YOU_MESSAGE } from "@/lib/constants";

export default function TerimaKasihPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/kuesioner` : "";
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // no-op, clipboard may be unavailable
    }
  };

  return (
    <div className="container-app flex min-h-[70vh] max-w-lg flex-col items-center justify-center py-16 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="relative mb-8 flex h-28 w-28 items-center justify-center"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-qris-green/30" />
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-qris-gradient shadow-glow">
          <motion.svg
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M4 12.5l5 5L20 6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            />
          </motion.svg>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Jawaban Anda Berhasil Terkirim!
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{THANK_YOU_MESSAGE}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-secondary">
            <Home size={16} /> Beranda
          </Link>
          <Link href="/dashboard" className="btn-primary">
            <LayoutDashboard size={16} /> Lihat Dashboard <ArrowRight size={16} />
          </Link>
        </div>

        <button
          onClick={handleCopyLink}
          className="mx-auto mt-6 flex items-center gap-1.5 text-sm font-medium text-qris-blue transition-opacity hover:opacity-70"
        >
          <Share2 size={14} /> {copied ? "Tautan disalin!" : "Bagikan tautan kuesioner ke sesama UMKM"}
        </button>
      </motion.div>
    </div>
  );
}
