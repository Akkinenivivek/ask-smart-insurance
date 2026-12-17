import React from 'react';
import { Policy } from '../types/insurance';
import { formatIndianCurrency } from '../utils/calculator';
import { Phone, MessageCircle, FileText, Calculator, Shield, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface PolicyCardProps {
  policy: Policy;
  onViewDetails: (policy: Policy) => void;
  onCalculate: (policy: Policy) => void;
  onCompareToggle: (policy: Policy) => void;
  isCompared: boolean;
}

export const PolicyCard: React.FC<PolicyCardProps> = ({
  policy,
  onViewDetails,
  onCalculate,
  onCompareToggle,
  isCompared
}) => {
  const contactNumber = '9394849674';

  const providerConfig = {
    LIC: {
      badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
      headerBg: 'from-blue-600 to-indigo-700',
      tag: 'LIC of India',
      icon: Shield
    }
  }[policy.provider];

  const ProviderIcon = providerConfig.icon;

  const prefilledWhatsappMsg = encodeURIComponent(
    `Hello A.S.K's smart lic insurance (9394849674), I am reviewing the details of "${policy.name} (${policy.planNumberOrUin})". Please send me a quote and the official LIC policy brochure.`
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Top Header Tag */}
      <div>
        <div className="p-5 pb-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md border flex items-center gap-1 ${providerConfig.badgeBg}`}>
                <ProviderIcon className="w-3 h-3" />
                <span>{providerConfig.tag}</span>
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                {policy.category}
              </span>
              {policy.badge && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-300">
                  {policy.badge}
                </span>
              )}
            </div>

            <button
              onClick={() => onCompareToggle(policy)}
              className={`text-xs px-2 py-1 rounded-md font-semibold transition-colors shrink-0 ${
                isCompared
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title="Add to comparison"
              aria-label={`Compare ${policy.name}`}
            >
              {isCompared ? '✓ Comparing' : '+ Compare'}
            </button>
          </div>

          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
            {policy.name}
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">{policy.planNumberOrUin}</p>

          <p className="text-xs text-slate-600 font-medium line-clamp-2 mt-2 leading-relaxed">
            {policy.tagline}
          </p>
        </div>

        {/* Key Plan Metrics Grid */}
        <div className="px-5 py-3 bg-slate-50/70 border-y border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <span className="block text-[11px] text-slate-400 font-medium">Entry Age</span>
            <span className="font-bold text-slate-800">{policy.minAge} - {policy.maxAge} yrs</span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-400 font-medium">Min Sum Assured</span>
            <span className="font-bold text-slate-800">{formatIndianCurrency(policy.minSumAssured, true)}</span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-400 font-medium">
              {policy.isHealthInsurance ? 'Health Benefit' : policy.annualSurvivalBenefitPercent ? 'Income' : policy.isWholeLife ? 'Coverage' : 'Est Return'}
            </span>
            <span className="font-bold text-emerald-700">
              {policy.isHealthInsurance
                ? policy.id === 'lic-new-cancer-cover-908'
                  ? '220% Payout'
                  : 'Fixed Shield'
                : policy.annualSurvivalBenefitPercent
                ? `${policy.annualSurvivalBenefitPercent}% Lifetime`
                : policy.isWholeLife
                ? 'Whole Life'
                : policy.category === 'Term'
                ? 'Pure Cover'
                : `${policy.estimatedAnnualReturnRate || 7.5}% p.a.`}
            </span>
          </div>
        </div>

        {/* Highlights List */}
        <div className="p-5 pt-3 space-y-2">
          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">Key Highlights:</p>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {policy.keyHighlights.slice(0, 3).map((item, index) => (
              <li key={index} className="flex items-start gap-1.5 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 sm:p-5 pt-0 space-y-2.5">
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            onClick={() => onViewDetails(policy)}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors text-center"
          >
            <FileText className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="truncate">Brochure</span>
          </button>

          <button
            onClick={() => onCalculate(policy)}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors text-center"
          >
            <Calculator className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate">Calculate</span>
          </button>
        </div>

        {/* Direct Contact Links */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs gap-1.5">
          <a
            href={`tel:${contactNumber}`}
            className="flex items-center gap-1 text-slate-700 hover:text-blue-700 font-bold transition-colors"
            title={`Call advisor for ${policy.name}`}
          >
            <Phone className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
            <span>Call: {contactNumber}</span>
          </a>

          <a
            href={`https://wa.me/91${contactNumber}?text=${prefilledWhatsappMsg}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp Quote</span>
            <ArrowRight className="w-3 h-3 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};
