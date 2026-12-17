import React, { useState } from 'react';
import { CallbackRequest } from '../types/insurance';
import { X, Phone, MessageCircle, CheckCircle2, Clock, Calendar, User, ShieldCheck } from 'lucide-react';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPolicy?: string;
  onRequestSubmitted: (request: CallbackRequest) => void;
}

export const CallbackModal: React.FC<CallbackModalProps> = ({
  isOpen,
  onClose,
  defaultPolicy,
  onRequestSubmitted
}) => {
  const contactNumber = '9394849674';

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [city, setCity] = useState('');
  const [preferredTime, setPreferredTime] = useState('Immediate / Next 15 Mins');
  const [policyInterestedIn, setPolicyInterestedIn] = useState(defaultPolicy || 'Jeevan Labh - 736');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phoneNumber) return;

    const request: CallbackRequest = {
      id: 'req_' + Date.now(),
      fullName,
      phoneNumber,
      city,
      preferredTime,
      policyInterestedIn,
      notes,
      createdAt: new Date().toISOString()
    };

    onRequestSubmitted(request);
    setIsSuccess(true);
  };

  const prefilledWhatsappMsg = encodeURIComponent(
    `Hello A.S.K's smart lic insurance (9394849674), my name is ${fullName || 'Client'}. I would like to request a callback regarding ${policyInterestedIn}. Please contact me.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Advisor Desk</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">Book Free Insurance Consultation</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Consultation Request Received!</h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Thank you <strong className="text-slate-900">{fullName}</strong>! Senior Insurance Advisor A.S.K will call you at <strong className="text-slate-900">{phoneNumber}</strong> during {preferredTime}.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs">
                <p className="font-bold text-slate-900">Immediate Action Required?</p>
                <p className="text-slate-600">
                  You do not have to wait—call advisor directly right now or message on WhatsApp:
                </p>
                <div className="flex gap-2 pt-2">
                  <a
                    href={`tel:${contactNumber}`}
                    className="flex-1 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-center flex items-center justify-center gap-1 text-xs"
                  >
                    <Phone className="w-3.5 h-3.5 fill-slate-950" />
                    <span>Call {contactNumber}</span>
                  </a>
                  <a
                    href={`https://wa.me/91${contactNumber}?text=${prefilledWhatsappMsg}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center flex items-center justify-center gap-1 text-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-center justify-between">
                <div>
                  <span className="font-bold block">Certified Advisor Direct Line:</span>
                  <span className="text-slate-700">Call / WhatsApp: <strong>{contactNumber}</strong></span>
                </div>
                <a
                  href={`tel:${contactNumber}`}
                  className="px-2.5 py-1 rounded-md bg-amber-400 font-bold text-[11px] text-slate-950 hover:bg-amber-300 transition-colors"
                >
                  Dial Now
                </a>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Hyderabad, Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Policy of Interest
                </label>
                <input
                  type="text"
                  value={policyInterestedIn}
                  onChange={(e) => setPolicyInterestedIn(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Callback Time
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white"
                >
                  <option>Immediate / Next 15 Mins</option>
                  <option>Today Evening (5 PM - 8 PM)</option>
                  <option>Tomorrow Morning (9 AM - 12 PM)</option>
                  <option>Weekend Afternoon</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Specific Questions or Budget Note (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g., Looking for guaranteed return plan with ₹50,000 yearly investment..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all active:scale-[0.99]"
                >
                  Confirm Callback Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
