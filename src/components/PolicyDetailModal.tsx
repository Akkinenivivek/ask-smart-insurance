import React, { useState } from 'react';
import { Policy } from '../types/insurance';
import { formatIndianCurrency } from '../utils/calculator';
import {
  X,
  Phone,
  MessageCircle,
  FileText,
  Calculator,
  Shield,
  Award,
  CheckCircle2,
  AlertCircle,
  Printer,
  Calendar,
  DollarSign,
  Download,
  Info
} from 'lucide-react';
import { ADVISOR_CONFIG } from '../config/contact';

interface PolicyDetailModalProps {
  policy: Policy | null;
  onClose: () => void;
  onCalculate: (policy: Policy) => void;
  onOpenCallback: (policyName?: string) => void;
}

export const PolicyDetailModal: React.FC<PolicyDetailModalProps> = ({
  policy,
  onClose,
  onCalculate,
  onOpenCallback
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'brochure' | 'printable'>('details');

  if (!policy) return null;

  const contactNumber = ADVISOR_CONFIG.phone;
  const prefilledWhatsappMsg = encodeURIComponent(
    `Hello A.S.K's smart lic insurance (9394849674), I just reviewed the complete details & brochure for "${policy.name} (${policy.planNumberOrUin})". Please share a personalized LIC premium quote and help me enroll.`
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Sticky Top Advisor Bar in Modal */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white px-5 py-2.5 flex items-center justify-between text-xs sm:text-sm border-b border-indigo-900/60 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-semibold text-slate-200">A.S.K&apos;s Policy Desk</span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-amber-300 hidden sm:inline font-bold">Call / WhatsApp: {contactNumber}</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${contactNumber}`}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition-all text-xs"
              aria-label={`Call ${contactNumber}`}
            >
              <Phone className="w-3 h-3 fill-slate-950" />
              <span>Call: {contactNumber}</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Header */}
        <div className="p-5 sm:p-6 pb-4 bg-slate-50 border-b border-slate-200 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200">
                  {policy.providerFullName}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700">
                  {policy.category}
                </span>
                <span className="text-xs font-semibold text-slate-500 font-mono">
                  {policy.planNumberOrUin}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {policy.name}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5 font-medium">{policy.tagline}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  onClose();
                  onCalculate(policy);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
              >
                <Calculator className="w-4 h-4" />
                <span>Calculate Returns</span>
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-200 text-xs sm:text-sm font-semibold overflow-x-auto no-scrollbar max-w-full pb-1">
            <button
              onClick={() => setActiveTab('details')}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'details'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              Overview & Benefits
            </button>
            <button
              onClick={() => setActiveTab('brochure')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'brochure'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Full Policy Brochure</span>
            </button>
            <button
              onClick={() => setActiveTab('printable')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'printable'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download Brochure</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: DETAILS & BENEFITS */}
          {activeTab === 'details' && (
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4">
                <p className="text-sm text-slate-800 leading-relaxed">{policy.description}</p>
              </div>

              {/* Eligibility Matrix */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>Eligibility & Policy Specifications</span>
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 uppercase font-semibold text-[11px] border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-2.5">Parameter</th>
                        <th className="px-4 py-2.5">Criterion / Limits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {(policy.brochureDetails?.eligibilityTable || []).map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                          <td className="px-4 py-2 font-medium text-slate-900">{row.parameter}</td>
                          <td className="px-4 py-2 font-semibold text-slate-800">{row.criterion}</td>
                        </tr>
                      ))}
                      <tr>
                        <td className="px-4 py-2 font-medium text-slate-900">Claim Settlement Ratio</td>
                        <td className="px-4 py-2 font-bold text-emerald-700">{policy.claimSettlementRatio}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Benefits Breakdown */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <span>Comprehensive Coverage & Payout Benefits</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {policy.benefits.deathBenefit && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                      <span className="block text-xs font-bold text-blue-700 uppercase tracking-wide">
                        Death Benefit Protection
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.deathBenefit}
                      </p>
                    </div>
                  )}

                  {policy.benefits.maturityBenefit && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                      <span className="block text-xs font-bold text-emerald-700 uppercase tracking-wide">
                        Maturity Returns & Bonus
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.maturityBenefit}
                      </p>
                    </div>
                  )}

                  {policy.benefits.survivalBenefit && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-amber-50/50">
                      <span className="block text-xs font-bold text-amber-800 uppercase tracking-wide">
                        Regular Annual Survival Income / Pension
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.survivalBenefit}
                      </p>
                    </div>
                  )}

                  {policy.benefits.hospitalization && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                      <span className="block text-xs font-bold text-emerald-700 uppercase tracking-wide">
                        In-Patient Hospitalization
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.hospitalization}
                      </p>
                    </div>
                  )}

                  {policy.benefits.roomRent && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                      <span className="block text-xs font-bold text-indigo-700 uppercase tracking-wide">
                        Room Rent & ICU Coverage
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.roomRent}
                      </p>
                    </div>
                  )}

                  {policy.benefits.restoration && (
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                      <span className="block text-xs font-bold text-teal-700 uppercase tracking-wide">
                        Automatic Restoration
                      </span>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {policy.benefits.restoration}
                      </p>
                    </div>
                  )}

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-emerald-50/50">
                    <span className="block text-xs font-bold text-emerald-800 uppercase tracking-wide">
                      Tax Exemptions & Savings
                    </span>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                      {policy.benefits.taxBenefit}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Illustration Box */}
              <div className="bg-slate-900 text-white rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
                  <h4 className="font-bold text-sm text-amber-300 flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4" />
                    <span>Sample Financial Illustration (Age {policy.brochureDetails.sampleIllustration.age} Yrs)</span>
                  </h4>
                  <span className="text-[11px] text-slate-400">Illustrative Estimate</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-800">
                    <span className="block text-slate-400 text-[11px]">Sum Assured / Cover</span>
                    <span className="font-bold text-white text-sm">
                      {formatIndianCurrency(policy.brochureDetails.sampleIllustration.sumAssured, true)}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-800">
                    <span className="block text-slate-400 text-[11px]">Est. Annual Premium</span>
                    <span className="font-bold text-amber-300 text-sm">
                      {formatIndianCurrency(policy.brochureDetails.sampleIllustration.yearlyPremium)}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-800">
                    <span className="block text-slate-400 text-[11px]">Total Premium Invested</span>
                    <span className="font-bold text-white text-sm">
                      {formatIndianCurrency(policy.brochureDetails.sampleIllustration.totalPremiumPaid, true)}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-800">
                    <span className="block text-emerald-300 text-[11px]">
                      {policy.isHealthInsurance ? 'Medical Shield' : 'Est. Maturity / Benefit'}
                    </span>
                    <span className="font-bold text-emerald-400 text-sm">
                      {formatIndianCurrency(policy.brochureDetails.sampleIllustration.expectedMaturityOrCoverage, true)}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mt-3 italic">
                  Note: {policy.brochureDetails.sampleIllustration.note}
                </p>
              </div>

              {/* Optional Riders */}
              {Array.isArray(policy.riders) && policy.riders.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Available Add-On Riders:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {policy.riders.map((rider, idx) => (
                      <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-medium border border-slate-200">
                        + {rider}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: FULL BROCHURE */}
          {activeTab === 'brochure' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Policy Overview & Intent</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{policy.brochureDetails.overview}</p>
              </div>

              {/* Why Choose Section */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 mb-2">Why Choose {policy.name}?</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {(policy.brochureDetails?.whyChoose || []).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Detailed Features */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">Detailed Plan Features</h4>
                <div className="space-y-3">
                  {(policy.brochureDetails?.keyFeatures || []).map((feat, idx) => (
                    <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-white">
                      <h5 className="text-xs font-bold text-slate-900">{feat.title}</h5>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feat.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exclusions Box */}
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                <div className="flex items-center gap-1.5 text-amber-900 font-bold text-sm mb-2">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>Important Exclusions & Waiting Periods</span>
                </div>
                <ul className="space-y-1 text-xs text-amber-900">
                  {(Array.isArray(policy.brochureDetails?.exclusions)
                    ? policy.brochureDetails.exclusions
                    : typeof policy.brochureDetails?.exclusions === 'string'
                    ? [policy.brochureDetails.exclusions]
                    : ['Standard exclusions apply as per IRDAI terms.']
                  ).map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Claim Settlement Procedure */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                <h4 className="text-sm font-bold text-blue-950 mb-2">
                  Doorstep Claim Settlement Support via A.S.K
                </h4>
                <ol className="space-y-1.5 text-xs text-blue-900">
                  {(policy.brochureDetails?.claimProcess || []).map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 pt-3 border-t border-blue-200 text-xs font-bold text-blue-950 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blue-700 fill-blue-700" />
                  <span>Direct Claim Concierge: 9394849674</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRINTABLE / DOWNLOAD BROCHURE */}
          {activeTab === 'printable' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-900">
                <span>
                  This high-resolution document summary is formatted for printing or saving as PDF with advisor credentials.
                </span>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>

              {/* Printable Official Document Preview */}
              <div id="printable-brochure" className="p-6 sm:p-8 bg-white border border-slate-300 rounded-xl text-slate-900 space-y-5 shadow-xs font-sans">
                {/* Header */}
                <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4 gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={ADVISOR_CONFIG.logoUrl}
                      alt="A.S.K's smart lic insurance"
                      className="w-12 h-12 rounded-full object-contain border border-slate-300 bg-white p-0.5 shrink-0"
                    />
                    <div>
                      <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                        A.S.K&apos;s smart lic insurance
                      </h2>
                      <p className="text-xs text-slate-600 font-semibold uppercase tracking-wider">
                        Official LIC Policy Summary &amp; Benefit Disclosure Brochure
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-extrabold text-slate-950">A. SATEESH KUMAR</p>
                    <p className="text-slate-600 font-semibold text-[11px]">23 Yrs LIC Insurance Advisor • Vijayawada</p>
                    <p className="text-slate-800 font-bold text-xs">Helpline: +91 {contactNumber}</p>
                    <p className="text-slate-500 text-[10px]">Life Insurance Corporation of India (LIC)</p>
                  </div>
                </div>

                {/* Plan Title & Metadata */}
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-blue-700 tracking-wider">
                      {policy.providerFullName}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{policy.name}</h3>
                    <p className="text-xs text-slate-600">{policy.tagline}</p>
                  </div>
                  <div className="text-right text-xs font-mono">
                    <p className="font-bold text-slate-800">{policy.planNumberOrUin}</p>
                    <p className="text-emerald-700 font-bold">CSR: {policy.claimSettlementRatio}</p>
                  </div>
                </div>

                {/* Eligibility Table in Print */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    1. Eligibility & Underwriting Parameters
                  </h4>
                  <table className="w-full text-xs border border-slate-200">
                    <tbody className="divide-y divide-slate-200">
                      {(policy.brochureDetails?.eligibilityTable || []).map((row, i) => (
                        <tr key={i} className="divide-x divide-slate-200">
                          <td className="p-2 font-semibold bg-slate-50 text-slate-700 w-1/2">{row.parameter}</td>
                          <td className="p-2 text-slate-900 font-medium w-1/2">{row.criterion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Key Benefits in Print */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    2. Primary Benefits & Tax Deductions
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 border border-slate-200 rounded">
                      <strong className="block text-slate-900">Death Benefit:</strong>
                      <span className="text-slate-700">{policy.benefits.deathBenefit || 'Full coverage during term.'}</span>
                    </div>
                    <div className="p-2.5 border border-slate-200 rounded">
                      <strong className="block text-slate-900">
                        {policy.isHealthInsurance ? 'Cancer / Health Coverage:' : 'Maturity / Survival Benefit:'}
                      </strong>
                      <span className="text-slate-700">
                        {policy.benefits.hospitalization || policy.benefits.maturityBenefit || 'Guaranteed as per schedule.'}
                      </span>
                    </div>
                    <div className="p-2.5 border border-slate-200 rounded col-span-2">
                      <strong className="block text-slate-900">Tax Exemptions:</strong>
                      <span className="text-slate-700">{policy.benefits.taxBenefit}</span>
                    </div>
                  </div>
                </div>

                {/* Print Sign-off */}
                <div className="pt-4 border-t border-slate-300 flex items-center justify-between text-xs text-slate-600">
                  <div>
                    <p className="font-bold text-slate-900">Adviser: A. SATEESH KUMAR (23 Years in Vijayawada)</p>
                    <p>Phone / WhatsApp: +91 9394849674</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500">Document generated for client quotation</p>
                    <p className="text-[10px] font-mono">Date: {new Date().toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 fill-slate-950" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Questions about this policy?</p>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-extrabold text-white">Call Advisor:</span>
                <a
                  href={`tel:${contactNumber}`}
                  className="text-amber-300 hover:text-amber-200 text-sm sm:text-base font-black transition-colors"
                >
                  {contactNumber}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={`tel:${contactNumber}`}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition-all text-xs sm:text-sm"
            >
              <Phone className="w-3.5 h-3.5 fill-slate-950" />
              <span>Call Now</span>
            </a>

            <a
              href={`https://wa.me/91${contactNumber}?text=${prefilledWhatsappMsg}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all text-xs sm:text-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenCallback(policy.name);
              }}
              className="hidden md:flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all text-xs"
            >
              <span>Book Callback</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
