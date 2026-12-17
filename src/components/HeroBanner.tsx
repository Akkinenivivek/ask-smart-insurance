import React from 'react';
import { Phone, MessageCircle, ShieldCheck, HeartHandshake, CheckCircle2, TrendingUp, Download, Sparkles } from 'lucide-react';
import { ADVISOR_CONFIG } from '../config/contact';
import { POLICIES } from '../data/policies';

interface HeroBannerProps {
  onOpenCalculator: () => void;
  onOpenPlanFinder: () => void;
  onSelectCategory: (category: string) => void;
  onOpenCallback: () => void;
  onOpenVisitingCard: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenCalculator,
  onOpenPlanFinder,
  onSelectCategory,
  onOpenCallback,
  onOpenVisitingCard
}) => {
  const contactNumber = ADVISOR_CONFIG.phone;

  const endowmentCount = POLICIES.filter((p) => p.category === 'Endowment' || p.category === 'Whole Life').length;
  const termChildCount = POLICIES.filter((p) => p.category === 'Term' || p.category === 'Child').length;
  const annuityUlipCount = POLICIES.filter((p) => p.category === 'Annuity' || p.category === 'Ulip').length;

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-indigo-900/50">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold text-center leading-snug">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
              <span className="break-words">A. SATEESH KUMAR • 23 Yrs Trusted Advisor in Vijayawada</span>
              <span className="hidden sm:inline text-amber-200/70">• {contactNumber}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight break-words">
              All New &amp; Existing Policies from{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-amber-300">
                LIC of India
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Complete policy details, official downloadable brochures, and interactive returns calculator for LIC whole life income, child education, savings, term cover, money back, pension &amp; ULIP plans.
            </p>

            {/* Quick Benefits Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Sovereign Guarantee (Govt. of India)</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>All 39 LIC Plans Across 9 Categories</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>98.52% Claim Settlement Ratio</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-2">
              <a
                href={`tel:${contactNumber}`}
                className="w-full xs:w-auto flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-95 transition-all text-xs sm:text-base"
              >
                <Phone className="w-4 h-4 fill-slate-950 shrink-0" />
                <span>Call {contactNumber}</span>
              </a>

              <a
                href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance (9394849674), I would like to get quotes and details for new and existing LIC policies.")}`}
                target="_blank"
                rel="noreferrer"
                className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-600/20 hover:scale-[1.02] active:scale-95 transition-all text-xs sm:text-base"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Quote</span>
              </a>

              <button
                onClick={onOpenVisitingCard}
                className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/40 font-bold transition-all text-xs sm:text-base hover:scale-[1.02] active:scale-95"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Visiting Card Proof</span>
              </button>

              <button
                onClick={onOpenCalculator}
                className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold transition-all text-xs sm:text-base"
              >
                <TrendingUp className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Calculate Returns</span>
              </button>
            </div>
          </div>

          {/* Interactive Advisor & LIC Desk Box */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/95 border border-slate-700/80 rounded-2xl p-5 shadow-2xl backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/80">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-white text-sm">Certified LIC Advisory Desk</span>
                </div>
                <button
                  onClick={onOpenVisitingCard}
                  className="text-xs px-2.5 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30 font-bold hover:bg-amber-400/30 transition-colors flex items-center gap-1"
                >
                  <span>Trust Proof Card</span>
                </button>
              </div>

              {/* Physical Visiting Card Preview Thumbnail */}
              <div 
                onClick={onOpenVisitingCard}
                className="group cursor-pointer relative rounded-xl overflow-hidden border-2 border-amber-400/30 bg-slate-950 p-2 hover:border-amber-400 transition-all shadow-md"
              >
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Official Visiting Card
                  </span>
                  <span className="text-[10px] text-slate-400 group-hover:text-white font-medium flex items-center gap-0.5">
                    Click to enlarge ↗
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                  <img
                    src={ADVISOR_CONFIG.visitingCardCroppedUrl}
                    alt="Official Visiting Card of A. Satish Kumar - Insurance Advisor"
                    className="w-full h-32 sm:h-36 object-contain bg-white transition-transform duration-300 group-hover:scale-102"
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between text-[11px] px-1 text-slate-300 gap-1">
                  <span className="font-bold text-white">A. SATEESH KUMAR (Cell: {contactNumber})</span>
                  <span className="text-amber-300 font-semibold">Vijayawada</span>
                </div>
              </div>

              {/* Direct Advisor Profile Box */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white p-0.5 shadow-md shrink-0 overflow-hidden border border-amber-400/60">
                    <img
                      src={ADVISOR_CONFIG.logoUrl}
                      alt="A.S.K's smart lic insurance"
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-bold text-xs sm:text-sm truncate">A. SATEESH KUMAR</h3>
                    <p className="text-[10px] sm:text-[11px] text-amber-300 font-semibold truncate">LIC Advisor • 23 Yrs in Vijayawada</p>
                    <a
                      href={`tel:${contactNumber}`}
                      className="text-amber-300 hover:text-amber-200 text-xs sm:text-sm font-extrabold flex items-center gap-1 mt-0.5"
                    >
                      <Phone className="w-3 h-3 fill-amber-300 shrink-0" />
                      <span>+91 {contactNumber}</span>
                    </a>
                  </div>
                </div>

                <button
                  onClick={onOpenCallback}
                  className="px-2.5 sm:px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shrink-0"
                >
                  Book Call
                </button>
              </div>

              {/* Quick LIC Category Select Buttons */}
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Browse LIC Plans By Need:
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => onSelectCategory('Endowment')}
                  className="p-2.5 rounded-xl bg-blue-900/40 hover:bg-blue-900/70 border border-blue-700/50 text-left transition-all group"
                >
                  <span className="block text-xs font-bold text-blue-300 group-hover:text-blue-200">Endowment</span>
                  <span className="text-[10px] text-slate-300">{endowmentCount} Plans</span>
                </button>

                <button
                  onClick={() => onSelectCategory('Child')}
                  className="p-2.5 rounded-xl bg-amber-900/40 hover:bg-amber-900/70 border border-amber-700/50 text-left transition-all group"
                >
                  <span className="block text-xs font-bold text-amber-300 group-hover:text-amber-200">Child &amp; Term</span>
                  <span className="text-[10px] text-slate-300">{termChildCount} Plans</span>
                </button>

                <button
                  onClick={() => onSelectCategory('Annuity')}
                  className="p-2.5 rounded-xl bg-emerald-900/40 hover:bg-emerald-900/70 border border-emerald-700/50 text-left transition-all group"
                >
                  <span className="block text-xs font-bold text-emerald-300 group-hover:text-emerald-200">Annuity &amp; Ulip</span>
                  <span className="text-[10px] text-slate-300">{annuityUlipCount} Plans</span>
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <HeartHandshake className="w-3.5 h-3.5 text-blue-400" /> Doorstep Claims &amp; KYC
                </span>
                <span className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5 text-amber-400" /> Free PDF Brochures
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
