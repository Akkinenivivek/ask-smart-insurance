import React, { useState } from 'react';
import { X, Phone, MessageCircle, Mail, MapPin, ShieldCheck, Download, ExternalLink, CheckCircle2, ZoomIn } from 'lucide-react';
import { ADVISOR_CONFIG } from '../config/contact';

interface VisitingCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VisitingCardModal: React.FC<VisitingCardModalProps> = ({ isOpen, onClose }) => {
  const [selectedView, setSelectedView] = useState<'digital' | 'physical'>('digital');

  if (!isOpen) return null;

  const cardImage = selectedView === 'digital' 
    ? ADVISOR_CONFIG.visitingCardCroppedUrl 
    : '/assets/aistudio/IMG_20261021_222933_633_0ce1b159.jpg';

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-3.5 sm:p-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base sm:text-lg font-black tracking-tight text-white truncate">Official Visiting Card</h2>
                <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Trust Proof
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                A. SATEESH KUMAR • 23 Yrs in Vijayawada
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-3.5 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* View Toggle */}
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-500 font-semibold">Visiting Card Verification:</span>
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
              <button
                onClick={() => setSelectedView('digital')}
                className={`px-3 py-1 rounded-md font-bold transition-all ${
                  selectedView === 'digital'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Official Card
              </button>
              <button
                onClick={() => setSelectedView('physical')}
                className={`px-3 py-1 rounded-md font-bold transition-all ${
                  selectedView === 'physical'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Physical Photo
              </button>
            </div>
          </div>

          {/* Card Presentation Frame */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-xl bg-slate-900 group">
            <img 
              src={cardImage} 
              alt="A. Satish Kumar - Insurance Advisor Official Visiting Card" 
              className="w-full h-auto object-contain max-h-[360px] mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Identity Proof</span>
            </div>
          </div>

          {/* Details from Card */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
              Verified Information On Visiting Card
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase">Cell / WhatsApp</span>
                  <a href={`tel:${ADVISOR_CONFIG.phone}`} className="font-extrabold text-slate-900 hover:text-blue-700 text-sm">
                    {ADVISOR_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase">Official Email</span>
                  <a href={`mailto:${ADVISOR_CONFIG.email}`} className="font-bold text-slate-900 hover:text-blue-700 break-all">
                    {ADVISOR_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs sm:col-span-2">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase">Vijayawada Address</span>
                  <p className="font-semibold text-slate-800">
                    {ADVISOR_CONFIG.officeAddress}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Res: {ADVISOR_CONFIG.residenceAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Organizations Represented */}
            <div className="pt-2 border-t border-slate-200">
              <span className="block text-[10px] text-slate-500 font-bold uppercase mb-1.5">
                Authorized Insurance Agencies
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ADVISOR_CONFIG.companies.map((c) => (
                  <span key={c} className="px-2 py-1 rounded-md text-[11px] font-bold bg-white text-slate-800 border border-slate-200 shadow-2xs">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <a
              href={`tel:${ADVISOR_CONFIG.phone}`}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-md transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>Call {ADVISOR_CONFIG.phone}</span>
            </a>

            <a
              href={ADVISOR_CONFIG.whatsappUrl("Hello Sateesh Kumar garu, I viewed your visiting card on A.S.K's smart lic insurance website and would like to get LIC policy details.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              href={cardImage}
              download="A_Satish_Kumar_Visiting_Card.jpg"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-all"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span>Save Card</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
