import { CalculationInput, CalculationResult, Policy, PaymentFrequency } from '../types/insurance';

/**
 * Frequency multiplier to calculate modal premium from annual premium
 */
export function getFrequencyMultiplier(freq: PaymentFrequency): number {
  switch (freq) {
    case 'Yearly':
      return 1.0;
    case 'Half-Yearly':
      return 0.51; // Standard actuarial modal loading ~2%
    case 'Quarterly':
      return 0.26; // Standard actuarial modal loading ~4%
    case 'Monthly':
      return 0.088; // Standard actuarial modal loading ~5.6%
    default:
      return 1.0;
  }
}

/**
 * Calculates accurate base annual premium, GST, maturity amount, and financial schedule.
 */
export function calculatePolicyReturns(policy: Policy, input: CalculationInput): CalculationResult {
  const age = Math.max(policy.minAge, Math.min(policy.maxAge, input.age));
  const maxSA = policy.maxSumAssured ?? Number.MAX_SAFE_INTEGER;
  const sumAssured = Math.min(maxSA, Math.max(policy.minSumAssured, input.sumAssured));
  const term = Math.max(policy.minTerm, Math.min(policy.maxTerm, input.termYears));
  const ppt = Math.max(1, Math.min(term, input.pptYears));
  const isFemale = input.gender === 'female';
  const isSmoker = !!input.isSmoker;

  let baseAnnualPremium = 0;
  let estimatedMaturityAmount = 0;
  let guaranteedSurvivalAnnualPayout = 0;
  let taxSection = 'Section 80C & Section 10(10D)';
  let gstRate = 0.045;

  if (policy.isHealthInsurance || policy.category === 'Health') {
    // LIC Health Plans: New Cancer Cover - 908 & Health Shield - 907
    gstRate = 0.18;
    taxSection = 'Section 80D';

    let baseRatePerLakh = policy.id === 'lic-health-shield-907' ? 310 : 230;
    if (age <= 25) baseRatePerLakh *= 0.65;
    else if (age <= 35) baseRatePerLakh *= 1.0;
    else if (age <= 45) baseRatePerLakh *= 1.65;
    else if (age <= 55) baseRatePerLakh *= 2.6;
    else baseRatePerLakh *= 3.8;

    if (isFemale) baseRatePerLakh *= 0.95;

    const lakhs = sumAssured / 100000;
    baseAnnualPremium = Math.round(lakhs * baseRatePerLakh);
    estimatedMaturityAmount =
      policy.id === 'lic-new-cancer-cover-908'
        ? Math.round(sumAssured * 2.2)
        : Math.round(sumAssured * 1.5);
  } else if (policy.category === 'Term') {
    // Pure Term Plans: YUVA TERM - 875, Yuva Credit Life - 877, Bima Kavach - 887, Saral Jeevan Bima - 859, Jeevan Raksha - 894
    gstRate = 0.18;
    let ratePerThousand = 0.90;
    if (age <= 25) ratePerThousand = 0.78;
    else if (age <= 30) ratePerThousand = 0.98;
    else if (age <= 35) ratePerThousand = 1.40;
    else if (age <= 40) ratePerThousand = 2.05;
    else if (age <= 45) ratePerThousand = 3.15;
    else if (age <= 50) ratePerThousand = 4.85;
    else if (age <= 55) ratePerThousand = 7.40;
    else ratePerThousand = 11.10;

    if (policy.id === 'lic-yuva-term-875' || policy.id === 'lic-yuva-credit-life-877') ratePerThousand *= 0.92;
    if (policy.id === 'lic-yuva-credit-life-877') ratePerThousand *= 0.85; // Decreasing loan cover
    if (isSmoker) ratePerThousand *= 1.45;
    if (isFemale) ratePerThousand *= 0.90;
    if (term > 30) ratePerThousand *= 1.15;
    if (ppt === 1) ratePerThousand *= Math.max(4, term * 0.45); // Single pay term

    baseAnnualPremium = Math.round((sumAssured / 1000) * ratePerThousand);
    estimatedMaturityAmount = 0;
  } else if (policy.category === 'Annuity') {
    // Annuity Plans: Jeevan Akshay-VII - 857, New Jeevan Shanti - 758, Smart Pension - 879, Saral Pension - 862, New Jeevan Dhara-II - 892
    gstRate = 0.018;
    baseAnnualPremium = ppt === 1 ? sumAssured : Math.round(sumAssured / ppt);
    let annuityRate = 0.071;
    if (policy.id === 'lic-smart-pension-879') annuityRate = 0.074;
    else if (policy.id === 'lic-jeevan-akshay-vii-857') annuityRate = 0.076;
    else if (policy.id === 'lic-new-jeevan-shanti-758') annuityRate = 0.072 + Math.min(12, term) * 0.0038;
    else if (policy.id === 'lic-new-jeevan-dhara-ii-892') annuityRate = 0.075 + Math.min(15, term) * 0.0032;

    guaranteedSurvivalAnnualPayout = Math.round(sumAssured * annuityRate);
    estimatedMaturityAmount = sumAssured;
    taxSection = 'Section 80CCC';
  } else if (policy.category === 'Ulip') {
    // LIC ULIPs: Nivesh Plus - 749, Index Plus - 873, SIIP - 752, New Pension Plus - 867, Protection Plus - 886
    gstRate = 0;
    if (policy.id === 'lic-nivesh-plus-749' || ppt === 1) {
      baseAnnualPremium = Math.round(sumAssured / 1.25);
      const expectedCAGR = 0.11;
      estimatedMaturityAmount = Math.round(baseAnnualPremium * Math.pow(1 + expectedCAGR, term));
    } else {
      baseAnnualPremium = Math.round(sumAssured / 10);
      const expectedCAGR = policy.id === 'lic-index-plus-873' ? 0.12 : 0.112;
      const fv = baseAnnualPremium * ((Math.pow(1 + expectedCAGR, ppt) - 1) / expectedCAGR) * (1 + expectedCAGR);
      const remainingGrowth = Math.pow(1 + expectedCAGR, Math.max(0, term - ppt));
      estimatedMaturityAmount = Math.round(fv * remainingGrowth);
    }
  } else {
    // Endowment, Moneyback, Whole Life, Child, Micro Plans
    let ratePerThousandSA = (1000 / ppt) * 0.72;
    if (age > 30) ratePerThousandSA += (age - 30) * 0.75;
    if (age > 45) ratePerThousandSA += (age - 45) * 1.2;

    if (sumAssured >= 1000000) ratePerThousandSA -= 2.0;
    else if (sumAssured >= 500000) ratePerThousandSA -= 1.0;

    if (ppt === 1) {
      ratePerThousandSA = policy.isWholeLife
        ? Math.max(820, 920 - age * 1.5)
        : Math.max(460, 520 - term * 3);
    }

    baseAnnualPremium = Math.round((sumAssured / 1000) * Math.max(25, ratePerThousandSA));

    if (policy.id === 'lic-jeevan-labh-736') {
      const bonusPerYear = (sumAssured / 1000) * 47;
      const totalBonus = bonusPerYear * term;
      const fabRate = term >= 25 ? 450 : term >= 21 ? 250 : 100;
      const totalFab = (sumAssured / 1000) * fabRate;
      estimatedMaturityAmount = Math.round(sumAssured + totalBonus + totalFab);
    } else if (policy.id === 'lic-jeevan-utsav-771' || policy.id === 'lic-jeevan-utsav-883') {
      guaranteedSurvivalAnnualPayout = Math.round(sumAssured * 0.10);
      const gaTerm = ppt === 1 ? 5 : ppt;
      const guaranteedAdditions = (sumAssured / 1000) * 40 * gaTerm;
      estimatedMaturityAmount = Math.round(sumAssured + guaranteedAdditions);
    } else if (policy.id === 'lic-jeevan-umang-745') {
      guaranteedSurvivalAnnualPayout = Math.round(sumAssured * 0.08);
      const totalBonus = (sumAssured / 1000) * 45 * term;
      const totalFab = (sumAssured / 1000) * 1000;
      estimatedMaturityAmount = Math.round(sumAssured + totalBonus + totalFab);
    } else if (policy.id === 'lic-amrit-baal-774') {
      const totalGA = (sumAssured / 1000) * 80 * term;
      estimatedMaturityAmount = Math.round(sumAssured + totalGA);
    } else if (policy.id === 'lic-new-bima-jyoti-890') {
      const totalGA = (sumAssured / 1000) * 50 * term;
      estimatedMaturityAmount = Math.round(sumAssured + totalGA);
    } else if (policy.id === 'lic-nav-jeevan-shree-912') {
      const totalGA = (sumAssured / 1000) * 85 * term;
      estimatedMaturityAmount = Math.round(sumAssured + totalGA);
    } else if (policy.id === 'lic-jeevan-lakshya-733') {
      const bonusPerYear = (sumAssured / 1000) * 48;
      const totalBonus = bonusPerYear * term;
      const fab = (sumAssured / 1000) * (term >= 21 ? 450 : 200);
      estimatedMaturityAmount = Math.round(sumAssured + totalBonus + fab);
    } else if (policy.id === 'lic-jeevan-anand-715') {
      const bonusPerYear = (sumAssured / 1000) * 45;
      const totalBonus = bonusPerYear * term;
      const fab = (sumAssured / 1000) * (term >= 25 ? 350 : 150);
      estimatedMaturityAmount = Math.round(sumAssured + totalBonus + fab);
    } else if (policy.id === 'lic-bima-shree-748' || policy.id === 'lic-bima-platinum-770') {
      const totalGA = (sumAssured / 1000) * 55 * term;
      const loyalty = sumAssured * 0.15;
      estimatedMaturityAmount = Math.round(sumAssured + totalGA + loyalty);
    } else if (policy.id === 'lic-bima-lakshmi-881') {
      const totalGA = (sumAssured / 1000) * 48 * term;
      estimatedMaturityAmount = Math.round(sumAssured + totalGA);
    } else if (policy.category === 'Micro') {
      const loyalty = (sumAssured / 1000) * 28 * term;
      estimatedMaturityAmount = Math.round(sumAssured + loyalty);
    } else {
      const bonusPerYear = (sumAssured / 1000) * 43;
      const totalBonus = bonusPerYear * term;
      estimatedMaturityAmount = Math.round(sumAssured + totalBonus);
    }
  }

  const gstAmount = Math.round(baseAnnualPremium * gstRate);
  const totalAnnualPremiumWithGst = baseAnnualPremium + gstAmount;
  const modalMultiplier = getFrequencyMultiplier(input.frequency);
  const modalPremium = Math.round(totalAnnualPremiumWithGst * modalMultiplier);

  const totalPremiumPaidOverPPT = policy.isHealthInsurance
    ? totalAnnualPremiumWithGst * term
    : (policy.pptOptions.includes(1) && ppt === 1)
    ? totalAnnualPremiumWithGst
    : totalAnnualPremiumWithGst * ppt;

  let totalSurvivalCashReceived = 0;
  if (guaranteedSurvivalAnnualPayout > 0) {
    if (policy.isWholeLife) {
      const payoutYears = Math.max(0, 100 - (age + ppt));
      totalSurvivalCashReceived = guaranteedSurvivalAnnualPayout * payoutYears;
    } else if (policy.category === 'Annuity') {
      const expectedLifetimeYears = Math.max(10, 85 - age);
      totalSurvivalCashReceived = guaranteedSurvivalAnnualPayout * expectedLifetimeYears;
    }
  }

  const totalEstimatedFinancialBenefit = estimatedMaturityAmount + totalSurvivalCashReceived;
  const estimatedProfitOrNetGain = Math.max(0, totalEstimatedFinancialBenefit - totalPremiumPaidOverPPT);
  const returnMultiple = totalPremiumPaidOverPPT > 0
    ? Number((totalEstimatedFinancialBenefit / totalPremiumPaidOverPPT).toFixed(2))
    : 1;

  const eligibleAnnualTaxDeduction = policy.isHealthInsurance
    ? Math.min(totalAnnualPremiumWithGst, age >= 60 ? 50000 : 25000)
    : Math.min(totalAnnualPremiumWithGst, 150000);
  const annualTaxSaved = Math.round(eligibleAnnualTaxDeduction * 0.312);
  const estimatedTaxSavingsTotal = annualTaxSaved * (policy.isHealthInsurance ? term : ppt);

  const scheduleYears = Math.min(term, 25);
  const schedule: CalculationResult['schedule'] = [];
  let cumulativePremium = 0;

  for (let year = 1; year <= scheduleYears; year++) {
    const isPayingYear = year <= ppt;
    const premiumThisYear = isPayingYear ? totalAnnualPremiumWithGst : 0;
    cumulativePremium += premiumThisYear;

    let annualCashback = 0;
    if (!isPayingYear && guaranteedSurvivalAnnualPayout > 0) {
      annualCashback = guaranteedSurvivalAnnualPayout;
    }

    let estimatedValue = 0;
    if (policy.isHealthInsurance || policy.category === 'Term') {
      estimatedValue = sumAssured;
    } else {
      const progressRatio = year / term;
      estimatedValue = Math.round(cumulativePremium * 0.8 + estimatedMaturityAmount * Math.pow(progressRatio, 1.8));
    }

    schedule.push({
      year,
      age: age + year,
      premiumPaidThisYear: premiumThisYear,
      cumulativePremium,
      guaranteedCashbackOrAnnuity: annualCashback,
      estimatedSurrenderOrCoverValue: estimatedValue
    });
  }

  return {
    policy,
    input,
    baseAnnualPremium,
    modalPremium,
    gstAmount,
    totalAnnualPremiumWithGst,
    totalPremiumPaidOverPPT,
    estimatedMaturityAmount,
    guaranteedSurvivalAnnualPayout: guaranteedSurvivalAnnualPayout > 0 ? guaranteedSurvivalAnnualPayout : undefined,
    totalEstimatedFinancialBenefit,
    estimatedProfitOrNetGain,
    returnMultiple,
    estimatedTaxSavingsTotal,
    taxSectionApplicable: taxSection,
    schedule
  };
}

/**
 * Format currency to Indian Rupee format (e.g. ₹10,00,000 or ₹1.25 Crore)
 */
export function formatIndianCurrency(amount: number, compact = false): string {
  if (isNaN(amount) || amount === 0) return 'Rs. 0';

  if (compact) {
    if (amount >= 10000000) {
      return `Rs. ${(amount / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
    }
    if (amount >= 100000) {
      return `Rs. ${(amount / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
    }
    if (amount >= 1000) {
      return `Rs. ${(amount / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    }
  }

  return 'Rs. ' + amount.toLocaleString('en-IN');
}
