"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import {
  Loader2,
  Info,
  ArrowRight,
  ArrowLeft,
  PenLine,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import RatingCard from "@/components/RatingCard";
import { ScaleInfoCard, ScaleInfoStickyButton } from "@/components/ScaleInfoCard";
import ProgressBar from "@/components/ProgressBar";
import StepIndicator from "@/components/StepIndicator";
import RespondentProfileForm from "@/components/RespondentProfileForm";
import { QUESTIONS, INTRO_MESSAGE, SCALE_LABELS, PRIVACY_NOTICE } from "@/lib/constants";
import { QuestionnaireAnswers, RespondentProfile } from "@/types";
import { submitQuestionnaire } from "@/lib/googleSheets";
import { calculateAverage, calculateBenefitPercentage, effectiveBusinessType } from "@/lib/analysis";

type FormValues = {
  ownerName: string;
  businessName: string;
  businessType: string;
  businessTypeOther?: string;
  location: string;
  businessDuration: string;
  q1?: number;
  q2?: number;
  q3?: number;
  q4?: number;
  q5?: number;
  q6?: number;
  q7?: number;
  suggestion: string;
};

const PROFILE_FIELDS: (keyof FormValues)[] = [
  "ownerName",
  "businessName",
  "businessType",
  "businessTypeOther",
  "location",
  "businessDuration",
];

export default function KuesionerPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      ownerName: "",
      businessName: "",
      businessType: "",
      businessTypeOther: "",
      location: "",
      businessDuration: "",
      q1: undefined,
      q2: undefined,
      q3: undefined,
      q4: undefined,
      q5: undefined,
      q6: undefined,
      q7: undefined,
      suggestion: "",
    },
    mode: "onChange",
  });

  const watched = watch();
  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => watched[q.id as keyof FormValues] !== undefined).length,
    [watched]
  );
  const allQuestionsFilled = answeredCount === QUESTIONS.length;

  const goToStep2 = async () => {
    const valid = await trigger(PROFILE_FIELDS);
    if (valid) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToStep3 = async () => {
    const valid = await trigger([...QUESTIONS.map((q) => q.id as keyof FormValues)]);
    if (valid) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const backToStep = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    setIsSubmitting(true);

    const profile: RespondentProfile = {
      ownerName: values.ownerName.trim(),
      businessName: values.businessName.trim(),
      businessType: values.businessType as RespondentProfile["businessType"],
      businessTypeOther: values.businessTypeOther?.trim() || undefined,
      location: values.location.trim(),
      businessDuration: values.businessDuration as RespondentProfile["businessDuration"],
    };

    const answers: QuestionnaireAnswers = {
      q1: values.q1!,
      q2: values.q2!,
      q3: values.q3!,
      q4: values.q4!,
      q5: values.q5!,
      q6: values.q6!,
      q7: values.q7!,
      suggestion: values.suggestion?.trim() || "",
    };

    const result = await submitQuestionnaire(profile, answers);
    setIsSubmitting(false);

    if (result.success) {
      router.push("/terima-kasih");
    } else {
      setSubmitError(result.message || "Terjadi kesalahan saat mengirim data. Silakan coba lagi.");
    }
  };

  const average = allQuestionsFilled
    ? calculateAverage({
        q1: watched.q1!,
        q2: watched.q2!,
        q3: watched.q3!,
        q4: watched.q4!,
        q5: watched.q5!,
        q6: watched.q6!,
        q7: watched.q7!,
      })
    : 0;
  const benefitPercentage = allQuestionsFilled ? calculateBenefitPercentage(average) : 0;

  return (
    <div className="container-app max-w-3xl py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Kuesioner Evaluasi</span>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Evaluasi Penggunaan QRIS bagi UMKM
        </h1>
        {step === 2 && (
          <div className="mt-4 flex gap-3 rounded-2xl border border-qris-blue/15 bg-qris-blue-50 p-4 text-sm text-qris-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-qris-blue-300">
            <Info size={18} className="mt-0.5 shrink-0" />
            <p>{INTRO_MESSAGE}</p>
          </div>
        )}
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
        <StepIndicator currentStep={step} />

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <RespondentProfileForm
                control={control as any}
                errors={errors}
                watchedBusinessType={watched.businessType}
              />

              <div className="mt-8 flex justify-end">
                <button type="button" onClick={goToStep2} className="btn-primary w-full sm:w-auto sm:px-10">
                  Lanjut ke Kuesioner <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <ProgressBar answered={answeredCount} total={QUESTIONS.length} />

              <ScaleInfoCard />
              <ScaleInfoStickyButton />

              <div className="space-y-4">
                {QUESTIONS.map((q) => (
                  <Controller
                    key={q.id}
                    name={q.id as keyof FormValues}
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <RatingCard
                        questionNumber={q.number}
                        questionText={q.text}
                        value={field.value as number | undefined}
                        onChange={field.onChange}
                        error={errors[q.id as keyof FormValues] ? "Pertanyaan ini wajib diisi." : undefined}
                      />
                    )}
                  />
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-3xl p-5 sm:p-6"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-qris-purple/10 font-mono text-sm font-bold text-qris-purple-700 dark:bg-qris-purple-500/15 dark:text-qris-purple-300">
                      8
                    </span>
                    <div>
                      <p className="pt-1 text-sm font-medium text-slate-700 dark:text-slate-100 sm:text-base">
                        Apa rekomendasi atau saran dari Anda terkait penggunaan QRIS?
                      </p>
                      <p className="text-xs text-slate-400">Opsional</p>
                    </div>
                  </div>
                  <Controller
                    name="suggestion"
                    control={control}
                    render={({ field }) => (
                      <textarea
                        {...field}
                        rows={4}
                        placeholder="Tuliskan saran atau masukan Anda di sini…"
                        className="w-full resize-none rounded-2xl border border-black/10 bg-white/80 p-4 text-sm text-slate-700 outline-none transition-colors focus:border-qris-blue focus:ring-2 focus:ring-qris-blue/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                      />
                    )}
                  />
                </motion.div>
              </div>

              <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
                <button type="button" onClick={() => backToStep(1)} className="btn-secondary w-full sm:w-auto">
                  <ArrowLeft size={18} /> Kembali
                </button>
                <button
                  type="button"
                  onClick={goToStep3}
                  disabled={!allQuestionsFilled}
                  className="btn-primary w-full sm:w-auto sm:px-10"
                >
                  Lanjut ke Konfirmasi <ArrowRight size={18} />
                </button>
              </div>
              {!allQuestionsFilled && (
                <p className="mt-3 text-center text-xs text-slate-400">
                  Lengkapi pertanyaan 1&ndash;7 untuk melanjutkan.
                </p>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-4">
                {/* Profile summary */}
                <div className="glass-card rounded-3xl p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">
                      Data Profil UMKM
                    </h3>
                    <button
                      type="button"
                      onClick={() => backToStep(1)}
                      className="flex items-center gap-1 text-xs font-medium text-qris-blue hover:underline"
                    >
                      <PenLine size={13} /> Ubah
                    </button>
                  </div>
                  <dl className="grid gap-3 text-sm sm:grid-cols-2">
                    <SummaryItem label="Nama Pemilik" value={watched.ownerName} />
                    <SummaryItem label="Nama Usaha" value={watched.businessName} />
                    <SummaryItem
                      label="Jenis Usaha"
                      value={effectiveBusinessType({
                        businessType: watched.businessType as any,
                        businessTypeOther: watched.businessTypeOther,
                      })}
                    />
                    <SummaryItem label="Lama Usaha" value={watched.businessDuration} />
                    <SummaryItem label="Lokasi Usaha" value={watched.location} className="sm:col-span-2" />
                  </dl>
                </div>

                {/* Questionnaire summary */}
                <div className="glass-card rounded-3xl p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">
                      Jawaban Kuesioner
                    </h3>
                    <button
                      type="button"
                      onClick={() => backToStep(2)}
                      className="flex items-center gap-1 text-xs font-medium text-qris-blue hover:underline"
                    >
                      <PenLine size={13} /> Ubah
                    </button>
                  </div>
                  <ul className="space-y-2.5">
                    {QUESTIONS.map((q) => {
                      const v = watched[q.id as keyof FormValues] as number | undefined;
                      return (
                        <li key={q.id} className="flex items-start justify-between gap-4 text-sm">
                          <span className="text-slate-600 dark:text-slate-300">
                            {q.number}. {q.text}
                          </span>
                          <span className="shrink-0 rounded-full bg-qris-blue/10 px-2.5 py-1 font-mono text-xs font-bold text-qris-blue-700 dark:bg-qris-blue-500/15 dark:text-qris-blue-300">
                            {v} &mdash; {v ? SCALE_LABELS[v] : "-"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  {watched.suggestion?.trim() && (
                    <div className="mt-4 rounded-2xl bg-black/[0.02] p-4 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Saran
                      </p>
                      <p>{watched.suggestion}</p>
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap gap-3">
                    <span className="rounded-full bg-qris-purple/10 px-3 py-1.5 text-xs font-semibold text-qris-purple-700 dark:bg-qris-purple-500/15 dark:text-qris-purple-300">
                      Rata-rata: {average.toFixed(2)} / 5
                    </span>
                    <span className="rounded-full bg-qris-green/10 px-3 py-1.5 text-xs font-semibold text-qris-green-700 dark:bg-qris-green-500/15 dark:text-qris-green-300">
                      Kebermanfaatan: {benefitPercentage}%
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 rounded-2xl border border-qris-blue/15 bg-qris-blue-50 p-4 text-sm text-qris-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-qris-blue-300">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                  <p>{PRIVACY_NOTICE}</p>
                </div>
              </div>

              {submitError && (
                <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-600 dark:bg-red-500/10">
                  {submitError}
                </p>
              )}

              <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
                <button type="button" onClick={() => backToStep(2)} className="btn-secondary w-full sm:w-auto">
                  <ArrowLeft size={18} /> Kembali
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto sm:px-10">
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Mengirim...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} /> Kirim Jawaban
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

function SummaryItem({
  label,
  value,
  className,
}: {
  label: string;
  value?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
      <dd className="mt-0.5 font-medium text-slate-700 dark:text-slate-100">{value || "-"}</dd>
    </div>
  );
}
