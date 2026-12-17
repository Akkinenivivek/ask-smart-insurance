import React from 'react';
import { Policy } from '../types/insurance';
import { POLICIES } from '../data/policies';
import { formatIndianCurrency } from '../utils/calculator';
import { X, Phone, MessageCircle, FileText, Calculator, Shield, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface CompareSectionProps {
  comparedPolicies: Policy[];
  onRemoveFromCompare: (id: string) => void;
  onClearCompare: () => void;
  onAddPolicyToCompare: (policy: Policy) => void;
  onViewDetails: (policy: Policy) => void;
  onCalculate: (policy: Policy) => void;
}

export const CompareSection: React.FC<CompareSectionProps> = ({
  comparedPolicies,
  onRemoveFromCompare,
  onClearCompare,
  onAddPolicyToCompare,
  onViewDetails,
  onCalculate
}) => {
  const contactNumber = '9394849674';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Side-by-Side Policy Comparison
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Compare key features, benefits, entry eligibility, and returns across all new and existing LIC of India plans.
          </p>
        </div>

        {comparedPolicies.length > 0 && (
          <button
            onClick={onClearCompare}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors self-start sm:self-auto"
          >
            Clear All ({comparedPolicies.length})
          </button>
        )}
      </div>

      {comparedPolicies.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-12 text-center max-w-xl mx-auto shadow-sm">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center mb-4">
            <Calculator className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">No Policies Selected for Comparison</h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
            Choose any 2 or 3 LIC policies to view an in-depth side-by-side comparison matrix.
          </p>

          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Quick Add Top Plans:
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {POLICIES.slice(0, 4).map((p) => (
              <button
                key={p.id}
                onClick={() => onAddPolicyToCompare(p)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                + {p.name}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 md:hidden px-1">
            <span>← Swipe horizontally to see all comparison columns →</span>
          </div>
          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm max-w-full">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 w-48 font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                    Policy Parameter
                  </th>
                  {comparedPolicies.map((p) => (
                    <th key={p.id} className="p-4 min-w-[260px] align-top">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                          {p.providerFullName}
                        </span>
                        <button
                          onClick={() => onRemoveFromCompare(p.id)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Remove from comparison"
                          aria-label={`Remove ${p.name}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 leading-snug">{p.name}</h4>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">{p.planNumberOrUin}</p>

                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() => onViewDetails(p)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold transition-colors"
                        >
                          Brochure
                        </button>
                        <button
                          onClick={() => onCalculate(p)}
                          className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors"
                        >
                          Calculate
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">Category</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 font-medium text-slate-800">
                      {p.category}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-900">Entry Age Range</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4">
                      {p.minAge} to {p.maxAge} Years
                    </td>
                  ))}
                </tr>

                <tr className="bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">Minimum Sum Assured / Cover</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 font-bold text-slate-900">
                      {formatIndianCurrency(p.minSumAssured, true)}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-900">Key Benefit Highlight</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 text-slate-800 leading-relaxed">
                      {p.tagline}
                    </td>
                  ))}
                </tr>

                <tr className="bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">Maturity / Coverage Benefit</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 text-slate-700">
                      {p.benefits.maturityBenefit || p.benefits.hospitalization || 'Sum Assured Protection'}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-900">Tax Exemptions</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 text-emerald-800 font-semibold">
                      {p.benefits.taxBenefit}
                    </td>
                  ))}
                </tr>

                <tr className="bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">Claim Settlement Ratio</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4 font-black text-emerald-700">
                      {p.claimSettlementRatio}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-900">Consult Advisor</td>
                  {comparedPolicies.map((p) => (
                    <td key={p.id} className="p-4">
                      <a
                        href={`tel:${contactNumber}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition-all text-xs"
                      >
                        <Phone className="w-3.5 h-3.5 fill-slate-950" />
                        <span>Call {contactNumber}</span>
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Prompt to add more */}
          {comparedPolicies.length < 3 && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span>You can compare up to 3 policies simultaneously.</span>
              <span className="font-semibold text-blue-700">
                Click &quot;+ Compare&quot; on any policy card in the catalog.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
