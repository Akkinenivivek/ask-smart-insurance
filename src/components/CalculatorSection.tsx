import React, { useState, useMemo } from 'react';
import { Policy, PaymentFrequency, CalculationInput } from '../types/insurance';
import { POLICIES } from '../data/policies';
import { calculatePolicyReturns, formatIndianCurrency } from '../utils/calculator';
import {
  Calculator,
  Phone,
  MessageCircle,
  TrendingUp,
  Shield,
  FileText,
  Calendar,
  HelpCircle,
  ArrowRight,
  Sparkles,
  PieChart,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

interface CalculatorSectionProps {
  initialPolicyId?: string;
  onOpenCallback: (policyName?: string) => void;
  onViewPolicyDetails: (policy: Policy) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  initialPolicyId,
  onOpenCallback,
  onViewPolicyDetails
}) => {
  const contactNumber = '9394849674';

  const getInitialTerm = (pol: Policy, currentAge: number) => {
    if (pol.isWholeLife && pol.minTerm === 100) return Math.max(10, 100 - currentAge);
    if (pol.category === 'Annuity') return Math.min(10, pol.maxTerm);
    const preferred = pol.category === 'Term' ? 30 : 20;
    return Math.max(pol.minTerm, Math.min(pol.maxTerm, preferred));
  };

  // Selected policy
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>(
    initialPolicyId || 'lic-jeevan-labh-736'
  );

  const selectedPolicy = useMemo(() => {
    return POLICIES.find((p) => p.id === selectedPolicyId) || POLICIES[0];
  }, [selectedPolicyId]);

  // Form Inputs
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isSmoker, setIsSmoker] = useState<boolean>(false);
  const [sumAssured, setSumAssured] = useState<number>(
    selectedPolicy.category === 'Term'
      ? Math.min(selectedPolicy.maxSumAssured ?? Number.MAX_SAFE_INTEGER, Math.max(selectedPolicy.minSumAssured, 10000000))
      : selectedPolicy.maxSumAssured && selectedPolicy.maxSumAssured < 1000000
      ? selectedPolicy.maxSumAssured
      : Math.max(selectedPolicy.minSumAssured, 1000000)
  );
  const [termYears, setTermYears] = useState<number>(() => getInitialTerm(selectedPolicy, 30));
  const [pptYears, setPptYears] = useState<number>(
    selectedPolicy.pptOptions[selectedPolicy.pptOptions.length - 1] || 16
  );
  const [frequency, setFrequency] = useState<PaymentFrequency>('Yearly');

  // When policy changes, sync default inputs cleanly
  const handlePolicyChange = (id: string) => {
    setSelectedPolicyId(id);
    const pol = POLICIES.find((p) => p.id === id);
    if (pol) {
      const clampedAge = Math.max(pol.minAge, Math.min(pol.maxAge, age));
      if (clampedAge !== age) setAge(clampedAge);

      const maxSA = pol.maxSumAssured ?? Number.MAX_SAFE_INTEGER;
      let targetSA = 1000000;
      if (pol.category === 'Term') targetSA = 10000000;
      else if (pol.category === 'Annuity') targetSA = 2000000;
      else if (pol.category === 'Micro') targetSA = 200000;
      setSumAssured(Math.min(maxSA, Math.max(pol.minSumAssured, targetSA)));

      setTermYears(getInitialTerm(pol, clampedAge));
      setPptYears(pol.pptOptions[pol.pptOptions.length - 1] || 15);
    }
  };

  const availableTermOptions = useMemo(() => {
    if (selectedPolicy.isWholeLife && selectedPolicy.minTerm === 100) {
      return [Math.max(10, 100 - age)];
    }
    const candidates = [1, 3, 5, 7, 8, 10, 12, 13, 14, 15, 16, 18, 20, 21, 25, 28, 30, 35, 40];
    const filtered = candidates.filter((t) => t >= selectedPolicy.minTerm && t <= selectedPolicy.maxTerm);
    return filtered.length > 0 ? filtered : [selectedPolicy.minTerm];
  }, [selectedPolicy, age]);

  const categories = useMemo(() => {
    const ordered: Policy['category'][] = [
      'Endowment',
      'Moneyback',
      'Whole Life',
      'Child',
      'Term',
      'Annuity',
      'Ulip',
      'Micro',
      'Health'
    ];
    return ordered.filter((c) => POLICIES.some((p) => p.category === c));
  }, []);

  // Perform calculation
  const calculationResult = useMemo(() => {
    const input: CalculationInput = {
      policyId: selectedPolicy.id,
      age,
      gender,
      isSmoker,
      sumAssured,
      termYears,
      pptYears,
      frequency
    };
    return calculatePolicyReturns(selectedPolicy, input);
  }, [selectedPolicy, age, gender, isSmoker, sumAssured, termYears, pptYears, frequency]);

  const prefilledWhatsappMsg = encodeURIComponent(
    `Hello A.S.K's smart lic insurance (9394849674), I calculated returns for "${selectedPolicy.name}".\n` +
      `Sum Assured / Corpus: ${formatIndianCurrency(sumAssured, true)}\n` +
      `Annual Premium: ${formatIndianCurrency(calculationResult.totalAnnualPremiumWithGst)}\n` +
      `Expected Returns/Benefit: ${formatIndianCurrency(calculationResult.totalEstimatedFinancialBenefit, true)}\n` +
      `Please provide this official LIC quote and next steps.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-2">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive LIC Returns &amp; Premium Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Know Returns &amp; Premiums for All LIC Plans
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          Select any new or existing policy from Life Insurance Corporation of India (LIC) to calculate estimated returns, bonuses, lifelong income, tax exemptions, and payment schedules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Inputs (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
          {/* Plan Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select LIC Policy Plan ({POLICIES.length} Plans)
            </label>
            <select
              value={selectedPolicyId}
              onChange={(e) => handlePolicyChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-xs"
              aria-label="Select LIC insurance plan"
            >
              {categories.map((cat) => (
                <optgroup key={cat} label={`LIC — ${cat}`}>
                  {POLICIES.filter((p) => p.category === cat).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Policy Quick Information Bar */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-900 block">{selectedPolicy.providerFullName}</span>
              <span className="text-slate-500 font-mono text-[11px]">{selectedPolicy.planNumberOrUin}</span>
            </div>
            <button
              onClick={() => onViewPolicyDetails(selectedPolicy)}
              className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100 transition-colors text-xs flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </button>
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Age: <span className="font-bold text-blue-700">{age} yrs</span>
              </label>
              <input
                type="range"
                min={selectedPolicy.minAge}
                max={selectedPolicy.maxAge}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
                aria-label="Current age slider"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                <span>{selectedPolicy.minAge} yrs</span>
                <span>{selectedPolicy.maxAge} yrs</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Gender</label>
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-1.5 rounded-lg transition-colors ${
                    gender === 'male' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-1.5 rounded-lg transition-colors ${
                    gender === 'female' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>
          </div>

          {/* Sum Assured / Purchase Price */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span>
                {selectedPolicy.category === 'Annuity'
                  ? 'Purchase Price (Corpus)'
                  : selectedPolicy.isHealthInsurance
                  ? 'Health Cover Sum Insured'
                  : 'Sum Assured Cover'}
              </span>
              <span className="font-bold text-blue-700 text-sm">
                {formatIndianCurrency(sumAssured, true)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-2">
              {(selectedPolicy.category === 'Micro'
                ? [100000, 150000, 200000]
                : selectedPolicy.id === 'lic-saral-jeevan-bima-859'
                ? [500000, 1000000, 1500000, 2500000]
                : selectedPolicy.isHealthInsurance
                ? [1000000, 1500000, 2500000, 5000000].filter((amt) => amt >= selectedPolicy.minSumAssured && (!selectedPolicy.maxSumAssured || amt <= selectedPolicy.maxSumAssured))
                : selectedPolicy.category === 'Term'
                ? [5000000, 10000000, 15000000, 20000000]
                : [500000, 1000000, 2000000, 5000000]
              ).map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSumAssured(amt)}
                  className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    sumAssured === amt
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {formatIndianCurrency(amt, true)}
                </button>
              ))}
            </div>

            <input
              type="range"
              min={selectedPolicy.minSumAssured}
              max={selectedPolicy.maxSumAssured || (selectedPolicy.category === 'Term' ? 50000000 : 10000000)}
              step={selectedPolicy.category === 'Micro' ? 10000 : selectedPolicy.category === 'Term' ? 500000 : 50000}
              value={sumAssured}
              onChange={(e) => setSumAssured(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
              aria-label="Sum assured slider"
            />
          </div>

          {selectedPolicy.isHealthInsurance && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-medium">
              <strong className="block font-bold">
                {selectedPolicy.id === 'lic-new-cancer-cover-908' ? 'Fixed-Benefit Cancer Shield' : 'Fixed-Benefit Hospital & Surgery Shield'}
              </strong>
              {selectedPolicy.tagline}
            </div>
          )}

          {/* Term & PPT Configuration */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {selectedPolicy.id === 'lic-new-jeevan-shanti-758' ? 'Deferment Period:' : 'Policy Term:'}{' '}
                <span className="font-bold text-blue-700">
                  {selectedPolicy.isWholeLife && selectedPolicy.minTerm === 100 ? `${100 - age} Yrs` : `${termYears} Yrs`}
                </span>
              </label>
              <select
                value={selectedPolicy.isWholeLife && selectedPolicy.minTerm === 100 ? 100 - age : termYears}
                onChange={(e) => setTermYears(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                aria-label="Policy term selection"
              >
                {selectedPolicy.isWholeLife && selectedPolicy.minTerm === 100 ? (
                  <option value={Math.max(10, 100 - age)}>Till Age 100 ({Math.max(10, 100 - age)} Yrs)</option>
                ) : (
                  availableTermOptions.map((t) => (
                    <option key={t} value={t}>
                      {t === 1 ? 'Lifetime Annuity' : `${t} Years`}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Premium Paying (PPT): <span className="font-bold text-blue-700">{pptYears === 1 ? 'Single Pay' : `${pptYears} Yrs`}</span>
              </label>
              <select
                value={pptYears}
                onChange={(e) => setPptYears(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                aria-label="Premium paying term selection"
              >
                {selectedPolicy.pptOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 1 ? 'Single Pay (1 Yr)' : `${opt} Years`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Payment Frequency */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Frequency</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-medium">
              {(['Yearly', 'Half-Yearly', 'Quarterly', 'Monthly'] as PaymentFrequency[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`py-1.5 rounded-lg border text-center transition-all ${
                    frequency === f
                      ? 'bg-slate-900 text-white border-slate-900 font-bold'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Smoker Checkbox for Term Plans */}
          {selectedPolicy.category === 'Term' && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs">
              <span className="font-semibold text-amber-950">Tobacco / Nicotine User?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsSmoker(false)}
                  className={`px-3 py-1 rounded-lg font-bold ${
                    !isSmoker ? 'bg-amber-600 text-white' : 'bg-white text-amber-900'
                  }`}
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={() => setIsSmoker(true)}
                  className={`px-3 py-1 rounded-lg font-bold ${
                    isSmoker ? 'bg-amber-600 text-white' : 'bg-white text-amber-900'
                  }`}
                >
                  Yes
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Output: Calculation Results (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Financial Returns Banner */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-indigo-900/60 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-indigo-900/60">
              <div>
                <span className="text-xs uppercase tracking-wider text-indigo-300 font-bold">
                  {selectedPolicy.providerFullName}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">{selectedPolicy.name}</h3>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-400 block font-medium">Payment Mode</span>
                <span className="text-xs font-bold text-amber-300 px-2 py-0.5 rounded-md bg-amber-400/20">
                  {frequency} Mode
                </span>
              </div>
            </div>

            {/* Core Financial Numbers Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-5">
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="block text-slate-400 text-xs">
                  {frequency} Premium (Incl GST)
                </span>
                <span className="text-lg sm:text-2xl font-black text-amber-300">
                  {formatIndianCurrency(calculationResult.modalPremium)}
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5">
                  Annual: {formatIndianCurrency(calculationResult.totalAnnualPremiumWithGst)}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="block text-slate-400 text-xs">Total Invested</span>
                <span className="text-lg sm:text-2xl font-black text-white">
                  {formatIndianCurrency(calculationResult.totalPremiumPaidOverPPT, true)}
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5">
                  Over {calculationResult.input.pptYears} Year PPT
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-700/70 col-span-2 sm:col-span-1">
                <span className="block text-emerald-300 text-xs font-semibold">
                  {selectedPolicy.isHealthInsurance
                    ? 'Total Medical Shield'
                    : 'Est. Total Maturity / Returns'}
                </span>
                <span className="text-lg sm:text-2xl font-black text-emerald-400">
                  {formatIndianCurrency(calculationResult.totalEstimatedFinancialBenefit, true)}
                </span>
                <span className="block text-[10px] text-emerald-300/80 mt-0.5">
                  {selectedPolicy.isHealthInsurance
                    ? 'Per claim + Restoration'
                    : `~${calculationResult.returnMultiple}x Investment Multiple`}
                </span>
              </div>
            </div>

            {/* Special Highlight for Survival Benefits (e.g. Jeevan Umang 8%) */}
            {calculationResult.guaranteedSurvivalAnnualPayout && (
              <div className="p-3.5 rounded-xl bg-amber-500/20 border border-amber-400/40 mb-4 flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                  <div>
                    <span className="font-bold text-amber-200">Guaranteed Lifetime Pension / Annual Income:</span>
                    <span className="block text-slate-200 text-xs">
                      Paid directly to your bank account every year after PPT
                    </span>
                  </div>
                </div>
                <div className="text-right font-black text-amber-300 text-base sm:text-lg shrink-0">
                  {formatIndianCurrency(calculationResult.guaranteedSurvivalAnnualPayout)}/yr
                </div>
              </div>
            )}

            {/* Tax Exemption Tag */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-3 border-t border-indigo-900/60 text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Applicable Tax Exemption: <strong className="text-white">{calculationResult.taxSectionApplicable}</strong></span>
              </span>
              <span className="text-emerald-400 font-semibold">
                Est. Tax Saved: ~{formatIndianCurrency(calculationResult.estimatedTaxSavingsTotal, true)}
              </span>
            </div>
          </div>

          {/* Action CTAs with Direct Contact to 9394849674 */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-extrabold text-amber-950 flex items-center justify-center sm:justify-start gap-1.5">
                <Phone className="w-4 h-4 text-amber-600 fill-amber-600" />
                <span>Want to apply or lock this quote?</span>
              </h4>
              <p className="text-xs text-amber-900">
                Contact advisor A.S.K directly on <strong className="text-slate-950">{contactNumber}</strong> for zero-brokerage enrollment & document pick-up.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
              <a
                href={`tel:${contactNumber}`}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shadow-md text-xs sm:text-sm transition-all"
              >
                <Phone className="w-3.5 h-3.5 fill-slate-950" />
                <span>Call {contactNumber}</span>
              </a>

              <a
                href={`https://wa.me/91${contactNumber}?text=${prefilledWhatsappMsg}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md text-xs sm:text-sm transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          {/* Projection Schedule Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>Year-by-Year Cashflow & Growth Schedule</span>
                </h4>
                <p className="text-[11px] text-slate-500">Projected schedule for initial {calculationResult.schedule.length} years</p>
              </div>
              <span className="text-[11px] font-bold text-blue-700 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                INR (₹)
              </span>
            </div>

            <div className="overflow-x-auto max-h-72">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 uppercase font-semibold text-[10px] sticky top-0 border-b border-slate-200">
                  <tr>
                    <th className="px-3.5 py-2">Year</th>
                    <th className="px-3.5 py-2">Age</th>
                    <th className="px-3.5 py-2">Premium Paid</th>
                    <th className="px-3.5 py-2">Cumulative</th>
                    <th className="px-3.5 py-2">Cash Payout</th>
                    <th className="px-3.5 py-2 text-right">Est. Asset / Cover</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {calculationResult.schedule.map((row) => (
                    <tr
                      key={row.year}
                      className={row.year % 2 === 0 ? 'bg-slate-50/40' : 'bg-white'}
                    >
                      <td className="px-3.5 py-2 font-bold text-slate-900">Yr {row.year}</td>
                      <td className="px-3.5 py-2 text-slate-600">{row.age} yrs</td>
                      <td className="px-3.5 py-2 font-medium">
                        {row.premiumPaidThisYear > 0 ? (
                          <span className="text-slate-900 font-semibold">
                            {formatIndianCurrency(row.premiumPaidThisYear)}
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-bold">₹0 (PPT Over)</span>
                        )}
                      </td>
                      <td className="px-3.5 py-2 font-mono text-slate-600">
                        {formatIndianCurrency(row.cumulativePremium)}
                      </td>
                      <td className="px-3.5 py-2">
                        {row.guaranteedCashbackOrAnnuity > 0 ? (
                          <span className="text-amber-700 font-bold">
                            + {formatIndianCurrency(row.guaranteedCashbackOrAnnuity)}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-3.5 py-2 text-right font-bold text-emerald-700">
                        {formatIndianCurrency(row.estimatedSurrenderOrCoverValue, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
