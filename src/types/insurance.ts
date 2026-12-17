export type ProviderId = 'LIC';

export type PolicyCategory =
  | 'Endowment'
  | 'Moneyback'
  | 'Whole Life'
  | 'Child'
  | 'Term'
  | 'Annuity'
  | 'Ulip'
  | 'Micro'
  | 'Health';

export type PaymentFrequency = 'Yearly' | 'Half-Yearly' | 'Quarterly' | 'Monthly';

export interface PolicyBenefitItem {
  title: string;
  description: string;
}

export interface BrochureSection {
  title: string;
  content: string;
  bulletPoints?: string[];
}

export interface Policy {
  id: string;
  name: string;
  planNumberOrUin: string;
  provider: ProviderId;
  providerFullName: string;
  category: PolicyCategory;
  tagline: string;
  description: string;
  minAge: number;
  maxAge: number;
  minTerm: number;
  maxTerm: number;
  pptOptions: number[]; // Premium Paying Term options
  minSumAssured: number;
  maxSumAssured: number | null; // null means no upper limit
  isHealthInsurance: boolean;
  isWholeLife?: boolean;
  guaranteedAdditionPerThousand?: number;
  annualSurvivalBenefitPercent?: number; // e.g., 8% for Jeevan Umang
  estimatedAnnualReturnRate?: number; // for savings/endowment (e.g., 7.5% - 8.2%)
  keyHighlights: string[];
  benefits: {
    deathBenefit?: string;
    maturityBenefit?: string;
    survivalBenefit?: string;
    taxBenefit: string;
    hospitalization?: string;
    prePostHospitalization?: string;
    roomRent?: string;
    dayCareProcedures?: string;
    restoration?: string;
    waitingPeriod?: string;
  };
  riders: string[];
  brochureDetails: {
    overview: string;
    whyChoose: string[];
    eligibilityTable: {
      parameter: string;
      criterion: string;
    }[];
    keyFeatures: PolicyBenefitItem[];
    sampleIllustration: {
      age: number;
      sumAssured: number;
      term: number;
      ppt: number;
      yearlyPremium: number;
      totalPremiumPaid: number;
      expectedMaturityOrCoverage: number;
      annualPayout?: number;
      note: string;
    };
    taxExemptions: string;
    exclusions: string[] | string;
    claimProcess: string[];
  };
  claimSettlementRatio: string;
  popularityScore: number;
  badge?: string;
}

export interface CalculationInput {
  policyId: string;
  age: number;
  gender: 'male' | 'female';
  isSmoker?: boolean;
  sumAssured: number;
  termYears: number;
  pptYears: number;
  frequency: PaymentFrequency;
  // Health insurance specific
  healthPlanType?: 'individual' | 'family_2a' | 'family_2a_1c' | 'family_2a_2c';
  zone?: 'zone1' | 'zone2' | 'zone3';
}

export interface CalculationResult {
  policy: Policy;
  input: CalculationInput;
  baseAnnualPremium: number;
  modalPremium: number;
  gstAmount: number;
  totalAnnualPremiumWithGst: number;
  totalPremiumPaidOverPPT: number;
  estimatedMaturityAmount: number;
  guaranteedSurvivalAnnualPayout?: number;
  totalEstimatedFinancialBenefit: number;
  estimatedProfitOrNetGain: number;
  returnMultiple: number; // e.g. 2.4x
  estimatedTaxSavingsTotal: number;
  taxSectionApplicable: string;
  schedule: {
    year: number;
    age: number;
    premiumPaidThisYear: number;
    cumulativePremium: number;
    guaranteedCashbackOrAnnuity: number;
    estimatedSurrenderOrCoverValue: number;
  }[];
}

export interface CallbackRequest {
  id: string;
  fullName: string;
  phoneNumber: string;
  city?: string;
  age?: number;
  policyInterestedIn: string;
  preferredTime: string;
  notes?: string;
  createdAt: string;
}
