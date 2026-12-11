import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Mail, Loader2 } from 'lucide-react';
import { personalInfo, servicesData, portfolioImages } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, presetService }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: presetService || 'WordPress Website Design',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    if (presetService) {
      setFormState((prev) => ({ ...prev, service: presetService }));
    }
  }, [presetService]);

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

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry: ${formState.service} — ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\n\nMessage:\n${formState.message}`
    );
    return `mailto:khushivedprakash@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message || isSending) return;

    setIsSending(true);
    setSendError(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/khushivedprakash@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          service: formState.service,
          message: formState.message,
          _subject: `New Portfolio Inquiry: ${formState.service} from ${formState.name}`,
          _replyto: formState.email,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send automatically');
      }

      setSubmitted(true);
    } catch {
      setSendError('Could not auto-dispatch right now. Opening your email app to send directly to khushivedprakash@gmail.com.');
      window.location.href = buildMailtoUrl();
      setSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      id="connect-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="connect-modal-container"
        className="relative w-full max-w-lg rounded-3xl bg-[#14062a] border border-purple-700/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prominent Cross Button to leave current screen */}
        <button
          id="close-connect-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
          aria-label="Close connect modal"
          title="Close (Esc)"
        >
          <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
        </button>

        <div className="flex items-center gap-3.5 mb-6 pr-16">
          <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 shrink-0 shadow-md shadow-purple-950">
            <img
              src={portfolioImages.avatar}
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top rounded-full"
            />
          </div>
          <div>
            <span className="text-xs font-bold text-pink-400 uppercase tracking-widest block">
              Let's Collaborate
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              Connect with Khushi
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-950 to-pink-950 border border-pink-500/40 text-center">
            <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 mx-auto flex items-center justify-center mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-1">Inquiry Sent to Gmail!</h4>
            <p className="text-xs text-neutral-300 mb-3">
              Thank you {formState.name}! Your inquiry has been forwarded to <span className="text-pink-300 font-semibold">khushivedprakash@gmail.com</span>. Khushi will reply to <span className="text-white font-semibold">{formState.email}</span> shortly.
            </p>
            {sendError && (
              <p className="text-[11px] text-amber-300 mb-3">{sendError}</p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={buildMailtoUrl()}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-purple-900/80 hover:bg-purple-800 text-purple-100 border border-purple-700/60 flex items-center gap-1.5 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-pink-300" />
                <span>Send via Gmail App</span>
              </a>
              <button
                type="button"
                id="close-contact-success-btn"
                onClick={() => {
                  setSubmitted(false);
                  setSendError(null);
                  setFormState({ name: '', email: '', service: presetService || 'WordPress Website Design', message: '' });
                  onClose();
                }}
                className="px-6 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-pink-600 to-purple-600 text-white flex items-center justify-center gap-2 active:scale-95 cursor-pointer shadow-lg hover:from-pink-500 hover:to-purple-500 transition-all"
              >
                <X className="w-4 h-4" />
                <span>Close Screen</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-purple-200 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-purple-950/50 border border-purple-800/60 focus:border-pink-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-200 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 rounded-xl bg-purple-950/50 border border-purple-800/60 focus:border-pink-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-200 uppercase tracking-wider mb-1.5">
                Service You Are Interested In
              </label>
              <select
                value={formState.service}
                onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#1b0a36] border border-purple-800/60 focus:border-pink-500 focus:outline-none text-white text-sm"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value="General Consultation">General Consultation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-200 uppercase tracking-wider mb-1.5">
                Project Scope or Message *
              </label>
              <textarea
                rows={3}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Give a brief summary of your project..."
                className="w-full px-4 py-2.5 rounded-xl bg-purple-950/50 border border-purple-800/60 focus:border-pink-500 focus:outline-none text-white text-sm resize-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                id="btn-close-contact-modal-bottom"
                onClick={onClose}
                className="w-1/3 py-3.5 rounded-xl font-semibold text-purple-200 hover:text-white text-sm bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <X className="w-4 h-4 text-pink-400" />
                <span>Close</span>
              </button>
              <button
                type="submit"
                disabled={isSending}
                className="w-2/3 py-3.5 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 disabled:opacity-60 shadow-lg shadow-pink-900/50 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending to Gmail...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-3 border-t border-purple-900/40 flex items-center justify-center gap-4 text-xs text-purple-300">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-pink-400" />
                <span>{personalInfo.email}</span>
              </a>
              <span>•</span>
              <a
                href="https://wa.me/?text=Hi%20Khushi,%20I%20saw%20your%20portfolio%20and%20want%20to%20collaborate!"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-emerald-300 text-emerald-400 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
