"use client";

import { motion } from "framer-motion";
import { Store, Wallet, CheckCircle2 } from "lucide-react";

/**
 * Signature hero element: a QR code "scanning" into a completed cashless
 * payment, framed as a UMKM stall transaction. Built from CSS/SVG blocks
 * (not stock imagery) so it stays lightweight and on-brand.
 */
export default function QRScanIllustration() {
  const qrCells = generateQrPattern();

  return (
    <div className="relative mx-auto flex h-[340px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[340px]">
      {/* ambient glow */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-qris-gradient opacity-20 blur-3xl" />

      {/* floating stall badge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{ x: { duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        className="glass-card absolute -left-4 top-6 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-left-8"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-qris-yellow/25 text-qris-yellow-700">
          <Store size={16} />
        </span>
        <div className="text-left leading-tight">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-100">Warung UMKM</p>
          <p className="text-[10px] text-slate-400">Ngargoyoso</p>
        </div>
      </motion.div>

      {/* floating success badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
        transition={{ x: { duration: 0.6, delay: 0.15 }, y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 } }}
        className="glass-card absolute -right-4 bottom-10 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-right-9"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-qris-green/20 text-qris-green-700">
          <CheckCircle2 size={16} />
        </span>
        <div className="text-left leading-tight">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-100">Rp 25.000</p>
          <p className="text-[10px] text-qris-green-700">Pembayaran berhasil</p>
        </div>
      </motion.div>

      {/* main QR card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-card relative z-10 flex h-[260px] w-[260px] flex-col items-center justify-between rounded-3xl p-5 sm:h-[290px] sm:w-[290px]"
      >
        <div className="flex w-full items-center justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-300">
            QRIS
          </span>
          <Wallet size={14} className="text-qris-purple" />
        </div>

        <div className="relative h-[170px] w-[170px] overflow-hidden rounded-xl bg-white p-2 shadow-inner">
          <svg viewBox="0 0 29 29" className="h-full w-full">
            {qrCells.map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="1" height="1" fill="#0B1220" />
            ))}
            {/* finder patterns */}
            {[
              [0, 0],
              [22, 0],
              [0, 22],
            ].map(([fx, fy], i) => (
              <g key={`f-${i}`}>
                <rect x={fx} y={fy} width="7" height="7" fill="#0B1220" />
                <rect x={fx + 1} y={fy + 1} width="5" height="5" fill="white" />
                <rect x={fx + 2} y={fy + 2} width="3" height="3" fill="#0B5FFF" />
              </g>
            ))}
          </svg>
          {/* scan line */}
          <motion.div
            className="absolute left-0 right-0 h-[3px] bg-qris-blue shadow-[0_0_12px_2px_rgba(11,95,255,0.7)]"
            animate={{ top: ["4%", "94%", "4%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <p className="text-center text-[11px] leading-tight text-slate-500 dark:text-slate-300">
          Pindai untuk bayar
          <br />
          <span className="font-semibold text-qris-blue">Semua pembayaran, satu QR</span>
        </p>
      </motion.div>
    </div>
  );
}

function generateQrPattern(): [number, number][] {
  // Deterministic pseudo-random QR-like pattern (visual only, not a real QR).
  const cells: [number, number][] = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let x = 0; x < 29; x++) {
    for (let y = 0; y < 29; y++) {
      const inFinder =
        (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20);
      if (inFinder) continue;
      if (rand() > 0.62) cells.push([x, y]);
    }
  }
  return cells;
}
