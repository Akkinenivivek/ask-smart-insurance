import React from 'react';
import { Phone, MessageCircle, Shield, Award, Calculator, Layers, Search, Sparkles } from 'lucide-react';
import { ADVISOR_CONFIG } from '../config/contact';
import { POLICIES } from '../data/policies';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCallback: () => void;
  onOpenPlanFinder: () => void;
  onOpenVisitingCard: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCallback,
  onOpenPlanFinder,
  onOpenVisitingCard,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory
}) => {
  const contactNumber = ADVISOR_CONFIG.phone;

  return (
    <>
      {/* Primary Key Point Highlight on Top with Visiting Card Proof */}
      <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-slate-950 px-2.5 sm:px-6 py-2 border-b border-amber-500 shadow-xs max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0 w-full justify-center sm:justify-start">
            <span className="w-2 h-2 rounded-full bg-slate-950 shrink-0 hidden xs:inline-block"></span>
            <p className="text-[11px] sm:text-sm font-black tracking-tight text-slate-950 leading-tight text-center sm:text-left break-words">
              {ADVISOR_CONFIG.topHighlight}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 w-full sm:w-auto shrink-0">
            <button
              onClick={onOpenVisitingCard}
              className="w-full xs:w-auto inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 text-amber-300 hover:bg-slate-900 border border-slate-800 text-xs font-black transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer"
              title="Click to view verified visiting card"
            >
              <img 
                src={ADVISOR_CONFIG.visitingCardCroppedUrl} 
                alt="Visiting Card Preview" 
                className="w-5 h-3.5 object-cover rounded-xs border border-amber-300/40"
              />
              <span>View Visiting Card Proof</span>
            </button>
            <a
              href={`tel:${contactNumber}`}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white text-slate-950 font-black text-xs transition-colors shrink-0 shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 fill-slate-950" />
              <span>Call: {contactNumber}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Top Advisory Bar */}
      <div className="bg-slate-900 text-slate-100 text-xs px-2.5 sm:px-4 py-1.5 sm:py-2 border-b border-slate-800 max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px] sm:text-xs shrink-0">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Advisor
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-300 truncate">
              Authorized LIC of India Advisory • New &amp; Existing LIC Plans
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0 text-xs">
            <span className="text-slate-400 hidden md:inline">Direct Desk:</span>
            <a
              href={`tel:${contactNumber}`}
              className="flex items-center gap-1 font-bold text-amber-300 hover:text-amber-200 transition-colors"
              aria-label={`Call advisor on ${contactNumber}`}
            >
              <Phone className="w-3 h-3 fill-amber-300" />
              <span>{contactNumber}</span>
            </a>
            <a
              href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance (9394849674), I would like to inquire about LIC policies and calculate returns.")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              aria-label="WhatsApp Advisor"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0"
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('ALL');
            }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-blue-200 p-0.5 shadow-md group-hover:scale-105 transition-transform shrink-0 overflow-hidden">
              <img
                src={ADVISOR_CONFIG.logoUrl}
                alt="A.S.K's smart lic insurance logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 flex-wrap leading-tight">
                <span className="font-extrabold text-sm xs:text-base sm:text-xl tracking-tight text-slate-900">A.S.K&apos;s</span>
                <span className="font-bold text-sm xs:text-base sm:text-xl text-blue-700">smart lic insurance</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">Life Insurance Corporation of India (LIC)</p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search 714, Jeevan Labh, Utsav, Bima Kavach..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
              aria-label="Search policies"
            />
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              onClick={onOpenPlanFinder}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Plan Finder</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                activeTab === 'calculator'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Open Premium Calculator"
            >
              <Calculator className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Premium Calculator</span>
              <span className="sm:hidden font-bold">Calc</span>
            </button>

            <button
              onClick={onOpenCallback}
              className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-all active:scale-95 shrink-0"
              title="Request Callback from Advisor"
            >
              <Phone className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
              <span className="hidden sm:inline">Request Callback</span>
              <span className="sm:hidden font-bold">Call</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 pt-2.5 sm:pt-3 overflow-x-auto no-scrollbar text-xs sm:text-sm font-medium border-t border-slate-100 mt-2 max-w-full">
          <button
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('ALL');
            }}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              activeTab === 'policies' && selectedCategory === 'ALL'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All LIC Plans ({POLICIES.length})
          </button>

          <button
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('Endowment');
            }}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap flex items-center gap-1.5 transition-colors ${
              activeTab === 'policies' && selectedCategory === 'Endowment'
                ? 'bg-indigo-700 text-white font-semibold shadow-xs'
                : 'text-indigo-800 bg-indigo-50/70 hover:bg-indigo-100'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Endowment</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('Whole Life');
            }}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap flex items-center gap-1.5 transition-colors ${
              activeTab === 'policies' && selectedCategory === 'Whole Life'
                ? 'bg-blue-700 text-white font-semibold shadow-xs'
                : 'text-blue-800 bg-blue-50/70 hover:bg-blue-100'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Whole Life</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('Term');
            }}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap flex items-center gap-1.5 transition-colors ${
              activeTab === 'policies' && selectedCategory === 'Term'
                ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                : 'text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Term</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('policies');
              setSelectedCategory('Child');
            }}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              activeTab === 'policies' && selectedCategory === 'Child'
                ? 'bg-amber-600 text-white font-semibold shadow-xs'
                : 'text-amber-800 bg-amber-50/70 hover:bg-amber-100'
            }`}
          >
            Child
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap flex items-center gap-1.5 transition-colors ${
              activeTab === 'calculator'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Returns &amp; Premium Calculator</span>
          </button>

          <button
            onClick={() => setActiveTab('compare')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap flex items-center gap-1.5 transition-colors ${
              activeTab === 'compare'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Compare Plans</span>
          </button>
        </div>
      </div>
    </header>
    </>
  );
};
