export type BusinessType =
  | "Makanan"
  | "Minuman"
  | "Retail/Toko Kelontong"
  | "Fashion"
  | "Kerajinan"
  | "Jasa"
  | "Pertanian"
  | "Peternakan"
  | "Perdagangan"
  | "Lainnya";

export type BusinessDuration =
  | "Kurang dari 1 Tahun"
  | "1–3 Tahun"
  | "4–5 Tahun"
  | "6–10 Tahun"
  | "Lebih dari 10 Tahun";

export interface RespondentProfile {
  ownerName: string;
  businessName: string;
  businessType: BusinessType | "";
  businessTypeOther?: string;
  location: string;
  businessDuration: BusinessDuration | "";
}

export interface QuestionnaireAnswers {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
  q6: number;
  q7: number;
  suggestion: string;
}

export interface QuestionnaireSubmission extends QuestionnaireAnswers, RespondentProfile {
  timestamp: string;
  averageScore: number;
  benefitPercentage: number;
}

export interface SurveyRow extends RespondentProfile {
  timestamp: string;
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
  q6: number;
  q7: number;
  averageScore: number;
  benefitPercentage: number;
  suggestion: string;
}

export interface DistributionItem {
  label: string;
  count: number;
}

export interface DashboardStats {
  totalRespondents: number;
  overallAverage: number;
  benefitPercentage: number;
  totalSuggestions: number;
  questionAverages: number[]; // length 7, Q1..Q7
  category: BenefitCategory;
  rows: SurveyRow[];
  businessTypeCount: number;
  businessTypeDistribution: DistributionItem[];
  durationDistribution: DistributionItem[];
  locationDistribution: DistributionItem[];
  profileInsight: string;
}

export type BenefitCategory =
  | "Sangat Rendah"
  | "Rendah"
  | "Cukup"
  | "Baik"
  | "Sangat Baik";

export interface Question {
  id: keyof Pick<QuestionnaireAnswers, "q1" | "q2" | "q3" | "q4" | "q5" | "q6" | "q7">;
  number: number;
  text: string;
}
