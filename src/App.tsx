import React, { useState, useMemo } from 'react';
import { Policy, ProviderId, PolicyCategory, CallbackRequest } from './types/insurance';
import { POLICIES, PROVIDER_INFO } from './data/policies';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { PolicyCard } from './components/PolicyCard';
import { PolicyDetailModal } from './components/PolicyDetailModal';
import { CalculatorSection } from './components/CalculatorSection';
import { CompareSection } from './components/CompareSection';
import { CallbackModal } from './components/CallbackModal';
import { PlanFinderModal } from './components/PlanFinderModal';
import { VisitingCardModal } from './components/VisitingCardModal';
import { FloatingContactBar } from './components/FloatingContactBar';
import { ADVISOR_CONFIG } from './config/contact';
import {
  Shield,
  Award,
  Filter,
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  FileText,
  Calculator,
  Layers,
  Sparkles,
  ArrowRight,
  HeartHandshake
} from 'lucide-react';

export default function App() {
  const contactNumber = '9394849674';

  // State
  const [activeTab, setActiveTab] = useState<string>('policies'); // 'policies' | 'calculator' | 'compare'
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popularity' | 'minAge' | 'claimRatio'>('popularity');

  // Modals
  const [detailModalPolicy, setDetailModalPolicy] = useState<Policy | null>(null);
  const [calculatorPolicyId, setCalculatorPolicyId] = useState<string>('lic-jeevan-labh-736');
  const [isCallbackOpen, setIsCallbackOpen] = useState<boolean>(false);
  const [callbackPolicyName, setCallbackPolicyName] = useState<string | undefined>();
  const [isPlanFinderOpen, setIsPlanFinderOpen] = useState<boolean>(false);
  const [isVisitingCardOpen, setIsVisitingCardOpen] = useState<boolean>(false);

  // Comparison
  const [comparedPolicies, setComparedPolicies] = useState<Policy[]>([]);

  const handleToggleCompare = (policy: Policy) => {
    if (comparedPolicies.some((p) => p.id === policy.id)) {
      setComparedPolicies(comparedPolicies.filter((p) => p.id !== policy.id));
    } else {
      if (comparedPolicies.length >= 3) {
        alert('You can compare a maximum of 3 policies at a time.');
        return;
      }
      setComparedPolicies([...comparedPolicies, policy]);
    }
  };

  const handleRemoveFromCompare = (id: string) => {
    setComparedPolicies(comparedPolicies.filter((p) => p.id !== id));
  };

  const handleAddPolicyToCompare = (policy: Policy) => {
    if (!comparedPolicies.some((p) => p.id === policy.id)) {
      if (comparedPolicies.length >= 3) {
        alert('You can compare a maximum of 3 policies at a time.');
        return;
      }
      setComparedPolicies([...comparedPolicies, policy]);
    }
  };

  const handleClearCompare = () => {
    setComparedPolicies([]);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCalculatePolicy = (policy: Policy) => {
    setCalculatorPolicyId(policy.id);
    handleTabChange('calculator');
  };

  // Open callback modal
  const handleOpenCallback = (policyName?: string) => {
    setCallbackPolicyName(policyName);
    setIsCallbackOpen(true);
  };

  // Filtered policies list
  const filteredPolicies = useMemo(() => {
    return POLICIES.filter((policy) => {
      // Category filter
      if (selectedCategory !== 'ALL' && policy.category !== selectedCategory) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = policy.name.toLowerCase().includes(query);
        const matchesCode = policy.planNumberOrUin.toLowerCase().includes(query);
        const matchesTag = policy.tagline.toLowerCase().includes(query);
        const matchesCat = policy.category.toLowerCase().includes(query);
        const matchesHighlights = policy.keyHighlights.some((h) => h.toLowerCase().includes(query));
        if (!matchesName && !matchesCode && !matchesTag && !matchesCat && !matchesHighlights) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popularity') return b.popularityScore - a.popularityScore;
      if (sortBy === 'minAge') return a.minAge - b.minAge;
      if (sortBy === 'claimRatio') return parseFloat(b.claimSettlementRatio) - parseFloat(a.claimSettlementRatio);
      return 0;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  // Unique categories across LIC policies
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    POLICIES.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white pb-16 sm:pb-0 w-full max-w-full overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenCallback={() => handleOpenCallback()}
        onOpenPlanFinder={() => setIsPlanFinderOpen(true)}
        onOpenVisitingCard={() => setIsVisitingCardOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Main Body */}
      <main className="flex-1">
        {activeTab === 'policies' && (
          <>
            {/* Hero Banner */}
            <HeroBanner
              onOpenCalculator={() => handleTabChange('calculator')}
              onOpenPlanFinder={() => setIsPlanFinderOpen(true)}
              onOpenVisitingCard={() => setIsVisitingCardOpen(true)}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onOpenCallback={() => handleOpenCallback()}
            />

            {/* LIC Plan Showcase Highlights */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* New Flagship Whole Life Plans */}
                <div
                  onClick={() => setSelectedCategory('Whole Life')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    selectedCategory === 'Whole Life'
                      ? 'bg-blue-50/80 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-700 text-white">
                      NEW &amp; LIFETIME INCOME
                    </span>
                    <span className="text-xs font-bold text-blue-900">10% / 8% p.a.</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Jeevan Utsav &amp; Jeevan Umang</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    Guaranteed lifelong annual survival income with sovereign backing &amp; bonus cover up to age 100.
                  </p>
                  <span className="inline-block mt-3 text-xs font-bold text-blue-700">
                    Explore {POLICIES.filter((p) => p.category === 'Whole Life').length} Whole Life Plans →
                  </span>
                </div>

                {/* Guaranteed Savings & Child Plans */}
                <div
                  onClick={() => setSelectedCategory('Child')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    selectedCategory === 'Child'
                      ? 'bg-amber-50/80 border-amber-500 shadow-md ring-2 ring-amber-500/20'
                      : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-600 text-white">
                      CHILD &amp; ENDOWMENT
                    </span>
                    <span className="text-xs font-bold text-amber-900">₹80/1000 GA</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Amrit Baal 774 &amp; Jeevan Tarun 734</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    Tax-free education corpus &amp; guaranteed savings with New Children&apos;s Money Back 732 &amp; Jeevan Lakshya 733.
                  </p>
                  <span className="inline-block mt-3 text-xs font-bold text-amber-700">
                    Explore {POLICIES.filter((p) => p.category === 'Child').length} Child Plans →
                  </span>
                </div>

                {/* Annuity, Term & ULIP Plans */}
                <div
                  onClick={() => setSelectedCategory('Annuity')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    selectedCategory === 'Annuity'
                      ? 'bg-emerald-50/80 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-700 text-white">
                      ANNUITY, TERM &amp; ULIP
                    </span>
                    <span className="text-xs font-bold text-emerald-900">CSR: 98.52%</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Smart Pension 879, YUVA TERM &amp; Index Plus</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    Immediate &amp; deferred annuities (758, 857, 892), pure term covers (875, 887), and ULIPs (749, 873, 886).
                  </p>
                  <span className="inline-block mt-3 text-xs font-bold text-emerald-700">
                    Explore {POLICIES.filter((p) => p.category === 'Annuity').length} Annuity Plans →
                  </span>
                </div>
              </div>
            </section>

            {/* Catalog Filter & Search Section */}
            <section className="max-w-7xl mx-auto px-3 sm:px-6 py-4">
              <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 max-w-full">
                {/* LIC Category Selector Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full lg:w-auto max-w-full pb-1">
                    <button
                      onClick={() => setSelectedCategory('ALL')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                        selectedCategory === 'ALL'
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      All LIC Plans ({POLICIES.length})
                    </button>
                    {availableCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                          selectedCategory === cat
                            ? 'bg-blue-700 text-white shadow-xs'
                            : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
                        }`}
                      >
                        {cat} ({POLICIES.filter((p) => p.category === cat).length})
                      </button>
                    ))}
                  </div>

                  {/* Search & Sort */}
                  <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-between sm:justify-end">
                    <div className="relative flex-1 sm:w-56">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Filter LIC plans..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-slate-400 font-semibold uppercase text-[10px]">Sort:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-2 py-1.5 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
                      >
                        <option value="popularity">Most Popular First</option>
                        <option value="claimRatio">Highest Claim Ratio</option>
                        <option value="minAge">Lowest Entry Age</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Policies Cards Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 pb-12">
              {filteredPolicies.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-sm">
                  <p className="text-slate-500 font-semibold text-sm mb-3">
                    No LIC policies found matching &quot;{searchQuery}&quot;.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('ALL');
                    }}
                    className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPolicies.map((policy) => (
                    <PolicyCard
                      key={policy.id}
                      policy={policy}
                      onViewDetails={(p) => setDetailModalPolicy(p)}
                      onCalculate={(p) => handleCalculatePolicy(p)}
                      onCompareToggle={(p) => handleToggleCompare(p)}
                      isCompared={comparedPolicies.some((cp) => cp.id === policy.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Direct Advisor Callout Strip */}
            <section className="bg-slate-900 text-white py-10 px-4 sm:px-6 border-y border-slate-800">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center md:text-left">
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                    Need Personalized LIC Guidance?
                  </span>
                  <h3 className="text-2xl font-black text-white">
                    Speak Directly With A. SATEESH KUMAR
                  </h3>
                  <p className="text-sm text-slate-300 max-w-xl">
                    Senior LIC Insurance Advisor with 23 years of dedicated service in Vijayawada. Unbiased guidance across all {POLICIES.length} LIC plans, calculation sheets, and doorstep KYC documentation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 shrink-0 w-full md:w-auto">
                  <a
                    href={`tel:${contactNumber}`}
                    className="w-full xs:w-auto flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black shadow-lg shadow-amber-500/20 transition-all text-xs sm:text-base"
                  >
                    <Phone className="w-4 h-4 fill-slate-950 shrink-0" />
                    <span>Call {contactNumber}</span>
                  </a>

                  <a
                    href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance (9394849674), I would like to schedule an LIC consultation.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-600/20 transition-all text-xs sm:text-base"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Quote</span>
                  </a>

                  <button
                    onClick={() => setIsVisitingCardOpen(true)}
                    className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/40 font-bold text-xs sm:text-base transition-all hover:scale-105 active:scale-95"
                  >
                    <Shield className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Visiting Card Proof</span>
                  </button>

                  <button
                    onClick={() => handleOpenCallback()}
                    className="w-full xs:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold text-xs sm:text-base"
                  >
                    <span>Request Callback</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Tab 2: Premium & Returns Calculator */}
        {activeTab === 'calculator' && (
          <CalculatorSection
            initialPolicyId={calculatorPolicyId}
            onOpenCallback={handleOpenCallback}
            onViewPolicyDetails={(p) => setDetailModalPolicy(p)}
          />
        )}

        {/* Tab 3: Compare Policies */}
        {activeTab === 'compare' && (
          <CompareSection
            comparedPolicies={comparedPolicies}
            onRemoveFromCompare={handleRemoveFromCompare}
            onClearCompare={handleClearCompare}
            onAddPolicyToCompare={handleAddPolicyToCompare}
            onViewDetails={(p) => setDetailModalPolicy(p)}
            onCalculate={(p) => handleCalculatePolicy(p)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={ADVISOR_CONFIG.logoUrl}
                  alt="A.S.K's smart lic insurance logo"
                  className="w-9 h-9 rounded-full object-contain bg-white p-0.5 border border-amber-400/50 shrink-0"
                />
                <span className="font-bold text-white text-base">A.S.K&apos;s smart lic insurance</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Led by <strong>A. SATEESH KUMAR</strong>, trusted LIC insurance advisor with 23 years of dedicated service in Vijayawada.
              </p>
              <div className="pt-1 space-y-2">
                <div>
                  <span className="block text-[11px] text-slate-500 font-semibold uppercase">Direct Adviser Line:</span>
                  <a href={`tel:${contactNumber}`} className="text-sm font-black text-amber-300 hover:underline">
                    +91 {contactNumber}
                  </a>
                </div>
                <button
                  onClick={() => setIsVisitingCardOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-amber-400/30 text-amber-300 hover:bg-slate-800 font-bold text-xs transition-colors"
                >
                  <img
                    src={ADVISOR_CONFIG.visitingCardCroppedUrl}
                    alt="Card"
                    className="w-4 h-3 object-cover rounded-2xs"
                  />
                  <span>View Visiting Card Proof</span>
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                Endowment, Child &amp; Whole Life
              </h4>
              <ul className="space-y-1.5 text-xs">
                <li>New Endowment – 714</li>
                <li>Jeevan Anand – 715</li>
                <li>Jeevan Lakshya – 733</li>
                <li>Jeevan Labh – 736</li>
                <li>Nav Jeevan Shree – 912</li>
                <li>Jeevan Utsav – 771 &amp; 883</li>
                <li>Amrit Baal – 774 &amp; Tarun – 734</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                Term, Annuity, Ulip &amp; Health
              </h4>
              <ul className="space-y-1.5 text-xs">
                <li>YUVA TERM – 875 &amp; Bima Kavach – 887</li>
                <li>Bima Lakshmi – 881 &amp; Bima Shree – 748</li>
                <li>Smart Pension – 879 &amp; Dhara-II – 892</li>
                <li>Index Plus – 873 &amp; Protection Plus – 886</li>
                <li>Nivesh Plus – 749 &amp; SIIP – 752</li>
                <li>Micro Bachat – 751 &amp; Jan Suraksha – 880</li>
                <li>New Cancer Cover – 908 &amp; Health Shield – 907</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                Advisory Contact Desk
              </h4>
              <p className="text-xs text-slate-400 mb-2">
                Ready to enroll, calculate returns, or need doorstep document collection?
              </p>
              <div className="space-y-2">
                <a
                  href={`tel:${contactNumber}`}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs"
                >
                  <Phone className="w-3.5 h-3.5 fill-slate-950" />
                  <span>Call 9394849674</span>
                </a>
                <a
                  href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance, please share LIC policy quotes.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp 9394849674</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <p>© {new Date().getFullYear()} A.S.K&apos;s smart lic insurance. All rights reserved.</p>
            <p>
              IRDAI Disclaimer: Insurance is the subject matter of solicitation. Please read sales brochures and policy wordings carefully before concluding a sale.
            </p>
          </div>
        </div>
      </footer>

      {/* Policy Detail & Brochure Modal */}
      <PolicyDetailModal
        policy={detailModalPolicy}
        onClose={() => setDetailModalPolicy(null)}
        onCalculate={(p) => handleCalculatePolicy(p)}
        onOpenCallback={(name) => handleOpenCallback(name)}
      />

      {/* Callback Request Modal */}
      <CallbackModal
        isOpen={isCallbackOpen}
        onClose={() => setIsCallbackOpen(false)}
        defaultPolicy={callbackPolicyName}
        onRequestSubmitted={(req) => {
          // Handled and stored in state
        }}
      />

      {/* Plan Finder Quiz Modal */}
      <PlanFinderModal
        isOpen={isPlanFinderOpen}
        onClose={() => setIsPlanFinderOpen(false)}
        onViewPolicyDetails={(p) => setDetailModalPolicy(p)}
        onCalculate={(p) => handleCalculatePolicy(p)}
      />

      {/* Visiting Card Trust Proof Modal */}
      <VisitingCardModal
        isOpen={isVisitingCardOpen}
        onClose={() => setIsVisitingCardOpen(false)}
      />

      {/* Persistent Floating Contact Bar (Bottom Right & Mobile) */}
      <FloatingContactBar onOpenCallback={() => handleOpenCallback()} />
    </div>
  );
}
