import React, { useState } from 'react';
import { Policy } from '../types/insurance';
import { POLICIES } from '../data/policies';
import { X, Sparkles, CheckCircle2, ArrowRight, Phone, MessageCircle, Shield, Award } from 'lucide-react';

interface PlanFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewPolicyDetails: (policy: Policy) => void;
  onCalculate: (policy: Policy) => void;
}

export const PlanFinderModal: React.FC<PlanFinderModalProps> = ({
  isOpen,
  onClose,
  onViewPolicyDetails,
  onCalculate
}) => {
  const contactNumber = '9394849674';

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('guaranteed_income');
  const [targetAgeBracket, setTargetAgeBracket] = useState<string>('adult');

  if (!isOpen) return null;

  const goalOptions = [
    {
      id: 'guaranteed_income',
      title: 'Lifelong 10% / 8% Income & Annuity',
      desc: 'Guaranteed annual payout for life (Jeevan Utsav 771/883, Umang 745, Smart Pension 879).'
    },
    {
      id: 'disciplined_savings',
      title: 'High Return Endowment & Guaranteed Growth',
      desc: 'Safe wealth building with sovereign bonuses (Jeevan Labh 736, Nav Jeevan Shree 912, Anand 715).'
    },
    {
      id: 'pure_term_cover',
      title: 'High Pure Term Life Shield (₹50L – ₹1 Cr+)',
      desc: 'Pure protection term covers (YUVA TERM 875, Bima Kavach 887, Jeevan Raksha 894).'
    },
    {
      id: 'child_education',
      title: 'Child Education & Marriage Milestones',
      desc: 'Guaranteed ₹80/1000 additions or college payouts (Amrit Baal 774, Tarun 734, Plan 732).'
    },
    {
      id: 'market_wealth',
      title: 'ULIP / Market-Linked Wealth & Pension',
      desc: 'Nifty 50 / growth compounding + life cover (Index Plus 873, SIIP 752, Protection Plus 886).'
    },
    {
      id: 'money_back_health',
      title: 'Moneyback Cashflow & Health Protection',
      desc: 'Periodic cashbacks or fixed health shield (Bima Lakshmi 881, New Cancer Cover 908, Health Shield 907).'
    }
  ];

  // Matched LIC policies
  const getRecommendations = (): Policy[] => {
    switch (selectedGoal) {
      case 'guaranteed_income':
        return POLICIES.filter((p) =>
          ['lic-jeevan-utsav-771', 'lic-jeevan-utsav-883', 'lic-jeevan-umang-745', 'lic-smart-pension-879'].includes(p.id)
        );
      case 'disciplined_savings':
        return POLICIES.filter((p) =>
          ['lic-jeevan-labh-736', 'lic-nav-jeevan-shree-912', 'lic-jeevan-anand-715', 'lic-jeevan-lakshya-733'].includes(p.id)
        );
      case 'pure_term_cover':
        return POLICIES.filter((p) =>
          ['lic-yuva-term-875', 'lic-bima-kavach-887', 'lic-jeevan-raksha-894', 'lic-yuva-credit-life-877'].includes(p.id)
        );
      case 'child_education':
        return POLICIES.filter((p) =>
          ['lic-amrit-baal-774', 'lic-jeevan-tarun-734', 'lic-new-childrens-money-back-732'].includes(p.id)
        );
      case 'market_wealth':
        return POLICIES.filter((p) =>
          ['lic-index-plus-873', 'lic-siip-752', 'lic-protection-plus-886', 'lic-new-pension-plus-867'].includes(p.id)
        );
      case 'money_back_health':
        return POLICIES.filter((p) =>
          ['lic-bima-lakshmi-881', 'lic-bima-shree-748', 'lic-new-cancer-cover-908', 'lic-health-shield-907'].includes(p.id)
        );
      default:
        return POLICIES.slice(0, 3);
    }
  };

  const recommendations = getRecommendations();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-900 text-white p-3.5 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">Smart LIC Policy Recommendation</h3>
              <p className="text-[11px] sm:text-xs text-indigo-200">Personalized matching across all {POLICIES.length} new &amp; existing LIC plans</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-3.5 sm:p-6 overflow-y-auto flex-1">
          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm font-bold text-slate-900">
                Step 1 of 2: What is your primary insurance or financial goal?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {goalOptions.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedGoal === goal.id
                        ? 'border-indigo-600 bg-indigo-50/70 shadow-xs ring-1 ring-indigo-600'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span className="font-bold text-xs text-slate-900">{goal.title}</span>
                      {selectedGoal === goal.id && (
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{goal.desc}</p>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <span>See Top Matching Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    Recommended Policies for Your Goal
                  </h4>
                  <p className="text-xs text-slate-500">
                    Handpicked based on proven claim history and highest customer satisfaction.
                  </p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-indigo-600 hover:underline"
                >
                  ← Change Goal
                </button>
              </div>

              <div className="space-y-3">
                {recommendations.map((policy) => (
                  <div
                    key={policy.id}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                          {policy.providerFullName}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 font-mono">
                          {policy.planNumberOrUin}
                        </span>
                      </div>
                      <h5 className="font-bold text-sm text-slate-900">{policy.name}</h5>
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">{policy.tagline}</p>
                      <p className="text-[11px] text-emerald-700 font-bold mt-1">
                        Claim Settlement: {policy.claimSettlementRatio}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <button
                        onClick={() => {
                          onClose();
                          onViewPolicyDetails(policy);
                        }}
                        className="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
                      >
                        Brochure
                      </button>
                      <button
                        onClick={() => {
                          onClose();
                          onCalculate(policy);
                        }}
                        className="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                      >
                        Calculate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-700 shrink-0">
          <div className="flex items-center gap-1.5 font-medium">
            <span>Direct Advisor Assistance:</span>
            <a href={`tel:${contactNumber}`} className="font-bold text-blue-700 hover:underline">
              {contactNumber}
            </a>
          </div>
          <button onClick={onClose} className="font-semibold text-slate-500 hover:text-slate-800">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
