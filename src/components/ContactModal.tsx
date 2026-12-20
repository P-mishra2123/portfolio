import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { CoffeeHeartIcon } from './CoffeeHeartIcon';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL_DOMAINS = ['gmail.com', 'outlook.com', 'yahoo.com', 'icloud.com'];

const MESSAGE_SUGGESTIONS = [
  {
    label: 'Hiring · SDET / QA',
    text: 'Hi Prajwal, we have an SDET / QA Automation opportunity that matches your background. Would love to connect!',
  },
  {
    label: 'Automation Project',
    text: 'Hi Prajwal, I would like to discuss a test automation / framework project with you.',
  },
  {
    label: 'Quick Coffee Chat',
    text: 'Hi Prajwal, came across your portfolio and would love to connect for a quick chat!',
  },
];

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'sheet' | 'mailto'>('mailto');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const emailSuggestions = useMemo(() => {
    const trimmed = email.trim();
    if (!trimmed) return [];
    const atIndex = trimmed.indexOf('@');
    if (atIndex === -1) {
      // Suggest full addresses as soon as user starts typing local part
      return EMAIL_DOMAINS.map((d) => `${trimmed}@${d}`);
    }
    const local = trimmed.slice(0, atIndex);
    const domainPart = trimmed.slice(atIndex + 1).toLowerCase();
    if (!local) return [];
    return EMAIL_DOMAINS.filter(
      (d) => d.startsWith(domainPart) && d !== domainPart
    ).map((d) => `${local}@${d}`);
  }, [email]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
      source: window.location.href,
    };

    if (PROFILE.contactSheetUrl) {
      setSubmitting(true);
      try {
        await fetch(PROFILE.contactSheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        setSubmittedMode('sheet');
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setName('');
          setEmail('');
          setMessage('');
          onClose();
        }, 1800);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Fallback when Google Sheet Web App URL is not yet configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Hi Prajwal,\n\n${payload.message}\n\nBest regards,\n${payload.name}\n${payload.email}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
    setSubmittedMode('mailto');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="hero-heading font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl mb-2">
              Let&rsquo;s Talk
            </h3>
            <p className="text-[#D7E2EA]/70 font-light text-sm sm:text-base mb-5 flex items-center gap-2">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              {PROFILE.location} · Open to SDET &amp; QA Automation roles
            </p>

            {/* Input fields & Send Inquiry ABOVE */}
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-6 text-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA]">
                  <Check className="h-6 w-6" />
                </div>
                <p className="text-lg font-medium uppercase tracking-wide">
                  {submittedMode === 'sheet' ? 'Details saved!' : 'Draft opened!'}
                </p>
                <p className="text-sm text-[#D7E2EA]/60 font-light">
                  {submittedMode === 'sheet'
                    ? 'Thanks! Prajwal has received your inquiry.'
                    : `Your email client is pre-filled for ${PROFILE.email}.`}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-transparent px-4 py-3 text-sm sm:text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none transition-colors"
                />

                <div className="flex flex-col gap-1.5">
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-transparent px-4 py-3 text-sm sm:text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none transition-colors"
                  />
                  {emailSuggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 px-1">
                      {emailSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => setEmail(suggestion)}
                          className="rounded-full border border-[#B600A8]/45 bg-[#B600A8]/10 px-2.5 py-0.5 text-[11px] text-[#E8C5E5] hover:bg-[#B600A8]/25 transition-colors cursor-pointer"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick message templates */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 px-1 text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                    <Sparkles className="h-3 w-3 text-[#B600A8]" />
                    <span>Quick fill</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MESSAGE_SUGGESTIONS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setMessage(item.text)}
                        className="rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#D7E2EA]/80 hover:border-[#B600A8]/60 hover:bg-[#B600A8]/15 hover:text-white transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  name="message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role, team, or automation challenge..."
                  className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-transparent px-4 py-3 text-sm sm:text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none transition-colors resize-none"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-sm transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] mt-1 disabled:opacity-70"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Prajwal's direct contact details BELOW */}
            <div className="mt-6 pt-5 border-t border-[#D7E2EA]/15 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5">
                <a
                  href={PROFILE.emailHref}
                  className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity"
                >
                  <Mail className="h-4 w-4 text-[#D7E2EA]/70 flex-shrink-0" />
                  <span className="text-sm font-normal truncate">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[11px] uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors flex-shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity"
                >
                  <Phone className="h-4 w-4 text-[#D7E2EA]/70 flex-shrink-0" />
                  <span className="text-sm font-normal truncate">
                    {PROFILE.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[11px] uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors flex-shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5 text-sm hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5 text-sm hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4" /> GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            onClick={onClose}
            className="text-[11px] font-light tracking-wide text-[#D7E2EA]/55 hover:text-[#D7E2EA]/85 transition-colors flex flex-wrap items-center justify-center text-center gap-1.5 cursor-pointer px-4"
          >
            <span>You can skip this step for a min, I don&rsquo;t mind</span>
            <CoffeeHeartIcon className="w-7 h-7 -my-1.5" />
            <kbd className="ml-1 rounded border border-[#D7E2EA]/25 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#D7E2EA]/65">
              Esc
            </kbd>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
