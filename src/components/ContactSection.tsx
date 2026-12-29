import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Youtube, Instagram, Facebook, Linkedin, X, Loader2, ExternalLink } from 'lucide-react';
import { personalInfo, servicesData } from '../data/portfolioData';
import {
  ENQUIRY_RECIPIENT_EMAIL,
  buildGmailComposeUrl,
  buildMailtoUrl,
  sendEnquiryToGmail,
} from '../utils/sendEnquiry';

interface ContactSectionProps {
  presetService?: string;
}

const DEFAULT_SERVICE = 'WordPress Website Design';

export const ContactSection: React.FC<ContactSectionProps> = ({ presetService }) => {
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
    }
  }, [presetService]);

  const extraPresetOption =
    formState.service &&
    !servicesData.some((s) => s.title === formState.service) &&
    formState.service !== 'Best Digital Marketing Services for Dentists - Brandnex Technologies' &&
    formState.service !== 'Custom Project Consultation'
      ? formState.service
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim() || isSending) return;

    setIsSending(true);
    setSendError(null);

    const payload = {
      ...formState,
      source: 'Footer Contact Section',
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

  const resetForm = () => {
    setSubmitted(false);
    setSendError(null);
    setFormState({
      name: '',
      email: '',
      service: presetService || DEFAULT_SERVICE,
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-b from-[#092B2B]/60 via-[#061A1B] to-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Subtle emerald glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-[#063C38]/35 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="contact-sublabel"
            className="text-sm font-extrabold tracking-widest text-[#D7FF4F] uppercase inline-block mb-3"
          >
            LET'S WORK TOGETHER
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Connect With Me
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A6ADAD]">
            Have a project in mind or need expert marketing &amp; website direction? Leave a message or reach out directly at{' '}
            <a
              href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
              className="text-[#D7FF4F] hover:text-white underline underline-offset-4 transition-colors"
            >
              {ENQUIRY_RECIPIENT_EMAIL}
            </a>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#050B0D]/90 border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/50">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Direct Contact Information
              </h3>

              <div className="space-y-6">
                {/* Email Item */}
                <a
                  href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                  id="contact-email-link"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#092B2B]/55 border border-[#063C38] hover:border-[#D7FF4F]/60 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider">
                      Email Address
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white group-hover:text-[#D7FF4F] transition-colors break-all">
                      {ENQUIRY_RECIPIENT_EMAIL}
                    </p>
                    <p className="text-xs text-[#A6ADAD] mt-0.5">
                      Every enquiry goes directly to this inbox
                    </p>
                  </div>
                </a>

                {/* Location Item */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#092B2B]/55 border border-[#063C38]">
                  <div className="w-12 h-12 rounded-xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider">
                      Base Location
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white">
                      {personalInfo.location}
                    </p>
                    <p className="text-xs text-[#A6ADAD] mt-0.5">
                      Available worldwide for remote projects
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels List */}
              <div className="pt-8 mt-8 border-t border-[#063C38]">
                <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider mb-4">
                  Follow on Social Media
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={personalInfo.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#092B2B] border border-[#063C38] text-white hover:text-[#050B0D] hover:bg-[#D7FF4F] hover:border-[#D7FF4F] flex items-center justify-center transition-all duration-200"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#092B2B] border border-[#063C38] text-white hover:text-[#050B0D] hover:bg-[#D7FF4F] hover:border-[#D7FF4F] flex items-center justify-center transition-all duration-200"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#092B2B] border border-[#063C38] text-white hover:text-[#050B0D] hover:bg-[#D7FF4F] hover:border-[#D7FF4F] flex items-center justify-center transition-all duration-200"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-[#092B2B] border border-[#063C38] text-white hover:text-[#050B0D] hover:bg-[#D7FF4F] hover:border-[#D7FF4F] flex items-center justify-center transition-all duration-200"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Send Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#050B0D]/90 border border-[#063C38] p-6 sm:p-10 shadow-2xl shadow-black/50">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Send an Enquiry
              </h3>
              <p className="text-sm text-[#A6ADAD] mb-8">
                Fill in your project specifications — all enquiries are delivered to {ENQUIRY_RECIPIENT_EMAIL}.
              </p>

              {submitted ? (
                <div
                  id="contact-form-success-banner"
                  className="relative p-8 rounded-2xl bg-gradient-to-br from-[#092B2B] to-[#063C38] border border-[#D7FF4F]/40 text-center animate-in fade-in zoom-in-95 duration-300 overflow-hidden"
                >
                  <button
                    id="close-contact-success-screen-btn"
                    onClick={resetForm}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
                    aria-label="Close success screen"
                    title="Close (Esc)"
                  >
                    <X className="w-5 h-5 transition-colors" />
                  </button>

                  <div className="w-16 h-16 rounded-full bg-[#D7FF4F]/15 text-[#D7FF4F] mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    Thank You, {formState.name}!
                  </h4>
                  <p className="text-sm text-[#A6ADAD] max-w-md mx-auto mb-4">
                    Your enquiry for <strong className="text-white">{formState.service}</strong> has been sent to{' '}
                    <span className="text-[#D7FF4F] font-semibold">{ENQUIRY_RECIPIENT_EMAIL}</span>. Khushi will respond to{' '}
                    <span className="text-white underline">{formState.email}</span> shortly.
                  </p>
                  {sendError && (
                    <p className="text-xs text-amber-300 max-w-md mx-auto mb-4">{sendError}</p>
                  )}
                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildGmailComposeUrl({ ...formState, source: 'Footer Contact Section' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#050B0D] hover:bg-[#092B2B] border border-white/25 hover:border-[#D7FF4F] transition-all flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4 text-[#D7FF4F]" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={buildMailtoUrl({ ...formState, source: 'Footer Contact Section' })}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#050B0D] hover:bg-[#092B2B] border border-white/25 hover:border-[#D7FF4F] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Mail className="w-4 h-4 text-[#D7FF4F]" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] transition-colors cursor-pointer active:scale-95 shadow-lg"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name-input" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name-input"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#092B2B]/50 border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none focus:ring-1 focus:ring-[#D7FF4F] text-white placeholder-[#A6ADAD]/60 text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email-input" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#092B2B]/50 border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none focus:ring-1 focus:ring-[#D7FF4F] text-white placeholder-[#A6ADAD]/60 text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service-select" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                      Service of Interest
                    </label>
                    <select
                      id="contact-service-select"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#092B2B] border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none focus:ring-1 focus:ring-[#D7FF4F] text-white text-sm transition-colors"
                    >
                      {extraPresetOption && (
                        <option value={extraPresetOption}>{extraPresetOption}</option>
                      )}
                      <option value="Best Digital Marketing Services for Dentists - Brandnex Technologies">
                        Best Digital Marketing Services for Dentists - Brandnex Technologies
                      </option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Custom Project Consultation">Custom Project Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message-input" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                      Project Details &amp; Goals *
                    </label>
                    <textarea
                      id="contact-message-input"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Describe what you are looking to accomplish, your timeline, or any specific requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-[#092B2B]/50 border border-[#063C38] focus:border-[#D7FF4F] focus:outline-none focus:ring-1 focus:ring-[#D7FF4F] text-white placeholder-[#A6ADAD]/60 text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSending}
                    className="w-full py-4 rounded-xl font-bold text-[#050B0D] text-base bg-[#D7FF4F] hover:bg-[#c5f035] disabled:opacity-60 shadow-xl shadow-black/50 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending to Gmail...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Enquiry to {ENQUIRY_RECIPIENT_EMAIL}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-[#063C38] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6ADAD]">
          <p>© {new Date().getFullYear()} Khushi Ved Prakash. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Designed for Modern Digital Brands</span>
            <span className="text-[#D7FF4F]">•</span>
            <span>Lady Shri Ram College DU</span>
          </p>
        </div>

      </div>
    </section>
  );
};
