import { Policy, ProviderId } from '../types/insurance';

const COMMON_CLAIM_PROCESS = [
  'Contact advisor A.S.K on 9394849674 for instant claim or maturity file preparation',
  'Submit original policy bond, KYC & NEFT mandate with doorstep pickup support',
  'Direct NEFT settlement to policyholder / nominee bank account within 7 to 14 business days'
];

export const POLICIES: Policy[] = [
  // ===================== 1. ENDOWMENT (10 PLANS) =====================
  {
    id: 'lic-new-endowment-714',
    name: 'New Endowment - 714',
    planNumberOrUin: 'Plan No. 714 (UIN: 512N277V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Evergreen Savings + Protection Endowment Plan (Age 8–50 yrs)',
    description: 'LIC’s classic participating non-linked regular premium endowment plan combining long-term guaranteed wealth creation with sovereign life protection.',
    minAge: 8,
    maxAge: 50,
    minTerm: 12,
    maxTerm: 35,
    pptOptions: [12, 15, 20, 25, 30, 35],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.5,
    keyHighlights: [
      'Entry age 8 to 50 years with policy terms up to 35 years',
      'Simple Reversionary Bonus + Final Additional Bonus (FAB)',
      'Policy loan facility available for liquidity',
      '100% Sovereign Guarantee under Section 37 of LIC Act'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Simple Reversionary Bonuses + Final Additional Bonus.',
      maturityBenefit: 'Basic Sum Assured + Vested Bonuses + Final Additional Bonus in lump sum or installments.',
      taxBenefit: 'Tax deduction under Section 80C & tax-free maturity under Section 10(10D).'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC Accident Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'New Endowment (Plan 714) is LIC’s foundational wealth-plus-protection plan ideal for long-term family goals, retirement corpus, and disciplined annual savings.',
      whyChoose: [
        'Low annual outlay over long tenures up to 35 years',
        'Guaranteed sovereign capital security with annual LIC bonus declarations',
        'Flexible maturity settlement in 5, 10, or 15 year installments'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '8 to 50 years' },
        { parameter: 'Policy Term / PPT', criterion: '12 to 35 years (Regular Pay)' },
        { parameter: 'Max Maturity Age', criterion: '75 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Long-Term Compounding', description: 'Steady annual bonuses compound over 20–35 years for reliable wealth creation.' },
        { title: 'Loan Liquidity', description: 'Access quick policy loan anytime after acquiring surrender value.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 25,
        ppt: 25,
        yearlyPremium: 39800,
        totalPremiumPaid: 995000,
        expectedMaturityOrCoverage: 2450000,
        note: 'Illustration based on Rs. 10 Lakh SA for 25-year term with bonus + FAB.'
      },
      taxExemptions: 'Section 80C deduction and Section 10(10D) tax-free maturity.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52% (IRDAI Annual Report)',
    popularityScore: 95,
    badge: 'Classic Plan'
  },
  {
    id: 'lic-jeevan-anand-715',
    name: 'Jeevan Anand - 715',
    planNumberOrUin: 'Plan No. 715 (UIN: 512N279V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Zindagi Ke Saath Bhi, Zindagi Ke Baad Bhi — Dual Maturity & Lifelong Cover',
    description: 'LIC’s iconic endowment-cum-whole-life plan paying full maturity returns at the end of the term while continuing free Sum Assured life cover till age 100.',
    minAge: 18,
    maxAge: 50,
    minTerm: 15,
    maxTerm: 35,
    pptOptions: [15, 20, 25, 30, 35],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.7,
    keyHighlights: [
      'Receive full Sum Assured + Bonuses + FAB on maturity',
      'FREE lifelong risk cover equal to Basic Sum Assured even after maturity',
      'Dual benefit: wealth creation for you + legacy asset for family',
      'Optional riders for accident disability and critical illness'
    ],
    benefits: {
      deathBenefit: 'During term: 125% of Basic SA + Bonuses + FAB. After maturity: 100% Basic SA paid to nominee upon demise.',
      maturityBenefit: 'Basic Sum Assured + Accrued Bonuses + FAB at end of chosen policy term.',
      taxBenefit: 'Section 80C premium deduction & Section 10(10D) tax-free benefits.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC Accident Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Anand (Plan 715) uniquely blends endowment wealth accumulation with lifelong estate protection—paying once at maturity and again to your nominee.',
      whyChoose: [
        'Get 100% maturity payout for retirement or family milestones',
        'Risk cover continues completely premium-free for life after maturity'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 50 years' },
        { parameter: 'Policy Term', criterion: '15 to 35 years' },
        { parameter: 'Max Maturity Age', criterion: '75 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: '125% Death Cover', description: 'Enhanced 125% of Basic Sum Assured protection throughout the paying tenure.' },
        { title: 'Post-Maturity Cover', description: 'Family receives Sum Assured again after your lifetime with zero further premiums.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 25,
        ppt: 25,
        yearlyPremium: 45200,
        totalPremiumPaid: 1130000,
        expectedMaturityOrCoverage: 2525000,
        note: 'Rs. 25.25L+ maturity at age 55 PLUS free Rs. 10L life cover continuing for life!'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 98,
    badge: 'Iconic Double Cover'
  },
  {
    id: 'lic-single-premium-endowment-717',
    name: 'Single Premium Endowment - 717',
    planNumberOrUin: 'Plan No. 717 (UIN: 512N283V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'One-Time Deposit Endowment Plan with Sovereign Bonuses (Age 0–65 yrs)',
    description: 'A non-linked participating single-pay savings and protection plan where you invest once and enjoy risk cover plus annual reversionary bonuses until maturity.',
    minAge: 0,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 25,
    pptOptions: [1],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.4,
    keyHighlights: [
      'One-time lump sum premium—zero recurring payment tension',
      'Eligible from 30 days old child up to 65 years',
      'Participates in LIC bonuses + Final Additional Bonus (FAB)',
      'Instant loan liquidity available from Year 1 onwards'
    ],
    benefits: {
      deathBenefit: 'Basic Sum Assured + Vested Bonuses + FAB payable to nominee.',
      maturityBenefit: 'Basic Sum Assured + Vested Simple Reversionary Bonuses + FAB.',
      taxBenefit: 'Section 80C tax deduction in investment year.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Single Premium Endowment (Plan 717) is built for NRIs, business owners, and families wishing to park a lump sum safely with LIC.',
      whyChoose: [
        'Single deposit convenience with 10 to 25 year policy term',
        'Immediate loan facility available against policy bond'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '30 days (0) to 65 years' },
        { parameter: 'Policy Term', criterion: '10 to 25 years (Single Pay)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 1,00,000' }
      ],
      keyFeatures: [
        { title: 'One-Time Investment', description: 'Zero risk of policy lapse since entire premium is paid upfront.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 15,
        ppt: 1,
        yearlyPremium: 515000,
        totalPremiumPaid: 515000,
        expectedMaturityOrCoverage: 1645000,
        note: 'One-time deposit of ~Rs. 5.15 Lakh grows to ~Rs. 16.45 Lakh over 15 years.'
      },
      taxExemptions: 'Section 80C deduction in deposit year.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 86
  },
  {
    id: 'lic-jeevan-lakshya-733',
    name: 'Jeevan Lakshya - 733',
    planNumberOrUin: 'Plan No. 733 (UIN: 512N297V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Popular Goal & Kanyadaan Plan with 10% Family Income Security (Age 18–50 yrs)',
    description: 'A participating limited-pay endowment plan famous as Kanyadaan & Child Education protection plan—continuing future goals even if the parent passes away early.',
    minAge: 18,
    maxAge: 50,
    minTerm: 13,
    maxTerm: 25,
    pptOptions: [10, 15, 18, 22],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.9,
    keyHighlights: [
      'PPT is always Policy Term minus 3 years (last 3 years premium-free)',
      'On death: ALL future premiums waived + 10% Sum Assured paid EVERY year till maturity',
      'On maturity after death: 110% of Sum Assured + FULL accrued bonuses paid',
      'Ideal for daughter marriage (Kanyadaan) and higher education'
    ],
    benefits: {
      deathBenefit: '10% Basic SA every year until maturity + all future premiums waived + 110% Basic SA + full bonuses & FAB at maturity.',
      maturityBenefit: 'Basic Sum Assured + Vested Simple Reversionary Bonuses + FAB.',
      taxBenefit: 'Section 80C deduction & 100% Tax-Free payouts under Section 10(10D).'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Lakshya (Plan 733) guarantees your family receives annual income plus full maturity bonus—even in your absence.',
      whyChoose: [
        'Triple family protection: Premium Waiver + 10% Annual Income + 110% Maturity Payout',
        'Premium paying duration is 3 years shorter than policy term'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 50 years' },
        { parameter: 'Policy Term / PPT', criterion: '13 to 25 years / (Term - 3) years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: '10% Annual Income on Demise', description: 'Supports household expenses every year until original maturity date.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 25,
        ppt: 22,
        yearlyPremium: 44800,
        totalPremiumPaid: 985600,
        expectedMaturityOrCoverage: 2650000,
        note: 'Includes high reversionary bonuses (~Rs. 48/thousand) + Final Additional Bonus.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) tax-free maturity.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 97,
    badge: 'Goal & Kanyadaan Plan'
  },
  {
    id: 'lic-jeevan-labh-736',
    name: 'Jeevan Labh - 736',
    planNumberOrUin: 'Plan No. 736 (UIN: 512N304V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Limited Premium, High Bonus Endowment Plan (Age 8–59 yrs)',
    description: 'LIC’s top-selling non-linked, participating, limited premium paying endowment plan offering high bonus returns with shorter premium payment terms.',
    minAge: 8,
    maxAge: 59,
    minTerm: 16,
    maxTerm: 25,
    pptOptions: [10, 15, 16],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.9,
    keyHighlights: [
      'Pay 10 yrs for 16-yr term, 15 yrs for 21-yr term, or 16 yrs for 25-yr term',
      'High Simple Reversionary Bonus + Final Additional Bonus (FAB)',
      'Loan facility available for financial emergencies',
      '100% Sovereign Guarantee under Section 37 of LIC Act'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Bonuses + Final Additional Bonus.',
      maturityBenefit: 'Basic Sum Assured + Vested Bonuses + FAB payable in lump sum or installments.',
      taxBenefit: 'Section 80C tax deduction & Section 10(10D) tax-free maturity.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC Accident Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Labh (Plan 736) lets you pay for just 10, 15, or 16 years while enjoying full cover and bonus growth up to 25 years.',
      whyChoose: [
        'Shorter premium commitment with higher maturity yield',
        'Sovereign guarantee with loan & installment settlement flexibility'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '8 to 59 years' },
        { parameter: 'Term / PPT Combinations', criterion: '16/10, 21/15, 25/16 years' },
        { parameter: 'Max Maturity Age', criterion: '75 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Limited Pay High Returns', description: 'Pay only 16 years on a 25-year policy and receive full 25 years of bonuses.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 25,
        ppt: 16,
        yearlyPremium: 46800,
        totalPremiumPaid: 748800,
        expectedMaturityOrCoverage: 2625000,
        note: 'Pay Rs. 7.48L total over 16 yrs; receive ~Rs. 26.25L tax-free at Year 25.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 99,
    badge: 'Best Seller'
  },
  {
    id: 'lic-bima-platinum-770',
    name: 'Bima Platinum - 770',
    planNumberOrUin: 'Plan No. 770 (Guaranteed Additions Endowment)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Premium Guaranteed Additions Endowment Plan (Age 0–55 yrs)',
    description: 'A modern guaranteed endowment plan from LIC designed to build assured wealth with upfront Guaranteed Additions and enhanced family protection.',
    minAge: 0,
    maxAge: 55,
    minTerm: 15,
    maxTerm: 25,
    pptOptions: [10, 12, 15, 20],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 55,
    estimatedAnnualReturnRate: 7.8,
    keyHighlights: [
      'Guaranteed Additions added to policy every year without market volatility',
      'Open from infant age 0 up to 55 years',
      'Flexible Limited Pay terms (10, 12, 15, 20 yrs)',
      'Loan & installment maturity options available'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Guaranteed Additions paid to nominee.',
      maturityBenefit: 'Basic Sum Assured + Accrued Guaranteed Additions + Loyalty Benefit.',
      taxBenefit: 'Section 80C & Section 10(10D) tax benefits.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Bima Platinum (Plan 770) combines certainty of guaranteed additions with flexible limited premium payment options.',
      whyChoose: [
        '100% predictable guaranteed lump sum payout at maturity',
        'Ideal for long-term family goals from age 0 to 55'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 55 years' },
        { parameter: 'Policy Term / PPT', criterion: '15–25 yrs / 10, 12, 15, 20 yrs' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Assured Returns', description: 'Annual guaranteed additions written upfront at policy inception.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 15,
        yearlyPremium: 64000,
        totalPremiumPaid: 960000,
        expectedMaturityOrCoverage: 2250000,
        note: 'Guaranteed additions plus loyalty benefit at Year 20.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 89,
    badge: 'Guaranteed Endowment'
  },
  {
    id: 'lic-new-bima-jyoti-890',
    name: 'New Bima Jyoti - 890',
    planNumberOrUin: 'Plan No. 890 (UIN: 512N339V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Upfront Guaranteed Additions Rs. 50 per Rs. 1,000 SA (Age 0–60 yrs)',
    description: 'A non-linked, non-participating limited-pay plan guaranteeing Rs. 50 per Rs. 1,000 Sum Assured every single year from Day 1.',
    minAge: 0,
    maxAge: 60,
    minTerm: 15,
    maxTerm: 20,
    pptOptions: [10, 15],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 50,
    estimatedAnnualReturnRate: 7.5,
    keyHighlights: [
      'Fixed Guaranteed Addition of Rs. 50 per Rs. 1,000 Sum Assured every year',
      'Pay premiums for Term minus 5 years (e.g., pay 15 yrs for 20-yr term)',
      'Eligibility from 30 days (0) to 60 years',
      'Zero bonus fluctuation—exact payout known on policy bond'
    ],
    benefits: {
      deathBenefit: '125% of Basic Sum Assured + Accrued Guaranteed Additions.',
      maturityBenefit: '100% Basic Sum Assured + Rs. 50/1000 Guaranteed Additions for each policy year.',
      taxBenefit: 'Section 80C deduction & Section 10(10D) tax-free maturity.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'New Bima Jyoti (Plan 890) replaces market/bonus uncertainty with fixed Rs. 50 per thousand annual additions.',
      whyChoose: [
        '100% guaranteed payout written upfront',
        'Enhanced 125% Basic Sum Assured death cover'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 60 years' },
        { parameter: 'Policy Term / PPT', criterion: '15–20 yrs / (Term - 5) yrs' },
        { parameter: 'Guaranteed Addition', criterion: 'Rs. 50 per Rs. 1,000 SA/year' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Fixed Rs. 50/1000 Addition', description: 'Adds Rs. 50,000 guaranteed every year on a Rs. 10 Lakh policy.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 15,
        yearlyPremium: 78500,
        totalPremiumPaid: 1177500,
        expectedMaturityOrCoverage: 2000000,
        note: 'Guaranteed Rs. 20,00,000 lump sum (Rs. 10L SA + Rs. 10L Guaranteed Additions).'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 91
  },
  {
    id: 'lic-nav-jeevan-shree-912',
    name: 'Nav Jeevan Shree - 912 (Limited)',
    planNumberOrUin: 'Plan No. 912 (Limited Pay Guaranteed Additions)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'New High-Return Guaranteed Additions Plan (Up to ₹85/1000, Age 0–60 yrs)',
    description: 'LIC’s newly introduced limited-pay endowment plan offering superior Guaranteed Additions linked to annualised premium for guaranteed tax-free wealth.',
    minAge: 0,
    maxAge: 60,
    minTerm: 10,
    maxTerm: 20,
    pptOptions: [6, 8, 10, 12],
    minSumAssured: 500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 85,
    estimatedAnnualReturnRate: 8.2,
    keyHighlights: [
      'Ultra-short PPT choices of 6, 8, 10, or 12 years',
      'High Guaranteed Additions accruing throughout the policy term',
      'Minimum entry age 30 days (0) up to 60 years',
      'Guaranteed maturity payout with zero market risk'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Guaranteed Additions.',
      maturityBenefit: 'Basic Sum Assured + Accumulated Guaranteed Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) eligible.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Nav Jeevan Shree (Plan 912 Limited) delivers accelerated guaranteed accumulation with short 6–12 year payment periods.',
      whyChoose: [
        'Short payment duration (6–12 years) for busy professionals',
        'Guaranteed additions written into the contract from Day 1'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 60 years' },
        { parameter: 'Policy Term / PPT', criterion: '10–20 yrs / 6, 8, 10, 12 yrs' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 5,00,000' }
      ],
      keyFeatures: [
        { title: 'Accelerated Additions', description: 'High guaranteed percentage additions boost maturity value every year.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 16,
        ppt: 10,
        yearlyPremium: 98000,
        totalPremiumPaid: 980000,
        expectedMaturityOrCoverage: 2360000,
        note: 'Short 10-year pay plan with guaranteed maturity growth.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 93,
    badge: 'New Plan 912'
  },
  {
    id: 'lic-new-jeevan-sathi-888',
    name: 'New Jeevan Sathi - 888 (Single)',
    planNumberOrUin: 'Plan No. 888 (Single Premium Joint/Endowment)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Single-Pay Joint Life / Endowment Companion Plan (Age 18–60 yrs)',
    description: 'LIC’s single-premium protection and savings endowment plan tailored for couples and adults seeking one-time investment with guaranteed maturity.',
    minAge: 18,
    maxAge: 60,
    minTerm: 10,
    maxTerm: 20,
    pptOptions: [1],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.4,
    keyHighlights: [
      'One-time single premium payment—zero future payment commitment',
      'Dual/companion protection options with guaranteed maturity return',
      'Eligible for ages 18 to 60 years',
      'Loan facility available for urgent cash needs'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Additions on demise during term.',
      maturityBenefit: 'Basic Sum Assured + Accrued Guaranteed / Loyalty Additions.',
      taxBenefit: 'Section 80C deduction in deposit year.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider'
    ],
    brochureDetails: {
      overview: 'New Jeevan Sathi - 888 (Single) gives couples and families hassle-free single-premium coverage and assured maturity.',
      whyChoose: [
        'Single deposit covers entire 10–20 year policy tenure',
        'Instant policy loan availability'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 60 years' },
        { parameter: 'Policy Term', criterion: '10 to 20 years (Single Pay)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Zero Lapse Risk', description: 'Pay once and enjoy uninterrupted protection and growth.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 15,
        ppt: 1,
        yearlyPremium: 530000,
        totalPremiumPaid: 530000,
        expectedMaturityOrCoverage: 1645000,
        note: 'One-time investment illustration for 15-year tenure.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) as applicable.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 84,
    badge: 'New Single Pay'
  },
  {
    id: 'lic-new-jeevan-sathi-889',
    name: 'New Jeevan Sathi - 889 (Limited)',
    planNumberOrUin: 'Plan No. 889 (Limited Pay Joint/Endowment)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Endowment',
    tagline: 'Limited-Pay Companion Endowment Plan (Age 18–50 yrs)',
    description: 'Limited premium version of LIC’s New Jeevan Sathi plan offering affordable yearly/monthly contributions with sovereign maturity security.',
    minAge: 18,
    maxAge: 50,
    minTerm: 12,
    maxTerm: 25,
    pptOptions: [8, 10, 12, 15],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.6,
    keyHighlights: [
      'Short 8 to 15 year payment options with cover up to 25 years',
      'Designed for spouses/families aged 18 to 50 years',
      'Guaranteed maturity proceeds + bonus/loyalty additions',
      'Tax savings under 80C and 10(10D)'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Additions.',
      maturityBenefit: 'Basic Sum Assured + Accrued Bonuses/Additions at maturity.',
      taxBenefit: 'Section 80C deduction & Section 10(10D) tax-free maturity.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'New Jeevan Sathi - 889 (Limited) pairs disciplined 8–15 year payments with full-term family protection.',
      whyChoose: [
        'Affordable staggered payments with limited-pay advantage',
        'Guaranteed sovereign security for household milestones'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 50 years' },
        { parameter: 'Policy Term / PPT', criterion: '12–25 yrs / 8, 10, 12, 15 yrs' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Limited Pay Companion Cover', description: 'Finish paying premiums early while full cover stays active.' }
      ],
      sampleIllustration: {
        age: 32,
        sumAssured: 1000000,
        term: 20,
        ppt: 12,
        yearlyPremium: 68500,
        totalPremiumPaid: 822000,
        expectedMaturityOrCoverage: 1860000,
        note: 'Pay 12 years for 20-year tenure.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 85,
    badge: 'New Limited Pay'
  },

  // ===================== 2. MONEYBACK (4 PLANS) =====================
  {
    id: 'lic-money-back-20-720',
    name: 'Money Back (20 Year) - 720',
    planNumberOrUin: 'Plan No. 720 (UIN: 512N280V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Moneyback',
    tagline: '20% Cashback Every 5 Years + Remaining 40% & Full Bonuses at Year 20 (Age 13–50 yrs)',
    description: 'LIC’s classic 20-year participating Money Back plan paying periodic tax-free survival cash at years 5, 10, and 15 while keeping full 100% Sum Assured life cover active.',
    minAge: 13,
    maxAge: 50,
    minTerm: 20,
    maxTerm: 20,
    pptOptions: [15],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.4,
    keyHighlights: [
      '20% Sum Assured paid at Year 5, 10, and 15 (60% total cashback)',
      'Remaining 40% Sum Assured + FULL accrued bonuses + FAB at Year 20',
      'Pay premiums for only 15 years on a 20-year policy',
      'Death claim pays 100% full cover WITHOUT deducting earlier cashback'
    ],
    benefits: {
      deathBenefit: '125% of Basic Sum Assured + Accrued Bonuses (ignoring prior money back payouts).',
      survivalBenefit: '20% of Basic Sum Assured at end of Years 5, 10, and 15.',
      maturityBenefit: '40% of Basic Sum Assured + Vested Bonuses + FAB at Year 20.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free survival & maturity payouts.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Money Back (20 Year) - 720 delivers regular 5-yearly liquidity alongside complete sovereign insurance.',
      whyChoose: [
        'Regular cash inflows at years 5, 10, and 15 without breaking policy',
        'Short 15-year PPT'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '13 to 50 years' },
        { parameter: 'Policy Term / PPT', criterion: '20 years / 15 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Zero Deduction Death Cover', description: 'Prior survival payouts are never deducted from death claim.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 15,
        yearlyPremium: 72500,
        totalPremiumPaid: 1087500,
        expectedMaturityOrCoverage: 1840000,
        note: 'Rs. 2L each at yrs 5, 10, 15 + Rs. 12.4L+ at yr 20.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 88
  },
  {
    id: 'lic-money-back-25-721',
    name: 'Money Back (25 Year) - 721',
    planNumberOrUin: 'Plan No. 721 (UIN: 512N278V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Moneyback',
    tagline: '15% Cashback at Years 5, 10, 15, 20 + Bonus Maturity at Year 25 (Age 13–45 yrs)',
    description: 'LIC’s 25-year Money Back plan paying 15% Sum Assured four times (total 60%) plus remaining 40% and full 25-year bonuses at maturity.',
    minAge: 13,
    maxAge: 45,
    minTerm: 25,
    maxTerm: 25,
    pptOptions: [20],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.5,
    keyHighlights: [
      '15% of Basic SA paid at Year 5, 10, 15, and 20 (60% total cashback)',
      'Remaining 40% SA + 25 years of Bonuses + FAB at Year 25',
      'Pay premiums for 20 years only',
      'Full 125% SA death benefit throughout the 25 years'
    ],
    benefits: {
      deathBenefit: '125% of Basic Sum Assured + Accrued Bonuses + FAB.',
      survivalBenefit: '15% of Basic Sum Assured at Years 5, 10, 15, and 20.',
      maturityBenefit: '40% of Basic Sum Assured + Vested Bonuses + FAB at Year 25.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free benefits.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Money Back (25 Year) - 721 balances recurring 5-year liquidity with higher long-term bonus accumulation.',
      whyChoose: [
        '4 milestone cash payouts plus substantial Year 25 maturity corpus',
        'Last 5 years completely premium-free'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '13 to 45 years' },
        { parameter: 'Policy Term / PPT', criterion: '25 years / 20 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: '25-Year Liquidity Cycle', description: 'Covers recurring 5-year family milestones seamlessly.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 25,
        ppt: 20,
        yearlyPremium: 56200,
        totalPremiumPaid: 1124000,
        expectedMaturityOrCoverage: 2050000,
        note: 'Rs. 1.5L x 4 payouts + ~Rs. 14.5L maturity.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 87
  },
  {
    id: 'lic-bima-shree-748',
    name: 'Bima Shree - 748',
    planNumberOrUin: 'Plan No. 748 (UIN: 512N316V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Moneyback',
    tagline: 'Exclusive HNI Money Back Plan with Guaranteed Additions + Loyalty (Age 8–55 yrs)',
    description: 'Designed specifically for High Net-Worth Individuals (HNI), Bima Shree pays Guaranteed Additions (Rs. 50–55/1000), periodic survival payouts, and Loyalty Additions.',
    minAge: 8,
    maxAge: 55,
    minTerm: 14,
    maxTerm: 28,
    pptOptions: [10, 12, 16, 20, 24],
    minSumAssured: 1000000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 55,
    estimatedAnnualReturnRate: 7.9,
    keyHighlights: [
      'Guaranteed Additions: Rs. 50/1000 (1st 5 yrs) & Rs. 55/1000 thereafter during PPT',
      'Two large Money Back payouts (30% to 45% SA) before maturity',
      'Deferment option lets survival payouts grow with interest at LIC',
      'Auto Cover period of 2 years even if premiums are missed'
    ],
    benefits: {
      deathBenefit: '125% Basic SA + Accrued Guaranteed Additions + Loyalty Addition.',
      survivalBenefit: '30%–45% Sum Assured paid twice at pre-set milestones.',
      maturityBenefit: 'Remaining Sum Assured (10%–40%) + Guaranteed Additions + Loyalty Addition.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Critical Illness Benefit Rider',
      'LIC Premium Waiver Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Bima Shree (Plan 748) is LIC’s flagship HNI money back plan starting at Rs. 10 Lakh Basic Sum Assured.',
      whyChoose: [
        'High Guaranteed Additions + Loyalty Additions + 2-yr Auto Cover',
        'Defer survival payouts anytime for extra compounded returns'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '8 to 55 years' },
        { parameter: 'Policy Term / PPT', criterion: '14–28 yrs / (Term - 4) yrs' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 10,00,000' }
      ],
      keyFeatures: [
        { title: 'HNI Auto Cover & Deferment', description: 'Built-in 2-year grace cover and interest-bearing survival payout deferment.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 2000000,
        term: 20,
        ppt: 16,
        yearlyPremium: 163000,
        totalPremiumPaid: 2608000,
        expectedMaturityOrCoverage: 4540000,
        note: 'Includes Guaranteed Additions + Loyalty Addition on Rs. 20 Lakh SA.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 89,
    badge: 'HNI Guaranteed + Loyalty'
  },
  {
    id: 'lic-bima-lakshmi-881',
    name: 'Bima Lakshmi - 881',
    planNumberOrUin: 'Plan No. 881 (Moneyback & Savings Plan)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Moneyback',
    tagline: 'New Money Back Savings Plan for Steady Wealth & Milestones (Age 18–50 yrs)',
    description: 'LIC’s modern Moneyback plan offering flexible limited-pay schedules, periodic guaranteed survival payouts, and full Sum Assured protection.',
    minAge: 18,
    maxAge: 50,
    minTerm: 15,
    maxTerm: 25,
    pptOptions: [7, 10, 12, 15],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 48,
    estimatedAnnualReturnRate: 7.8,
    keyHighlights: [
      'Periodic guaranteed survival cashbacks during policy tenure',
      'Flexible short PPT options (7, 10, 12, 15 yrs)',
      'Guaranteed maturity lump sum + accrued additions',
      'Entry age 18 to 50 years with sovereign safety'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Additions without deducting prior survival payouts.',
      survivalBenefit: 'Scheduled guaranteed Money Back survival percentages during term.',
      maturityBenefit: 'Remaining Sum Assured + Accrued Guaranteed Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) eligible.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Bima Lakshmi (Plan 881) empowers individuals and families with periodic guaranteed payouts and end-of-term wealth.',
      whyChoose: [
        'Short 7–15 year paying periods',
        'Guaranteed survival liquidity + sovereign life cover'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 50 years' },
        { parameter: 'Policy Term / PPT', criterion: '15–25 yrs / 7, 10, 12, 15 yrs' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Guaranteed Periodic Cashbacks', description: 'Reliable cash inflows to support education, home, or business milestones.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 12,
        yearlyPremium: 79000,
        totalPremiumPaid: 948000,
        expectedMaturityOrCoverage: 1960000,
        note: 'Guaranteed additions + survival cashbacks over 20-year term.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 90,
    badge: 'New Moneyback 881'
  },

  // ===================== 3. WHOLE LIFE (3 PLANS) =====================
  {
    id: 'lic-jeevan-umang-745',
    name: 'Jeevan Umang - 745',
    planNumberOrUin: 'Plan No. 745 (UIN: 512N312V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Whole Life',
    tagline: 'Guaranteed 8% Tax-Free Lifetime Income + Lump Sum Legacy at Age 100 (Age 0–55 yrs)',
    description: 'LIC’s legendary whole-life participating plan delivering 8% of Basic Sum Assured every year after PPT up to age 100, plus a massive lump-sum maturity/death benefit.',
    minAge: 0,
    maxAge: 55,
    minTerm: 100,
    maxTerm: 100,
    pptOptions: [15, 20, 25, 30],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    isWholeLife: true,
    annualSurvivalBenefitPercent: 8,
    estimatedAnnualReturnRate: 8.2,
    keyHighlights: [
      'Guaranteed 8% of Basic Sum Assured paid annually FOR LIFE after PPT',
      '100% Tax-Free pension income under Section 10(10D)',
      'Policy continues to age 100 paying bonuses + huge lump sum legacy',
      'Open from infant age 0 up to 55 years'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Bonuses + FAB paid to nominee.',
      survivalBenefit: 'Guaranteed 8% of Basic Sum Assured every year after PPT until age 100.',
      maturityBenefit: 'Basic Sum Assured + Vested Bonuses + FAB at age 100.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free 8% annual pension.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC Premium Waiver Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Umang (Plan 745) creates a guaranteed tax-free second salary for life while leaving a multi-crore estate for your family.',
      whyChoose: [
        'Guaranteed 8% p.a. lifelong tax-free payouts',
        'Continuously growing life cover till age 100'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 55 years' },
        { parameter: 'Premium Paying Term (PPT)', criterion: '15, 20, 25, 30 years' },
        { parameter: 'Coverage Duration', criterion: 'Whole Life (Till Age 100)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: '8% Lifelong Tax-Free Pension', description: 'On a Rs. 10L plan, receive Rs. 80,000 every year for life plus bonuses.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 70,
        ppt: 15,
        yearlyPremium: 79500,
        totalPremiumPaid: 1192500,
        expectedMaturityOrCoverage: 8500000,
        annualPayout: 80000,
        note: 'Rs. 80,000/year guaranteed from age 45 to 100 + Rs. 50L+ estate.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 98,
    badge: 'Lifetime Guaranteed 8%'
  },
  {
    id: 'lic-jeevan-utsav-771',
    name: 'Jeevan Utsav - 771',
    planNumberOrUin: 'Plan No. 771 (UIN: 512N363V02)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Whole Life',
    tagline: 'New Flagship: Rs. 40/1000 Guaranteed Additions + 10% Lifetime Annual Income (Age 0–65 yrs)',
    description: 'LIC’s blockbuster non-linked, non-participating whole life plan paying Guaranteed Additions during PPT followed by guaranteed 10% of Basic Sum Assured EVERY YEAR for life.',
    minAge: 0,
    maxAge: 65,
    minTerm: 100,
    maxTerm: 100,
    pptOptions: [5, 8, 10, 12, 15, 16],
    minSumAssured: 500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    isWholeLife: true,
    guaranteedAdditionPerThousand: 40,
    annualSurvivalBenefitPercent: 10,
    estimatedAnnualReturnRate: 8.5,
    keyHighlights: [
      'Guaranteed Additions of Rs. 40 per Rs. 1,000 SA every year during PPT',
      'Guaranteed 10% Basic Sum Assured paid EVERY YEAR for life (or Flexi 5.5% p.a. compounding)',
      'Ultra-short PPT choices from 5 to 16 years',
      'Entry age 0 to 65 years with 100% guaranteed returns'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Guaranteed Additions (Rs. 40/thousand/yr).',
      survivalBenefit: '10% Basic Sum Assured annually for life (Regular Income) OR accumulate at 5.5% p.a. (Flexi Income).',
      maturityBenefit: 'Whole life risk cover till age 100 + Flexi fund withdrawal anytime.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider',
      'LIC New Critical Illness Benefit Rider',
      'LIC Premium Waiver Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Utsav (Plan 771) guarantees 10% lifelong income plus Rs. 40/1000 Guaranteed Additions upfront in your policy bond.',
      whyChoose: [
        'Short 5 to 16 year pay for lifelong 10% annual income',
        'Flexi Income compounds unwithdrawn payouts at 5.5% p.a.'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 65 years' },
        { parameter: 'Premium Paying Term (PPT)', criterion: '5 to 16 years' },
        { parameter: 'Policy Coverage', criterion: 'Whole Life (up to age 100)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 5,00,000' }
      ],
      keyFeatures: [
        { title: '10% Guaranteed Annual Income', description: 'Receive Rs. 1,00,000 every year for life on a Rs. 10 Lakh Sum Assured.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 70,
        ppt: 12,
        yearlyPremium: 96500,
        totalPremiumPaid: 1158000,
        expectedMaturityOrCoverage: 6800000,
        annualPayout: 100000,
        note: 'Rs. 1,00,000/yr guaranteed for life + Rs. 14.8L+ guaranteed nominee cover.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 99,
    badge: 'Flagship 10% Income'
  },
  {
    id: 'lic-jeevan-utsav-883',
    name: 'Jeevan Utsav - 883 (Single)',
    planNumberOrUin: 'Plan No. 883 (Single Premium Whole Life 10% Income)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Whole Life',
    tagline: 'New Single-Pay Jeevan Utsav: Pay Once & Enjoy 10% Lifelong Income (Age 0–65 yrs)',
    description: 'The single-premium edition of LIC’s popular Jeevan Utsav plan—make a single lump sum deposit to unlock Rs. 40/1000 Guaranteed Additions and 10% annual lifetime income.',
    minAge: 0,
    maxAge: 65,
    minTerm: 100,
    maxTerm: 100,
    pptOptions: [1],
    minSumAssured: 500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    isWholeLife: true,
    guaranteedAdditionPerThousand: 40,
    annualSurvivalBenefitPercent: 10,
    estimatedAnnualReturnRate: 8.3,
    keyHighlights: [
      'One-time Single Premium deposit—no annual renewals needed',
      'Guaranteed 10% Basic Sum Assured paid EVERY YEAR for life after deferment',
      'Guaranteed Additions Rs. 40/1000 added during deferment',
      'Flexi Income 5.5% compounding option + loan facility available'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Guaranteed Additions + accumulated Flexi balance.',
      survivalBenefit: 'Guaranteed 10% of Basic Sum Assured every year for life.',
      maturityBenefit: 'Lifelong risk protection till age 100 with Flexi withdrawal access.',
      taxBenefit: 'Section 80C deduction & tax-advantaged lifelong payouts.'
    },
    riders: [
      'LIC Accidental Death & Disability Benefit Rider',
      'LIC New Term Assurance Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Utsav - 883 (Single) turns a one-time investment into a guaranteed 10% lifelong income stream with whole-life protection.',
      whyChoose: [
        'Zero recurring payment obligation—invest once for lifelong 10% income',
        'Ideal for retirement lump sums, NRIs, and business surpluses'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 65 years' },
        { parameter: 'Premium Mode', criterion: 'Single Premium (One-Time Pay)' },
        { parameter: 'Coverage Duration', criterion: 'Whole Life (Till Age 100)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 5,00,000' }
      ],
      keyFeatures: [
        { title: 'Single Deposit, Lifelong 10% Income', description: 'Guaranteed annual payouts start after chosen deferment period.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 65,
        ppt: 1,
        yearlyPremium: 870000,
        totalPremiumPaid: 870000,
        expectedMaturityOrCoverage: 6400000,
        annualPayout: 100000,
        note: 'Pay once (~Rs. 8.7L), enjoy Rs. 1,00,000/yr for life + Rs. 12L+ legacy cover.'
      },
      taxExemptions: 'Section 80C & statutory tax rules apply.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 96,
    badge: 'New Single Pay 10%'
  },

  // ===================== 4. CHILD (3 PLANS) =====================
  {
    id: 'lic-new-childrens-money-back-732',
    name: "New Children's Money Back - 732",
    planNumberOrUin: 'Plan No. 732 (UIN: 512N296V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Child',
    tagline: 'Cash Payouts at Child Ages 18, 20, 22 + Full Bonuses at Age 25 (Age 0–12 yrs)',
    description: 'Specially structured participating child money back plan giving 20% Sum Assured at ages 18, 20, and 22 for college/graduation, plus 40% + full bonuses at age 25.',
    minAge: 0,
    maxAge: 12,
    minTerm: 13,
    maxTerm: 25,
    pptOptions: [13, 15, 18, 20, 25],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.5,
    keyHighlights: [
      '20% Basic SA at ages 18, 20, and 22 (60% total milestone payouts)',
      '40% Basic SA + FULL 25-year Reversionary Bonuses + FAB at age 25',
      'Optional Premium Waiver Benefit (PWB) protects child if parent passes away',
      'Matures automatically at child age 25'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Bonuses + FAB.',
      survivalBenefit: '20% of Basic Sum Assured each at child ages 18, 20, and 22.',
      maturityBenefit: '40% Basic Sum Assured + Accrued Bonuses + FAB at age 25.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free education fund.'
    },
    riders: [
      'LIC Premium Waiver Benefit Rider (Highly Recommended)'
    ],
    brochureDetails: {
      overview: 'New Children’s Money Back (Plan 732) aligns payouts precisely with college admission, degree milestones, and post-graduation/marriage at age 25.',
      whyChoose: [
        'Timed cash payouts at ages 18, 20, 22, and 25',
        'PWB rider guarantees plan continues even if parent isn’t around'
      ],
      eligibilityTable: [
        { parameter: 'Child Entry Age', criterion: '0 to 12 years' },
        { parameter: 'Policy Term', criterion: '(25 - Child Age) years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'College Milestone Payouts', description: 'Automatic 20% payouts at age 18, 20, and 22 cover tuition without loans.' }
      ],
      sampleIllustration: {
        age: 3,
        sumAssured: 1000000,
        term: 22,
        ppt: 22,
        yearlyPremium: 45800,
        totalPremiumPaid: 1007600,
        expectedMaturityOrCoverage: 2080000,
        note: 'Rs. 2L each at ages 18, 20, 22 + Rs. 14.8L+ at age 25.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Risk commences at age 8 or 2 years after policy date (whichever is earlier).'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 92
  },
  {
    id: 'lic-jeevan-tarun-734',
    name: 'Jeevan Tarun - 734',
    planNumberOrUin: 'Plan No. 734 (UIN: 512N299V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Child',
    tagline: 'Flexible Child Education Cashbacks (Age 20–24) + Final Corpus at 25 (Age 0–12 yrs)',
    description: 'LIC’s customizable limited-pay child plan where premiums finish at child age 20 and survival payouts run from age 20 to 25 across 4 payout options.',
    minAge: 0,
    maxAge: 12,
    minTerm: 13,
    maxTerm: 25,
    pptOptions: [8, 10, 12, 14, 16, 18],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.8,
    keyHighlights: [
      'Premiums stop at child age 20; benefits continue to age 25',
      '4 flexible payout structures (5%, 10%, 15% yearly from age 20–24 or 100% at 25)',
      'Optional Premium Waiver Benefit (PWB) on parent’s life',
      'Loan facility available for urgent educational expenses'
    ],
    benefits: {
      deathBenefit: '125% Basic SA + Accrued Bonuses + FAB.',
      survivalBenefit: 'Up to 15% of Basic SA every year from age 20 to 24.',
      maturityBenefit: 'Remaining SA (25%–100%) + Full Bonuses + FAB at age 25.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free maturity.'
    },
    riders: [
      'LIC Premium Waiver Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Tarun (Plan 734) gives parents 4 flexible ways to fund university fees (ages 20–24) and higher education/marriage at 25.',
      whyChoose: [
        '4 customizable payout options tailored to college schedules',
        'Zero premium payable after child turns 20'
      ],
      eligibilityTable: [
        { parameter: 'Child Entry Age', criterion: '0 to 12 years' },
        { parameter: 'Policy Term / PPT', criterion: '(25 - Age) / (20 - Age) years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: '4 Survival Options', description: 'Choose full lump sum at 25 OR 5%/10%/15% annual cashbacks from age 20 to 24.' }
      ],
      sampleIllustration: {
        age: 2,
        sumAssured: 1000000,
        term: 23,
        ppt: 18,
        yearlyPremium: 51200,
        totalPremiumPaid: 921600,
        expectedMaturityOrCoverage: 2150000,
        note: 'Pay 18 yrs until child turns 20; annual payouts 20–24 + corpus at 25.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['Standard minor risk commencement terms apply.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 93
  },
  {
    id: 'lic-amrit-baal-774',
    name: 'Amrit Baal - 774',
    planNumberOrUin: 'Plan No. 774 (UIN: 512N365V02)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Child',
    tagline: 'New Child Plan with Massive Rs. 80/1000 Guaranteed Additions Every Year (Age 0–13 yrs)',
    description: 'LIC’s non-linked guaranteed child wealth plan adding Rs. 80 per Rs. 1,000 Sum Assured EVERY YEAR—ensuring a massive guaranteed tax-free education fund.',
    minAge: 0,
    maxAge: 13,
    minTerm: 10,
    maxTerm: 25,
    pptOptions: [1, 5, 6, 7],
    minSumAssured: 200000,
    maxSumAssured: null,
    isHealthInsurance: false,
    guaranteedAdditionPerThousand: 80,
    estimatedAnnualReturnRate: 8.1,
    keyHighlights: [
      'Massive Guaranteed Addition of Rs. 80 per Rs. 1,000 SA EVERY YEAR',
      'Ultra-short Limited Pay (5, 6, 7 yrs) OR Single Pay option',
      'Maturity age selectable between 18 and 25 years',
      'Settlement option to receive corpus in 5, 10, or 15 year installments'
    ],
    benefits: {
      deathBenefit: 'Sum Assured on Death + Accrued Guaranteed Additions (Rs. 80/1000/yr).',
      maturityBenefit: 'Basic Sum Assured + Total Guaranteed Additions (Rs. 80/1000 x Policy Term).',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free child education corpus.'
    },
    riders: [
      'LIC Premium Waiver Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Amrit Baal (Plan 774) guarantees Rs. 80 per thousand every year—tripling Sum Assured over 25 years with short 5–7 year payments.',
      whyChoose: [
        'Highest fixed Guaranteed Addition (Rs. 80/1000) in any LIC child plan',
        'Finish paying in 5, 6, or 7 years—or pay once!'
      ],
      eligibilityTable: [
        { parameter: 'Child Entry Age', criterion: '0 to 13 years' },
        { parameter: 'PPT Options', criterion: 'Single Pay OR 5, 6, 7 years' },
        { parameter: 'Guaranteed Addition', criterion: 'Rs. 80 per Rs. 1,000 SA/year' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Guaranteed Rs. 80/1000', description: 'A Rs. 10L plan grows by Rs. 80,000 guaranteed every year—reaching Rs. 26L in 20 years.' }
      ],
      sampleIllustration: {
        age: 3,
        sumAssured: 1000000,
        term: 20,
        ppt: 7,
        yearlyPremium: 162000,
        totalPremiumPaid: 1134000,
        expectedMaturityOrCoverage: 2600000,
        note: 'Pay 7 years; receive guaranteed Rs. 26,00,000 at child age 23.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard child risk commencement rules apply.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 96,
    badge: 'Rs. 80/1000 Guaranteed'
  },

  // ===================== 5. TERM (5 PLANS) =====================
  {
    id: 'lic-yuva-term-875',
    name: 'YUVA TERM - 875',
    planNumberOrUin: 'Plan No. 875 (UIN: 512N355V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Term',
    tagline: 'New Youth Term Plan with Lower Rates & Increasing Cover Option (Age 18–45 yrs)',
    description: 'Specially crafted pure protection term plan for young earners aged 18–45 offering high Sum Assured starting at Rs. 50 Lakhs with low non-smoker and female rates.',
    minAge: 18,
    maxAge: 45,
    minTerm: 15,
    maxTerm: 40,
    pptOptions: [1, 10, 15, 20, 25, 30, 35, 40],
    minSumAssured: 5000000,
    maxSumAssured: null,
    isHealthInsurance: false,
    keyHighlights: [
      'High life cover starting Rs. 50 Lakhs to Rs. 5 Crore+ for ages 18–45',
      'Choice of Level Sum Assured or Increasing Sum Assured (doubles up to 2x)',
      'Single, Limited, and Regular premium payment options',
      'Special lower rates for women & non-smokers'
    ],
    benefits: {
      deathBenefit: '100% Sum Assured (or up to 200% under Increasing Cover) paid as lump sum or monthly income.',
      taxBenefit: 'Section 80C deduction & 100% Tax-Free death claim under Section 10(10D).'
    },
    riders: [
      'LIC Accident Benefit Rider'
    ],
    brochureDetails: {
      overview: 'YUVA TERM (Plan 875) delivers sovereign LIC term protection priced competitively for young professionals aged 18–45.',
      whyChoose: [
        'Low youth entry pricing locked in for up to 40 years',
        'Option to automatically double life cover against inflation'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 45 years' },
        { parameter: 'Policy Term', criterion: '15 to 40 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 50,00,000' }
      ],
      keyFeatures: [
        { title: 'Increasing Cover Option', description: 'Cover grows by 10% every year from Year 6 to 15 to reach 200%.' }
      ],
      sampleIllustration: {
        age: 26,
        sumAssured: 10000000,
        term: 35,
        ppt: 35,
        yearlyPremium: 9400,
        totalPremiumPaid: 329000,
        expectedMaturityOrCoverage: 10000000,
        note: 'Rs. 1 Crore protection for ~Rs. 785/month for non-smoker.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 95,
    badge: 'New Youth Term'
  },
  {
    id: 'lic-yuva-credit-life-877',
    name: 'Yuva Credit Life - 877',
    planNumberOrUin: 'Plan No. 877 (UIN: 512N357V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Term',
    tagline: 'Pure Decreasing Term Loan Protection Cover for Home & Business Loans (Age 18–45 yrs)',
    description: 'LIC’s dedicated mortgage and credit protection term plan ensuring your family never inherits home, education, or business loan liabilities.',
    minAge: 18,
    maxAge: 45,
    minTerm: 5,
    maxTerm: 30,
    pptOptions: [1, 5, 10, 15, 20],
    minSumAssured: 5000000,
    maxSumAssured: null,
    isHealthInsurance: false,
    keyHighlights: [
      'Designed specifically to cover Home Loans, Education & Business Loans',
      'Decreasing Sum Assured schedule lowers premium cost substantially',
      'Single Pay or Limited Pay options (5, 10, 15 yrs)',
      'Guaranteed protection even if loan bank changes'
    ],
    benefits: {
      deathBenefit: 'Outstanding scheduled loan cover paid immediately to clear family liabilities.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free claim payout.'
    },
    riders: [
      'Pure decreasing loan protection plan'
    ],
    brochureDetails: {
      overview: 'Yuva Credit Life (Plan 877) provides ultra-affordable decreasing risk cover matched to your reducing loan principal.',
      whyChoose: [
        'Much cheaper than bank-bundled loan insurance policies',
        'Independent policy—stays valid even if you refinance or transfer your loan'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 45 years' },
        { parameter: 'Policy Term', criterion: '5 to 30 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 50,00,000' }
      ],
      keyFeatures: [
        { title: 'Interest-Rate Matched Cover', description: 'Select 6%, 8%, 10%, or 12% loan amortization schedule.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 10000000,
        term: 20,
        ppt: 10,
        yearlyPremium: 11200,
        totalPremiumPaid: 112000,
        expectedMaturityOrCoverage: 10000000,
        note: 'Protects Rs. 1 Crore loan liability with limited 10-year payments.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 87,
    badge: 'Loan Shield 877'
  },
  {
    id: 'lic-bima-kavach-887',
    name: 'Bima Kavach - 887',
    planNumberOrUin: 'Plan No. 887 (Comprehensive Pure Term Shield)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Term',
    tagline: 'Comprehensive Pure Term Life Shield Up to Age 65 (Age 18–65 yrs)',
    description: 'LIC’s pure risk protection term plan covering ages 18 to 65 with flexible Level/Increasing cover and Single, Limited, or Regular premium options.',
    minAge: 18,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 40,
    pptOptions: [1, 10, 15, 20, 25, 30, 35, 40],
    minSumAssured: 2500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    keyHighlights: [
      'Wide entry age window from 18 to 65 years',
      'Minimum cover from Rs. 25 Lakhs with unlimited upper limit',
      'Flexible Lump Sum or Monthly Installment payout to nominee',
      '100% sovereign backing with 98.52% CSR'
    ],
    benefits: {
      deathBenefit: '100% Sum Assured paid to nominee as lump sum or 5/10/15-year monthly income.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free death benefit.'
    },
    riders: [
      'LIC Accident Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Bima Kavach (Plan 887) secures family income and long-term obligations up to age 65 entry.',
      whyChoose: [
        'Covers senior earners up to 65 years entry age',
        'Affordable pure protection with flexible PPT choices'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 65 years' },
        { parameter: 'Policy Term', criterion: '10 to 40 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 25,00,000' }
      ],
      keyFeatures: [
        { title: 'Flexible Nominee Payout', description: 'Choose full lump sum or regular monthly salary for family.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 10000000,
        term: 30,
        ppt: 30,
        yearlyPremium: 14200,
        totalPremiumPaid: 426000,
        expectedMaturityOrCoverage: 10000000,
        note: 'Rs. 1 Crore pure term protection for 30 years.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 91,
    badge: 'High Entry Age Term'
  },
  {
    id: 'lic-saral-jeevan-bima-859',
    name: 'Saral Jeevan Bima - 859',
    planNumberOrUin: 'Plan No. 859 (UIN: 512N341V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Term',
    tagline: 'IRDAI Standard Pure Term Plan (₹5 Lakh – ₹25 Lakh, Age 18–65 yrs)',
    description: 'LIC’s simplified, standard term life plan with easy eligibility for all income profiles from Rs. 5 Lakhs to Rs. 25 Lakhs Sum Assured.',
    minAge: 18,
    maxAge: 65,
    minTerm: 5,
    maxTerm: 40,
    pptOptions: [1, 5, 10, 15, 20, 25, 30, 40],
    minSumAssured: 500000,
    maxSumAssured: 2500000,
    isHealthInsurance: false,
    keyHighlights: [
      'Standardized terms—no hidden clauses or income discrimination',
      'Affordable cover from Rs. 5 Lakhs to Rs. 25 Lakhs',
      'Single, Limited (5/10 yrs), or Regular Pay options',
      'Minimal waiting period (45 days accidental cover from Day 1)'
    ],
    benefits: {
      deathBenefit: '100% of Sum Assured paid immediately to nominee.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free claim.'
    },
    riders: [
      'Standard Term Insurance (Zero Riders)'
    ],
    brochureDetails: {
      overview: 'Saral Jeevan Bima (Plan 859) makes trustworthy LIC term insurance accessible for every Indian household.',
      whyChoose: [
        'Simple underwriting for self-employed and salaried individuals',
        'Short 5 to 40 year terms up to age 65 entry'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 65 years' },
        { parameter: 'Policy Term', criterion: '5 to 40 years' },
        { parameter: 'Sum Assured Range', criterion: 'Rs. 5,00,000 to Rs. 25,00,000' }
      ],
      keyFeatures: [
        { title: 'Easy Approval', description: 'Minimal documentation for Rs. 5L–25L protection.' }
      ],
      sampleIllustration: {
        age: 32,
        sumAssured: 2500000,
        term: 25,
        ppt: 25,
        yearlyPremium: 6200,
        totalPremiumPaid: 155000,
        expectedMaturityOrCoverage: 2500000,
        note: 'Rs. 25 Lakh cover at ~Rs. 520/month.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['45-day waiting period (accidental death covered from Day 1).'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 86
  },
  {
    id: 'lic-jeevan-raksha-894',
    name: 'Jeevan Raksha - 894',
    planNumberOrUin: 'Plan No. 894 (Pure Protection Term)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Term',
    tagline: 'New Pure Life Protection Term Plan for Young Families (Age 18–45 yrs)',
    description: 'A modern non-linked pure term plan designed to provide substantial family income replacement at economical premiums for adults aged 18–45.',
    minAge: 18,
    maxAge: 45,
    minTerm: 10,
    maxTerm: 40,
    pptOptions: [1, 10, 15, 20, 25, 30, 40],
    minSumAssured: 2500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    keyHighlights: [
      'Economical protection starting Rs. 25 Lakhs with unlimited upper cap',
      'Choice of Single, Limited, and Regular Pay modes',
      'Flexible death benefit payout in lump sum or installments',
      'Lower premium tiers for non-smokers and women'
    ],
    benefits: {
      deathBenefit: '100% Sum Assured on Death paid to nominee immediately.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits.'
    },
    riders: [
      'LIC Accident Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jeevan Raksha (Plan 894) protects your family’s lifestyle and future milestones with high sovereign cover.',
      whyChoose: [
        'Strong financial shield for earning members aged 18–45',
        'Guaranteed sovereign claim reliability'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 45 years' },
        { parameter: 'Policy Term', criterion: '10 to 40 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 25,00,000' }
      ],
      keyFeatures: [
        { title: 'Family Income Shield', description: 'Convert lump sum claim into assured monthly income for spouse.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 10000000,
        term: 30,
        ppt: 30,
        yearlyPremium: 10400,
        totalPremiumPaid: 312000,
        expectedMaturityOrCoverage: 10000000,
        note: 'Rs. 1 Crore protection for 30 years.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 88,
    badge: 'New Term 894'
  },

  // ===================== 6. ANNUITY (5 PLANS) =====================
  {
    id: 'lic-jeevan-akshay-vii-857',
    name: 'Jeevan Akshay-VII - 857',
    planNumberOrUin: 'Plan No. 857 (UIN: 512N337V06)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Annuity',
    tagline: 'Immediate Pension Plan with 10 Guaranteed Annuity Options (Age 25–100 yrs)',
    description: 'LIC’s flagship immediate annuity plan—invest a lump sum once and start receiving guaranteed lifelong pension immediately with 10 flexible options.',
    minAge: 25,
    maxAge: 100,
    minTerm: 1,
    maxTerm: 50,
    pptOptions: [1],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.6,
    keyHighlights: [
      '10 Immediate Annuity options (Single Life, Joint Life, 100% Return of Purchase Price)',
      'Open from age 25 up to 100 years—perfect for retirees and seniors',
      'Interest rate guaranteed FOR LIFE—unaffected by future FD rate cuts',
      'NPS subscribers & high purchase price receive enhanced pension rates'
    ],
    benefits: {
      deathBenefit: 'Option F / J returns 100% Purchase Price to nominee upon death.',
      survivalBenefit: 'Guaranteed monthly, quarterly, half-yearly, or yearly pension for life starting immediately.',
      taxBenefit: 'Section 80CCC benefits on eligible pension investment.'
    },
    riders: [
      'Immediate Lifetime Annuity (No Riders Required)'
    ],
    brochureDetails: {
      overview: 'Jeevan Akshay-VII (Plan 857) locks in lifelong pension income the very next month after single-sum investment.',
      whyChoose: [
        '10 customizable pension options including Joint Life + Purchase Price Return',
        'Available right up to age 100'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '25 to 100 years' },
        { parameter: 'Min Purchase Price', criterion: 'Rs. 1,00,000' },
        { parameter: 'Annuity Options', criterion: '10 Immediate Options' }
      ],
      keyFeatures: [
        { title: 'Zero Reinvestment Risk', description: 'Lock in sovereign pension rate permanently against falling bank FD rates.' }
      ],
      sampleIllustration: {
        age: 60,
        sumAssured: 2000000,
        term: 25,
        ppt: 1,
        yearlyPremium: 2000000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 2000000,
        annualPayout: 152000,
        note: 'Rs. 20L yields ~Rs. 1.52L/year for life + 100% Purchase Price returned to nominee.'
      },
      taxExemptions: 'Section 80CCC benefits apply.',
      exclusions: ['Option selected at inception cannot be altered later.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 95,
    badge: '10 Annuity Options'
  },
  {
    id: 'lic-new-jeevan-shanti-758',
    name: 'New Jeevan Shanti - 758',
    planNumberOrUin: 'Plan No. 758 (UIN: 512N338V05)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Annuity',
    tagline: 'Deferred Annuity Plan Locking Higher Future Pension (Age 30–79 yrs)',
    description: 'A single-premium deferred pension plan that adds guaranteed interest during a 1–12 year deferment period before starting higher lifelong pension.',
    minAge: 30,
    maxAge: 79,
    minTerm: 1,
    maxTerm: 12,
    pptOptions: [1],
    minSumAssured: 150000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 8.4,
    keyHighlights: [
      'Choose deferment period from 1 to 12 years to lock ultra-high pension rates',
      'Guaranteed Additions accrue every month during deferment',
      'Single Life and Joint Life options with 100% Return of Purchase Price',
      'Ideal for professionals aged 45–60 planning retirement income'
    ],
    benefits: {
      deathBenefit: 'Higher of 105% Purchase Price or Purchase Price + Accrued Additions.',
      survivalBenefit: 'Higher guaranteed lifelong pension starting after deferment period.',
      taxBenefit: 'Tax-deferred wealth compounding during deferment.'
    },
    riders: [
      'Deferred Annuity Contract'
    ],
    brochureDetails: {
      overview: 'New Jeevan Shanti (Plan 758) guarantees your exact post-retirement pension rate years in advance.',
      whyChoose: [
        'Substantially higher pension yield than immediate annuities',
        'Joint Life spouse continuity + 100% Purchase Price return'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '30 to 79 years' },
        { parameter: 'Deferment Period', criterion: '1 to 12 years' },
        { parameter: 'Min Purchase Price', criterion: 'Rs. 1,50,000' }
      ],
      keyFeatures: [
        { title: 'Locked Future Pension', description: 'Defer 10–12 years for 10%+ effective yield on purchase price.' }
      ],
      sampleIllustration: {
        age: 50,
        sumAssured: 2000000,
        term: 10,
        ppt: 1,
        yearlyPremium: 2000000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 2000000,
        annualPayout: 218000,
        note: 'Rs. 20L deferred 10 yrs yields ~Rs. 2,18,000/yr from age 60 + Rs. 20L returned.'
      },
      taxExemptions: 'Taxed only when pension starts.',
      exclusions: ['Option fixed at inception.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 94,
    badge: 'High Future Pension'
  },
  {
    id: 'lic-smart-pension-879',
    name: 'Smart Pension - 879',
    planNumberOrUin: 'Plan No. 879 (UIN: 512N367V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Annuity',
    tagline: 'New Flexible Immediate Annuity + Partial Liquidity Options (Age 18–100 yrs)',
    description: 'LIC’s versatile new annuity plan available from age 18 to 100 with Single/Joint Life options, NPS accumulation support, and liquidity choices.',
    minAge: 18,
    maxAge: 100,
    minTerm: 1,
    maxTerm: 50,
    pptOptions: [1],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.6,
    keyHighlights: [
      'Entry age 18 to 100 years—broadest pension eligibility in LIC',
      'Single Life & Joint Life annuity choices with Return of Purchase Price',
      'Liquidity options for partial/full withdrawal under specified conditions',
      'Enhanced rates for existing LIC policyholders and NPS retirees'
    ],
    benefits: {
      deathBenefit: '50% or 100% Purchase Price returned or Balance Annuity paid to nominee.',
      survivalBenefit: 'Guaranteed lifelong pension paid monthly, quarterly, half-yearly, or yearly.',
      taxBenefit: 'Section 80CCC benefits for eligible subscribers.'
    },
    riders: [
      'Built-in Liquidity & Annuity Accumulator Options'
    ],
    brochureDetails: {
      overview: 'Smart Pension (Plan 879) delivers modern annuity flexibility—guaranteed lifelong income plus liquidity options.',
      whyChoose: [
        'Broadest entry window (18–100 yrs)',
        'Additional incentive rates for existing LIC & NPS customers'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 100 years' },
        { parameter: 'Min Purchase Price', criterion: 'Rs. 1,00,000' },
        { parameter: 'Annuity Modes', criterion: 'Monthly / Quarterly / Half-Yearly / Yearly' }
      ],
      keyFeatures: [
        { title: 'Liquidity Option', description: 'Modern annuity design allowing partial/full surrender under select options.' }
      ],
      sampleIllustration: {
        age: 58,
        sumAssured: 2000000,
        term: 25,
        ppt: 1,
        yearlyPremium: 2000000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 2000000,
        annualPayout: 148000,
        note: 'Rs. 20L guarantees ~Rs. 1,48,000/yr lifelong pension + Purchase Price return.'
      },
      taxExemptions: 'Section 80CCC deductions apply.',
      exclusions: ['Annuity option locked upon issuance.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 95,
    badge: 'New Flexible Pension'
  },
  {
    id: 'lic-saral-pension-862',
    name: 'Saral Pension - 862',
    planNumberOrUin: 'Plan No. 862 (UIN: 512N342V04)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Annuity',
    tagline: 'Standard Immediate Pension with 100% Capital Return & Critical Illness Surrender (Age 40–80 yrs)',
    description: 'LIC’s IRDAI-standardized single-premium immediate pension plan offering lifelong pension with 100% Return of Purchase Price and emergency critical illness surrender.',
    minAge: 40,
    maxAge: 80,
    minTerm: 1,
    maxTerm: 50,
    pptOptions: [1],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.2,
    keyHighlights: [
      '100% Purchase Price returned to nominee after policyholder(s)',
      'Option 1: Single Life | Option 2: Joint Life (Spouse gets 100% pension)',
      'Surrender allowed after 6 months if diagnosed with listed critical illnesses',
      'Loan available after 6 months from commencement'
    ],
    benefits: {
      deathBenefit: '100% of Purchase Price refunded to nominee.',
      survivalBenefit: 'Guaranteed fixed pension every month/quarter/year for life.',
      taxBenefit: 'Section 80CCC deduction.'
    },
    riders: [
      'Standard Immediate Annuity'
    ],
    brochureDetails: {
      overview: 'Saral Pension (Plan 862) is simple, transparent, and offers lifelong pension with 100% return of principal.',
      whyChoose: [
        '100% principal protection for nominees',
        'Surrender liquidity for medical emergencies'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '40 to 80 years' },
        { parameter: 'Min Purchase Price', criterion: 'Rs. 1,00,000' },
        { parameter: 'Pension Options', criterion: 'Single Life / Joint Life with 100% Return' }
      ],
      keyFeatures: [
        { title: '100% Spouse Pension', description: 'Joint Life option seamlessly pays full pension to spouse for life.' }
      ],
      sampleIllustration: {
        age: 60,
        sumAssured: 2000000,
        term: 25,
        ppt: 1,
        yearlyPremium: 2000000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 2000000,
        annualPayout: 142000,
        note: 'Rs. 20L guarantees ~Rs. 1.42L/yr for life + Rs. 20L returned to family.'
      },
      taxExemptions: 'Section 80CCC eligible.',
      exclusions: ['Critical illness surrender covers listed conditions only.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 90
  },
  {
    id: 'lic-new-jeevan-dhara-ii-892',
    name: 'New Jeevan Dhara-II - 892',
    planNumberOrUin: 'Plan No. 892 (Regular & Single Pay Deferred Annuity)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Annuity',
    tagline: 'Regular-Pay / Single-Pay Deferred Annuity with Life Cover During Deferment (Age 18–69 yrs)',
    description: 'Build your retirement pension corpus in affordable regular installments or a lump sum and convert it into guaranteed lifelong income starting from age 18–69.',
    minAge: 18,
    maxAge: 69,
    minTerm: 5,
    maxTerm: 15,
    pptOptions: [1, 5, 10, 15],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.9,
    keyHighlights: [
      'Allows BOTH Regular Premium (5–15 yrs) and Single Premium retirement saving',
      'Guaranteed annuity rates locked right at policy purchase',
      '11 annuity options including Return of Purchase Price & Top-up facility',
      'Available from age 18 up to 69 years'
    ],
    benefits: {
      deathBenefit: '105% of total premiums paid + guaranteed additions during deferment.',
      survivalBenefit: 'Guaranteed lifelong pension starting after chosen deferment tenure.',
      taxBenefit: 'Section 80CCC pension investment deduction.'
    },
    riders: [
      'Deferred Annuity Top-up & Liquidity Options'
    ],
    brochureDetails: {
      overview: 'New Jeevan Dhara-II (Plan 892) helps salaried and self-employed individuals accumulate a retirement corpus systematically and lock in lifelong annuity rates.',
      whyChoose: [
        'Regular pay pension builder—no huge lump sum needed upfront',
        'Guaranteed pension rates locked today against future interest drops'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 69 years' },
        { parameter: 'Deferment / PPT', criterion: '5 to 15 years (or Single Pay)' },
        { parameter: 'Min Annuity Corpus', criterion: 'Rs. 1,00,000' }
      ],
      keyFeatures: [
        { title: 'Systematic Pension Accumulation', description: 'Save monthly or yearly for 5–15 years and enjoy guaranteed pension for life.' }
      ],
      sampleIllustration: {
        age: 45,
        sumAssured: 1500000,
        term: 15,
        ppt: 15,
        yearlyPremium: 100000,
        totalPremiumPaid: 1500000,
        expectedMaturityOrCoverage: 1500000,
        annualPayout: 145000,
        note: 'Save Rs. 1L/yr for 15 years to receive ~Rs. 1.45L/yr pension from age 60.'
      },
      taxExemptions: 'Section 80CCC benefits apply.',
      exclusions: ['Annuity option finalized before vesting.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 89,
    badge: 'Regular Pay Pension'
  },

  // ===================== 7. ULIP (5 PLANS) =====================
  {
    id: 'lic-nivesh-plus-749',
    name: 'Nivesh Plus - 749',
    planNumberOrUin: 'Plan No. 749 (UIN: 512L317V02)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Ulip',
    tagline: 'Single-Pay ULIP Wealth Plan with Zero Allocation Fee & Guaranteed Additions (Age 0–70 yrs)',
    description: 'LIC’s Single Premium ULIP allowing a one-time investment across Bond, Secured, Balanced, and Growth funds with Guaranteed Loyalty Additions.',
    minAge: 0,
    maxAge: 70,
    minTerm: 10,
    maxTerm: 35,
    pptOptions: [1],
    minSumAssured: 125000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 11.0,
    keyHighlights: [
      'One-time investment from Rs. 1,00,000+ with 1.25x or 10x life cover choice',
      'Guaranteed Additions added at years 6, 10, 15, 20, 25, 30, and 35',
      '4 free fund switches every policy year across 4 LIC ULIP funds',
      'Entry age 0 to 70 years'
    ],
    benefits: {
      deathBenefit: 'Higher of Basic Sum Assured or Policy Fund Value.',
      maturityBenefit: 'Full Market Fund Value + Accumulated Guaranteed Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits (for 10x cover option up to statutory limits).'
    },
    riders: [
      'LIC Linked Accidental Death Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Nivesh Plus (Plan 749) converts lump sum capital into long-term equity/debt market growth backed by LIC fund managers.',
      whyChoose: [
        'Single deposit grows with equity compounding + loyalty units',
        'Available from 90 days up to age 70'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 70 years' },
        { parameter: 'Policy Term', criterion: '10 to 35 years (Single Pay)' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 1,25,000' }
      ],
      keyFeatures: [
        { title: 'Guaranteed Loyalty Units', description: 'Up to 7% extra units added at milestone years.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1250000,
        term: 15,
        ppt: 1,
        yearlyPremium: 1000000,
        totalPremiumPaid: 1000000,
        expectedMaturityOrCoverage: 4780000,
        note: 'Assumed ~11% CAGR illustrative market projection on Rs. 10L deposit.'
      },
      taxExemptions: 'Section 80C & statutory ULIP rules.',
      exclusions: ['5-year ULIP lock-in period applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 89
  },
  {
    id: 'lic-index-plus-873',
    name: 'Index Plus - 873',
    planNumberOrUin: 'Plan No. 873 (UIN: 512L354V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Ulip',
    tagline: 'New Nifty 50 / Nifty 100 Index ULIP + Mortality Charge Refund + Guaranteed Units (Age 0–60 yrs)',
    description: 'LIC’s regular-pay index ULIP investing directly into Nifty 50 & Nifty 100 blue-chip funds while adding up to 30% Guaranteed Additions and refunding mortality charges at maturity.',
    minAge: 0,
    maxAge: 60,
    minTerm: 10,
    maxTerm: 25,
    pptOptions: [10, 15, 20, 25],
    minSumAssured: 300000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 12.0,
    keyHighlights: [
      'Direct passive exposure to Flexi Growth (Nifty 100) & Flexi Smart Growth (Nifty 50)',
      'Up to 30% of Annualized Premium added as Guaranteed Additions',
      '100% Refund of Mortality Charges at maturity',
      'Starts at just Rs. 2,500/month (Rs. 30,000/yr)'
    ],
    benefits: {
      deathBenefit: 'Higher of Basic Sum Assured (7x–10x premium), Fund Value, or 105% premiums.',
      maturityBenefit: 'Unit Fund Value + Accrued Guaranteed Additions + Mortality Charge Refund.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free ULIP returns (up to Rs. 2.5L annual premium).'
    },
    riders: [
      'LIC Linked Accidental Death Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Index Plus (Plan 873) combines Nifty index returns with guaranteed loyalty additions and mortality charge refund.',
      whyChoose: [
        'Lowest-cost index tracking inside an LIC tax-free ULIP',
        'Mortality fee refunded back into your maturity fund'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 60 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 25 years' },
        { parameter: 'Min Sum Assured', criterion: 'Rs. 3,00,000 (7x–10x AP)' }
      ],
      keyFeatures: [
        { title: 'Nifty 50 / 100 Funds', description: 'Track India’s top 50/100 companies with zero fund manager bias.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 20,
        yearlyPremium: 100000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 8069000,
        note: 'Projected ~12% Nifty CAGR over 20 yrs with guaranteed additions.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) tax-free up to Rs. 2.5L/yr premium.',
      exclusions: ['5-year ULIP lock-in applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 95,
    badge: 'New Nifty ULIP'
  },
  {
    id: 'lic-siip-752',
    name: 'SIIP - 752',
    planNumberOrUin: 'Plan No. 752 (UIN: 512L334V02)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Ulip',
    tagline: 'Systematic Investment Insurance Plan with Up to 25% Guaranteed Additions (Age 0–65 yrs)',
    description: 'LIC’s flagship regular-pay SIP-style ULIP investing across 4 funds while guaranteeing milestone unit additions (5% to 25%) and full mortality charge refund.',
    minAge: 0,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 25,
    pptOptions: [10, 15, 20, 25],
    minSumAssured: 400000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 11.5,
    keyHighlights: [
      'Guaranteed Additions: 5%, 10%, 15%, 20%, 25% of annual premium at years 6, 10, 15, 20, 25',
      '100% Refund of Mortality Charges at maturity',
      '4 free fund switches per year between Growth, Balanced, Secured & Bond funds',
      'Minimum Rs. 4,000/month systematic investment'
    ],
    benefits: {
      deathBenefit: 'Higher of 10x Annualized Premium, Fund Value, or 105% premiums paid.',
      maturityBenefit: 'Full Unit Fund Value + Guaranteed Additions + Mortality Charge Refund.',
      taxBenefit: 'Section 80C & Section 10(10D) tax-free returns (up to Rs. 2.5L/yr).'
    },
    riders: [
      'LIC Linked Accidental Death Benefit Rider'
    ],
    brochureDetails: {
      overview: 'SIIP (Plan 752) pairs disciplined SIP-like investing with life cover and guaranteed loyalty units.',
      whyChoose: [
        'Mortality charges returned in full at maturity',
        'Guaranteed milestone bonus units at yrs 6, 10, 15, 20, 25'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '0 to 65 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 25 years' },
        { parameter: 'Min Basic Sum Assured', criterion: 'Rs. 4,00,000 (10x AP)' }
      ],
      keyFeatures: [
        { title: 'SIP + Life Cover', description: 'Zero tension automated equity/debt investing.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 1000000,
        term: 20,
        ppt: 20,
        yearlyPremium: 100000,
        totalPremiumPaid: 2000000,
        expectedMaturityOrCoverage: 7620000,
        note: 'Projected ~11.5% CAGR + guaranteed milestone unit additions.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['5-year ULIP lock-in applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 93,
    badge: 'Popular ULIP'
  },
  {
    id: 'lic-new-pension-plus-867',
    name: 'New Pension Plus - 867',
    planNumberOrUin: 'Plan No. 867 (UIN: 512L347V01)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Ulip',
    tagline: 'Market-Linked Unit Pension Plan with Up to 15.5% Guaranteed Additions (Age 25–75 yrs)',
    description: 'LIC’s Unit Linked Pension Plan allowing individuals aged 25–75 to build a large market-compounded retirement fund with Guaranteed Additions.',
    minAge: 25,
    maxAge: 75,
    minTerm: 10,
    maxTerm: 42,
    pptOptions: [1, 10, 15, 20, 25, 30],
    minSumAssured: 100000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 10.8,
    keyHighlights: [
      '4 Pension Funds (Bond, Secured, Balanced, Growth) with 4 free switches/year',
      'Guaranteed Additions up to 15.5% (regular pay) at milestone years',
      'Both Regular Pay & Single Pay retirement accumulation options',
      'Commute up to 60% tax-free at vesting; convert balance to LIC annuity'
    ],
    benefits: {
      deathBenefit: 'Higher of Policy Fund Value or 105% of total premiums paid.',
      maturityBenefit: 'Total Pension Fund Value + Guaranteed Additions utilized for commutation (60% tax-free) & lifelong pension.',
      taxBenefit: 'Section 80CCC benefits & 60% tax-free retirement withdrawal.'
    },
    riders: [
      'Unit Linked Pension Contract'
    ],
    brochureDetails: {
      overview: 'New Pension Plus (Plan 867) beats inflation over 15–35 years so you retire with a massive equity-assisted pension corpus.',
      whyChoose: [
        'Ideal alternative/complement to NPS with guaranteed LIC unit additions',
        'Extend accumulation period anytime up to age 85'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '25 to 75 years' },
        { parameter: 'Accumulation Term', criterion: '10 to 42 years' },
        { parameter: 'Min Annual Contribution', criterion: 'Rs. 30,000 (Single: Rs. 1,00,000)' }
      ],
      keyFeatures: [
        { title: 'Flexible Vesting', description: 'Withdraw 60% lump sum tax-free and lock remaining 40%+ into LIC lifelong annuity.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 25,
        ppt: 25,
        yearlyPremium: 100000,
        totalPremiumPaid: 2500000,
        expectedMaturityOrCoverage: 11850000,
        note: 'Projected retirement corpus at age 60 (~11% CAGR).'
      },
      taxExemptions: 'Section 80CCC & statutory pension exemptions.',
      exclusions: ['5-year lock-in period applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 88,
    badge: 'Market Pension ULIP'
  },
  {
    id: 'lic-protection-plus-886',
    name: 'Protection Plus - 886',
    planNumberOrUin: 'Plan No. 886 (High-Cover Savings ULIP)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Ulip',
    tagline: 'New High-Protection ULIP Combining Market Wealth & Strong Life Shield (Age 18–65 yrs)',
    description: 'LIC’s latest ULIP engineered for adults aged 18–65 seeking higher life cover multiples alongside dynamic equity and bond fund compounding.',
    minAge: 18,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 25,
    pptOptions: [5, 10, 15, 20, 25],
    minSumAssured: 500000,
    maxSumAssured: null,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 11.2,
    keyHighlights: [
      'Flexible Sum Assured multiples (higher life shield + market growth)',
      'Short 5-year to full 25-year PPT choices',
      'Free fund switches across equity & debt funds',
      'Partial withdrawals allowed after 5-year lock-in'
    ],
    benefits: {
      deathBenefit: 'Higher of Sum Assured on Death, Fund Value, or 105% total premiums.',
      maturityBenefit: 'Total Unit Fund Value + Loyalty/Maturity Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits (for 10x cover policies).'
    },
    riders: [
      'LIC Linked Accidental Death Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Protection Plus (Plan 886) empowers working professionals with robust protection and long-term capital growth.',
      whyChoose: [
        'Choose 5-year limited pay or full-term ULIP investing',
        'Emergency liquidity after 5 years via free partial withdrawals'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 65 years' },
        { parameter: 'Policy Term / PPT', criterion: '10–25 yrs / 5, 10, 15, 20, 25 yrs' },
        { parameter: 'Min Sum Assured', criterion: 'Rs. 5,00,000' }
      ],
      keyFeatures: [
        { title: 'Dual Wealth + Cover', description: 'Tailor risk cover multiple while compounding wealth.' }
      ],
      sampleIllustration: {
        age: 32,
        sumAssured: 1000000,
        term: 20,
        ppt: 15,
        yearlyPremium: 100000,
        totalPremiumPaid: 1500000,
        expectedMaturityOrCoverage: 6450000,
        note: 'Projected ~11.2% CAGR growth with 15-year PPT.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) eligible.',
      exclusions: ['5-year ULIP lock-in applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 90,
    badge: 'New ULIP 886'
  },

  // ===================== 8. MICRO (2 PLANS) =====================
  {
    id: 'lic-micro-bachat-751',
    name: 'Micro Bachat - 751',
    planNumberOrUin: 'Plan No. 751 (UIN: 512N329V02)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Micro',
    tagline: 'Affordable Micro-Savings + Loyalty Additions Plan (₹1L – ₹2L, Age 18–55 yrs)',
    description: 'LIC’s regular-premium participating micro-insurance plan designed for small savers and families—providing life cover plus Loyalty Additions with Rs. 1–2 Lakh Sum Assured.',
    minAge: 18,
    maxAge: 55,
    minTerm: 10,
    maxTerm: 15,
    pptOptions: [10, 15],
    minSumAssured: 100000,
    maxSumAssured: 200000,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.1,
    keyHighlights: [
      'Pocket-friendly savings from Rs. 1,00,000 to Rs. 2,00,000 Sum Assured',
      'No medical test required up to eligible limits',
      'Auto Cover period up to 2 years after 3 full years of premium payment',
      'Loyalty Additions paid at maturity + easy loan facility'
    ],
    benefits: {
      deathBenefit: 'Basic Sum Assured + Loyalty Additions (if after 5 years).',
      maturityBenefit: 'Basic Sum Assured + Loyalty Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) benefits.'
    },
    riders: [
      'LIC Accidental Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Micro Bachat (Plan 751) delivers full LIC trust, auto cover safety, and guaranteed savings to modest-income households.',
      whyChoose: [
        'Low monthly/quarterly premium with non-medical underwriting',
        '2-year Auto Cover protection if temporary cash crunch occurs'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 55 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 15 years' },
        { parameter: 'Sum Assured Range', criterion: 'Rs. 1,00,000 to Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Auto Cover & Easy Loan', description: 'Policy stays active for up to 2 years even if premiums are paused after 3 years.' }
      ],
      sampleIllustration: {
        age: 30,
        sumAssured: 200000,
        term: 15,
        ppt: 15,
        yearlyPremium: 10200,
        totalPremiumPaid: 153000,
        expectedMaturityOrCoverage: 284000,
        note: 'Rs. 2 Lakh cover + Loyalty Addition at maturity.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 84,
    badge: 'No Medical Micro'
  },
  {
    id: 'lic-jan-suraksha-880',
    name: 'Jan Suraksha - 880',
    planNumberOrUin: 'Plan No. 880 (New Micro Insurance Savings + Cover)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Micro',
    tagline: 'New LIC Micro Savings & Family Protection Plan (Age 18–55 yrs)',
    description: 'LIC’s latest affordable micro-insurance endowment plan offering guaranteed additions, simple enrollment, and solid life cover for small-budget households.',
    minAge: 18,
    maxAge: 55,
    minTerm: 10,
    maxTerm: 20,
    pptOptions: [10, 12, 15, 20],
    minSumAssured: 100000,
    maxSumAssured: 200000,
    isHealthInsurance: false,
    estimatedAnnualReturnRate: 7.2,
    keyHighlights: [
      'New LIC micro-insurance plan with easy non-medical approval',
      'Affordable Sum Assured from Rs. 1,00,000 to Rs. 2,00,000',
      'Guaranteed/Loyalty return at end of 10 to 20 year term',
      'Ideal for daily earners, small traders, and rural/urban savers'
    ],
    benefits: {
      deathBenefit: '100% Sum Assured on Death + Accrued Additions.',
      maturityBenefit: 'Basic Sum Assured + Accrued Guaranteed/Loyalty Additions.',
      taxBenefit: 'Section 80C & Section 10(10D) eligible.'
    },
    riders: [
      'LIC Accident Benefit Rider'
    ],
    brochureDetails: {
      overview: 'Jan Suraksha (Plan 880) brings guaranteed LIC protection and savings within reach of every household.',
      whyChoose: [
        'Simple KYC enrollment with low yearly or monthly contributions',
        'Guaranteed sovereign payout + Auto Cover protection'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 55 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 20 years' },
        { parameter: 'Sum Assured Range', criterion: 'Rs. 1,00,000 to Rs. 2,00,000' }
      ],
      keyFeatures: [
        { title: 'Pocket-Friendly Shield', description: 'Save small amounts comfortably while protecting your family.' }
      ],
      sampleIllustration: {
        age: 32,
        sumAssured: 200000,
        term: 15,
        ppt: 15,
        yearlyPremium: 10600,
        totalPremiumPaid: 159000,
        expectedMaturityOrCoverage: 292000,
        note: 'Rs. 2 Lakh life shield + assured maturity additions.'
      },
      taxExemptions: 'Section 80C & Section 10(10D) benefits.',
      exclusions: ['Standard 12-month suicide clause applies.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 85,
    badge: 'New Micro 880'
  },

  // ===================== 9. HEALTH (2 PLANS) =====================
  {
    id: 'lic-new-cancer-cover-908',
    name: 'New Cancer Cover - 908',
    planNumberOrUin: 'Plan No. 908 (UIN: 512N314V03)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Health',
    tagline: 'Comprehensive Fixed-Benefit Cancer Shield Paying Up to 220% Cover (Age 18–65 yrs)',
    description: 'LIC’s specialized non-linked health plan providing lump sum payouts + monthly income on diagnosis of Early or Major Stage Cancer—independent of actual hospital bills.',
    minAge: 18,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 30,
    pptOptions: [10, 15, 20, 25, 30],
    minSumAssured: 1000000,
    maxSumAssured: 5000000,
    isHealthInsurance: true,
    keyHighlights: [
      'Pays 25% of Sum Insured on Early Stage Cancer + waives next 3 years premiums',
      'Pays 100% Sum Insured (up to 220% on Increasing option) on Major Stage Cancer',
      'Plus 1% Sum Insured PAID EVERY MONTH for 10 years (120% extra income)',
      'Lump sum fixed-benefit paid even if you already have corporate/medi-claim cover'
    ],
    benefits: {
      hospitalization: '25% Early Stage + 100% Major Stage lump sum + 1%/month income for 10 years.',
      taxBenefit: '100% eligible for Section 80D Health Tax Deduction.'
    },
    riders: [
      'Option 1: Level Sum Insured | Option 2: 10% Increasing Sum Insured (up to 200%)'
    ],
    brochureDetails: {
      overview: 'New Cancer Cover (Plan 908) protects family savings against high cancer treatment expenses and income loss.',
      whyChoose: [
        'Fixed-benefit lump sum + 10-year monthly income benefit',
        'Total payout up to 220% under Increasing Cover option'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 65 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 30 years' },
        { parameter: 'Sum Insured Range', criterion: 'Rs. 10,00,000 to Rs. 50,00,000' }
      ],
      keyFeatures: [
        { title: '10-Year Monthly Income', description: 'Major stage diagnosis triggers 1% Sum Insured every month for 120 months.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 20,
        ppt: 20,
        yearlyPremium: 2655,
        totalPremiumPaid: 53100,
        expectedMaturityOrCoverage: 2200000,
        note: 'Includes lump sum diagnosis payouts + 10-yr monthly income.'
      },
      taxExemptions: 'Section 80D health insurance tax deduction.',
      exclusions: ['180-day initial waiting period; pre-existing cancer excluded.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 91,
    badge: '220% Cancer Shield'
  },
  {
    id: 'lic-health-shield-907',
    name: 'Health Shield - 907',
    planNumberOrUin: 'Plan No. 907 (Fixed Benefit Hospitalization & Surgery Plan)',
    provider: 'LIC',
    providerFullName: 'Life Insurance Corporation of India',
    category: 'Health',
    tagline: 'New Fixed-Benefit Hospital Cash & Major Surgical Protection Plan (Age 18–65 yrs)',
    description: 'LIC’s fixed-benefit health protection plan providing daily hospital cash allowance, ICU cover, major surgical payouts, and recovery support alongside regular medical policies.',
    minAge: 18,
    maxAge: 65,
    minTerm: 10,
    maxTerm: 30,
    pptOptions: [10, 15, 20, 25, 30],
    minSumAssured: 500000,
    maxSumAssured: 2500000,
    isHealthInsurance: true,
    keyHighlights: [
      'Fixed daily Hospital Cash Benefit (2x for ICU days)',
      'Major Surgical Benefit lump sum payout irrespective of actual hospital bills',
      'Works alongside your existing mediclaim or corporate health cover',
      'Section 80D tax deduction up to Rs. 25,000 / Rs. 50,000'
    ],
    benefits: {
      hospitalization: 'Fixed daily hospital cash + double ICU allowance + major surgical lump sum payouts.',
      taxBenefit: '100% eligible for Section 80D Health Tax Deduction.'
    },
    riders: [
      'Built-in Major Surgical & Hospital Cash Benefits'
    ],
    brochureDetails: {
      overview: 'Health Shield (Plan 907) pays fixed cash directly to you for hospitalization, ICU stays, and listed surgeries to cover non-medical bills and income loss.',
      whyChoose: [
        'Cash paid regardless of hospital bill reimbursement from another insurer',
        'Multi-year guaranteed premium rate lock'
      ],
      eligibilityTable: [
        { parameter: 'Entry Age', criterion: '18 to 65 years' },
        { parameter: 'Policy Term / PPT', criterion: '10 to 30 years' },
        { parameter: 'Sum Insured Range', criterion: 'Rs. 5,00,000 to Rs. 25,00,000' }
      ],
      keyFeatures: [
        { title: 'Hospital Cash + Surgery Benefit', description: 'Pays predetermined fixed benefits directly into your bank account.' }
      ],
      sampleIllustration: {
        age: 35,
        sumAssured: 1000000,
        term: 20,
        ppt: 20,
        yearlyPremium: 3650,
        totalPremiumPaid: 73000,
        expectedMaturityOrCoverage: 1500000,
        note: 'Fixed-benefit medical shield covering hospital days, ICU & major surgeries.'
      },
      taxExemptions: 'Section 80D health insurance tax deduction.',
      exclusions: ['Standard waiting periods and pre-existing disease exclusions apply.'],
      claimProcess: COMMON_CLAIM_PROCESS
    },
    claimSettlementRatio: '98.52%',
    popularityScore: 89,
    badge: 'New Health 907'
  }
];

export const PROVIDER_INFO: Record<
  ProviderId,
  { name: string; fullName: string; slogan: string; color: string; bgLight: string; csr: string }
> = {
  LIC: {
    name: 'LIC',
    fullName: 'Life Insurance Corporation of India',
    slogan: 'Yogakshemam Vahamyaham • Sovereign Guarantee Under Section 37',
    color: 'blue',
    bgLight: 'bg-blue-50 text-blue-800 border-blue-200',
    csr: '98.52%'
  }
};
