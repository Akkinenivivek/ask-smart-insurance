import React from 'react';
import { Phone, MessageCircle, HelpCircle } from 'lucide-react';

interface FloatingContactBarProps {
  onOpenCallback: () => void;
}

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({ onOpenCallback }) => {
  const contactNumber = '9394849674';

  return (
    <>
      {/* Desktop Floating Action Pill (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/90 text-white shadow-2xl border border-slate-700/80 backdrop-blur-md animate-fade-in">
        <div className="px-3 py-1 flex items-center gap-2 border-r border-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              A.S.K&apos;s LIC Desk
            </span>
            <a
              href={`tel:${contactNumber}`}
              className="text-xs font-black text-amber-300 hover:text-amber-200"
            >
              +91 {contactNumber}
            </a>
          </div>
        </div>

        <a
          href={`tel:${contactNumber}`}
          className="p-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition-transform hover:scale-105 active:scale-95 shadow-sm"
          title={`Call Advisor on ${contactNumber}`}
          aria-label="Call advisor"
        >
          <Phone className="w-4 h-4 fill-slate-950" />
        </a>

        <a
          href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance (9394849674), I would like to get an LIC quote and policy consultation.")}`}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-transform hover:scale-105 active:scale-95 shadow-sm"
          title="WhatsApp Advisor"
          aria-label="WhatsApp advisor"
        >
          <MessageCircle className="w-4 h-4" />
        </a>

        <button
          onClick={onOpenCallback}
          className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all hover:scale-105 active:scale-95"
          aria-label="Request callback"
        >
          Request Call
        </button>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-slate-950/95 border-t border-slate-800 p-1.5 px-2.5 backdrop-blur-md shadow-2xl max-w-full">
        <div className="flex items-center justify-between gap-1.5 w-full">
          {/* Quick Call */}
          <a
            href={`tel:${contactNumber}`}
            className="flex-1 flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shadow-sm active:scale-95 text-center truncate"
            aria-label={`Call advisor on ${contactNumber}`}
          >
            <Phone className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
            <span>Call</span>
            <span className="hidden xs:inline">{contactNumber}</span>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent("Hello A.S.K's smart lic insurance, please share LIC policy brochure and returns quote.")}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-sm active:scale-95 text-center truncate"
            aria-label="WhatsApp Advisor"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">WhatsApp</span>
          </a>

          {/* Callback button */}
          <button
            onClick={onOpenCallback}
            className="flex-initial px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs active:scale-95 shrink-0"
            aria-label="Request callback"
          >
            Callback
          </button>
        </div>
      </div>
    </>
  );
};
