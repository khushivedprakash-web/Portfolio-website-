import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Mail, Loader2, ExternalLink } from 'lucide-react';
import { personalInfo, servicesData, portfolioImages } from '../data/portfolioData';
import {
  ENQUIRY_RECIPIENT_EMAIL,
  buildGmailComposeUrl,
  buildMailtoUrl,
  sendEnquiryToGmail,
} from '../utils/sendEnquiry';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
}

const DEFAULT_SERVICE = 'WordPress Website Design';

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, presetService }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: presetService || DEFAULT_SERVICE,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    if (presetService) {
      setFormState((prev) => ({ ...prev, service: presetService }));
    } else {
      setFormState((prev) => ({ ...prev, service: DEFAULT_SERVICE }));
    }
  }, [presetService, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const extraPresetOption =
    formState.service &&
    !servicesData.some((s) => s.title === formState.service) &&
    formState.service !== 'Best Digital Marketing Services for Dentists - Brandnex Technologies' &&
    formState.service !== 'General Consultation'
      ? formState.service
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim() || isSending) return;

    setIsSending(true);
    setSendError(null);

    const payload = {
      ...formState,
      source: 'Quick Connect Modal',
    };

    const result = await sendEnquiryToGmail(payload);
    if (!result.autoSent) {
      setSendError(
        result.errorMessage ||
          `Could not auto-dispatch right now. Use Gmail or your email app below to send directly to ${ENQUIRY_RECIPIENT_EMAIL}.`
      );
      window.location.href = buildMailtoUrl(payload);
    }

    setSubmitted(true);
    setIsSending(false);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSendError(null);
    setFormState({
      name: '',
      email: '',
      service: presetService || DEFAULT_SERVICE,
      message: '',
    });
    onClose();
  };

  return (
    <div
      id="connect-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="connect-modal-container"
        className="relative w-full max-w-lg rounded-3xl bg-[#092B2B] border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/80 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-connect-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
          aria-label="Close connect modal"
          title="Close (Esc)"
        >
          <X className="w-5 h-5 transition-colors" />
        </button>

        <div className="flex items-center gap-3.5 mb-6 pr-16">
          <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-[#D7FF4F] via-[#063C38] to-[#092B2B] shrink-0 shadow-md shadow-black/50">
            <img
              src={portfolioImages.avatar}
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top rounded-full"
            />
          </div>
          <div>
            <span className="text-xs font-bold text-[#D7FF4F] uppercase tracking-widest block">
              Direct To Gmail
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              Connect with Khushi
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-[#050B0D] border border-[#D7FF4F]/40 text-center">
            <div className="w-12 h-12 rounded-full bg-[#D7FF4F]/15 text-[#D7FF4F] mx-auto flex items-center justify-center mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-1">Enquiry Routed to Gmail</h4>
            <p className="text-xs text-[#A6ADAD] mb-3">
              Thank you {formState.name}! Your enquiry for{' '}
              <span className="text-white font-semibold">{formState.service}</span> is addressed to{' '}
              <span className="text-[#D7FF4F] font-semibold">{ENQUIRY_RECIPIENT_EMAIL}</span>. Khushi will reply to{' '}
              <span className="text-white font-semibold">{formState.email}</span> shortly.
            </p>
            {sendError && (
              <p className="text-[11px] text-amber-300 mb-3">{sendError}</p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={buildGmailComposeUrl({ ...formState, source: 'Quick Connect Modal' })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#092B2B] hover:bg-[#063C38] text-white border border-white/25 hover:border-[#D7FF4F] flex items-center gap-1.5 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#D7FF4F]" />
                <span>Open in Gmail</span>
              </a>
              <a
                href={buildMailtoUrl({ ...formState, source: 'Quick Connect Modal' })}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#092B2B] hover:bg-[#063C38] text-white border border-white/25 hover:border-[#D7FF4F] flex items-center gap-1.5 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#D7FF4F]" />
                <span>Email App</span>
              </a>
              <button
                type="button"
                id="close-contact-success-btn"
                onClick={resetAndClose}
                className="px-6 py-2 rounded-full text-xs font-bold bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] flex items-center justify-center gap-2 active:scale-95 cursor-pointer shadow-lg transition-all"
              >
                <X className="w-4 h-4" />
                <span>Close Screen</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none text-white placeholder-[#A6ADAD]/60 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none text-white placeholder-[#A6ADAD]/60 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-1.5">
                Service You Are Interested In
              </label>
              <select
                value={formState.service}
                onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none text-white text-sm"
              >
                {extraPresetOption && (
                  <option value={extraPresetOption}>{extraPresetOption}</option>
                )}
                <option value="Best Digital Marketing Services for Dentists - Brandnex Technologies">
                  Best Digital Marketing Services for Dentists - Brandnex Technologies
                </option>
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value="General Consultation">General Consultation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white uppercase tracking-wider mb-1.5">
                Project Scope or Message *
              </label>
              <textarea
                rows={3}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Give a brief summary of your project..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none text-white placeholder-[#A6ADAD]/60 text-sm resize-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                id="btn-close-contact-modal-bottom"
                onClick={onClose}
                className="w-1/3 py-3.5 rounded-xl font-semibold text-white text-sm bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <X className="w-4 h-4 text-[#D7FF4F]" />
                <span>Close</span>
              </button>
              <button
                type="submit"
                disabled={isSending}
                className="w-2/3 py-3.5 rounded-xl font-bold text-[#050B0D] text-sm bg-[#D7FF4F] hover:bg-[#c5f035] disabled:opacity-60 shadow-lg shadow-black/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending to Gmail...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-3 border-t border-[#063C38] flex flex-wrap items-center justify-center gap-3 text-xs text-[#A6ADAD]">
              <a
                href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#D7FF4F]" />
                <span>Sent directly to {ENQUIRY_RECIPIENT_EMAIL}</span>
              </a>
              <span className="text-[#D7FF4F]">•</span>
              <a
                href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}?subject=${encodeURIComponent('Quick Portfolio Enquiry')}`}
                className="flex items-center gap-1 hover:text-white text-[#D7FF4F] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Direct Email</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
