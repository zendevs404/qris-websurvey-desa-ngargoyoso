"use client";

import { motion } from "framer-motion";
import { Controller, Control, FieldErrors, FieldValues } from "react-hook-form";
import { ShieldCheck, User, Store, Tag, MapPin, CalendarClock, ChevronDown } from "lucide-react";
import { BUSINESS_DURATIONS, BUSINESS_TYPES, LOCATION_PLACEHOLDER, PRIVACY_NOTICE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";

export type ProfileFormValues = {
  ownerName: string;
  businessName: string;
  businessType: string;
  businessTypeOther?: string;
  location: string;
  businessDuration: string;
};

interface RespondentProfileFormProps {
  control: Control<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watchedBusinessType?: string;
}

const inputClass =
  "w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition-colors focus:border-qris-blue focus:ring-2 focus:ring-qris-blue/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100";

const labelClass =
  "mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-100";

const selectClass =
  "w-full cursor-pointer appearance-none rounded-2xl border border-black/10 bg-white px-4 py-3 pr-10 text-sm text-slate-700 outline-none transition-all duration-200 hover:border-qris-blue/40 hover:shadow-softer focus:border-qris-blue focus:ring-2 focus:ring-qris-blue/20 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-qris-blue-300/50 dark:focus:border-qris-blue-300 dark:focus:ring-qris-blue-300/20";

export default function RespondentProfileForm({
  control,
  errors,
  watchedBusinessType,
}: RespondentProfileFormProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  // Explicit colors for the native <option> list — Tailwind's dark: classes
  // don't reach the browser-rendered dropdown popup, so we set them inline.
  const optionStyle = {
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    color: isDark ? "#f1f5f9" : "#334155",
  };

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="glass-card rounded-3xl p-5 sm:p-6"
      >
        <div className="mb-5 flex items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-qris-blue/10 text-qris-blue-700 dark:bg-qris-blue-500/15 dark:text-qris-blue-300">
            <Store size={16} />
          </span>
          <h2 className="font-display font-semibold text-slate-800 dark:text-slate-100">
            Informasi Responden
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* 1. Nama Lengkap Pemilik Usaha */}
          <div className="sm:col-span-1">
            <label className={labelClass}>
              <User size={15} className="text-slate-400" />
              Nama Lengkap Pemilik Usaha <span className="text-red-500">*</span>
            </label>
            <Controller
              name="ownerName"
              control={control}
              rules={{
                required: "Nama pemilik usaha wajib diisi.",
                minLength: { value: 3, message: "Minimal 3 karakter." },
              }}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  placeholder="Contoh: Sri Wahyuni"
                  className={cn(inputClass, errors.ownerName && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                />
              )}
            />
            {errors.ownerName && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.ownerName.message)}</p>
            )}
          </div>

          {/* 2. Nama Usaha */}
          <div className="sm:col-span-1">
            <label className={labelClass}>
              <Store size={15} className="text-slate-400" />
              Nama Usaha <span className="text-red-500">*</span>
            </label>
            <Controller
              name="businessName"
              control={control}
              rules={{ required: "Nama usaha wajib diisi." }}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  placeholder="Contoh: Warung Makan Sedap"
                  className={cn(inputClass, errors.businessName && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                />
              )}
            />
            {errors.businessName && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.businessName.message)}</p>
            )}
          </div>

          {/* 3. Jenis Usaha */}
          <div className="sm:col-span-1">
            <label className={labelClass}>
              <Tag size={15} className="text-slate-400" />
              Jenis Usaha <span className="text-red-500">*</span>
            </label>
            <Controller
              name="businessType"
              control={control}
              rules={{ required: "Jenis usaha wajib dipilih." }}
              render={({ field }) => (
                <div className="group relative">
                  <select
                    {...field}
                    style={{ colorScheme: theme }}
                    className={cn(selectClass, errors.businessType && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                  >
                    <option value="" style={optionStyle}>
                      Pilih jenis usaha…
                    </option>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t} style={optionStyle}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 group-focus-within:rotate-180 group-focus-within:text-qris-blue dark:text-slate-500 dark:group-focus-within:text-qris-blue-300"
                  />
                </div>
              )}
            />
            {errors.businessType && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.businessType.message)}</p>
            )}
          </div>

          {/* 5. Lama Usaha Berjalan */}
          <div className="sm:col-span-1">
            <label className={labelClass}>
              <CalendarClock size={15} className="text-slate-400" />
              Lama Usaha Berjalan <span className="text-red-500">*</span>
            </label>
            <Controller
              name="businessDuration"
              control={control}
              rules={{ required: "Lama usaha wajib dipilih." }}
              render={({ field }) => (
                <div className="group relative">
                  <select
                    {...field}
                    style={{ colorScheme: theme }}
                    className={cn(selectClass, errors.businessDuration && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                  >
                    <option value="" style={optionStyle}>
                      Pilih lama usaha…
                    </option>
                    {BUSINESS_DURATIONS.map((d) => (
                      <option key={d} value={d} style={optionStyle}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 group-focus-within:rotate-180 group-focus-within:text-qris-blue dark:text-slate-500 dark:group-focus-within:text-qris-blue-300"
                  />
                </div>
              )}
            />
            {errors.businessDuration && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.businessDuration.message)}</p>
            )}
          </div>

          {/* Jenis Usaha Lainnya (conditional) */}
          {watchedBusinessType === "Lainnya" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="sm:col-span-2"
            >
              <label className={labelClass}>
                <Tag size={15} className="text-slate-400" />
                Sebutkan Jenis Usaha <span className="text-red-500">*</span>
              </label>
              <Controller
                name="businessTypeOther"
                control={control}
                rules={{
                  validate: (value) =>
                    watchedBusinessType !== "Lainnya" || !!value?.trim() || "Sebutkan jenis usaha Anda.",
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Contoh: Percetakan & Sablon"
                    className={cn(inputClass, errors.businessTypeOther && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                  />
                )}
              />
              {errors.businessTypeOther && (
                <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.businessTypeOther.message)}</p>
              )}
            </motion.div>
          )}

          {/* 4. Lokasi Usaha */}
          <div className="sm:col-span-2">
            <label className={labelClass}>
              <MapPin size={15} className="text-slate-400" />
              Lokasi Usaha <span className="text-red-500">*</span>
            </label>
            <Controller
              name="location"
              control={control}
              rules={{ required: "Lokasi usaha wajib diisi." }}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  placeholder={LOCATION_PLACEHOLDER}
                  className={cn(inputClass, errors.location && "border-red-400 focus:border-red-400 focus:ring-red-200")}
                />
              )}
            />
            {errors.location && (
              <p className="mt-1.5 text-xs font-medium text-red-500">{String(errors.location.message)}</p>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="flex gap-3 rounded-2xl border border-qris-blue/15 bg-qris-blue-50 p-4 text-sm text-qris-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-qris-blue-300"
      >
        <ShieldCheck size={18} className="mt-0.5 shrink-0" />
        <p>{PRIVACY_NOTICE}</p>
      </motion.div>
    </div>
  );
}
