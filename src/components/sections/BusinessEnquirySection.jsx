import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, PRODUCT_CATEGORIES } from '../../data/tradeData.js';
import Reveal from '../ui/Reveal.jsx';
import { submitTradeEnquiry } from '../../services/api.js';

/**
 * Section 16: Global Business Enquiry & Call to Action
 * Headline: "Ready to Start Your Global Trade Journey?"
 * CTAs: Request a Quote, Become a Partner, Submit Import/Export Enquiry
 * Full accessible Contact & Trade Enquiry Form.
 */
export default function BusinessEnquirySection({ onOpenModal }) {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    setSubmitting(true);
    const res = await submitTradeEnquiry({
      fullName: fd.get('fullName'),
      company: fd.get('company'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      tradeType: fd.get('tradeType'),
      productCategory: fd.get('productCategory'),
      origin: fd.get('origin'),
      destination: fd.get('destination'),
      message: fd.get('message'),
      website: fd.get('website'),
    });
    setSubmitting(false);

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    setResult(res);
    form.reset();
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale" className="rounded-3xl bg-navy-950 text-white overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left CTA & Desk Details */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 bg-corporate-grid relative flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neon-glow">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-neon-glow" />
                Global Business Enquiry
              </p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.14]"
              >
                Ready to Start Your Global Trade Journey?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connect with our Trade Desk to request a structured quote, initiate supplier sourcing, or discuss an ongoing import/export partnership.
              </p>

              {/* Required Primary CTAs */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('quote')}
                  className="inline-flex items-center justify-between rounded-lg bg-neon-cyan px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-500 transition cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('partner', { role: 'buyer' })}
                  className="inline-flex items-center justify-between rounded-lg border border-white/25 bg-white/8 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition cursor-pointer"
                >
                  <span>Become a Partner</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </button>
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-between rounded-lg border border-white/15 bg-navy-900/80 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-white transition"
                >
                  <span>Submit Import/Export Enquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Direct Desk Contact Details */}
            <address className="not-italic space-y-3 pt-6 border-t border-white/15 text-sm text-slate-300">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {BRAND.deskLabel}
              </p>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white transition">
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <span>{BRAND.hours}</span>
              </div>
            </address>
          </div>

          {/* Right Full Contact & Import/Export Enquiry Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-8 sm:p-10 lg:p-12">
            <h3 className="text-xl font-bold text-navy-900">Import / Export Contact Form</h3>
            <p className="mt-1.5 text-sm text-slate-600 mb-6">
              Required fields are marked with <span className="text-red-700 font-semibold">*</span>.
            </p>

            {result ? (
              <div role="status" aria-live="polite" className="animate-panel-swap rounded-2xl border border-cyan-200 bg-cyan-50/50 p-8 text-center space-y-4">
                <div className="mx-auto w-14 h-14 rounded-full bg-white border border-cyan-200 flex items-center justify-center text-neon-cyan">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-bold text-navy-900">Enquiry Received</h4>
                <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
                  {result.message}
                </p>
                <p className="inline-block rounded-lg bg-white border border-slate-200 px-4 py-2 font-mono text-xs text-navy-900">
                  Reference ID: <strong className="text-neon-cyan">{result.referenceId}</strong>
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="mt-2 text-sm font-semibold text-neon-cyan hover:underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} noValidate aria-label="Import and Export Enquiry Form" className="space-y-4">
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1">
                      Full Name <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                    <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Please enter your full name.
                    </span>
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium text-slate-800 mb-1">
                      Company Name <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="Company or entity"
                      className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                    <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Please enter your company name.
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1">
                      Business Email <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck="false"
                      placeholder="name@company.com"
                      className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                    <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Enter a valid business email address.
                    </span>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800 mb-1">
                      Phone Number (optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+00 000 000 0000"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-tradeType" className="block text-sm font-medium text-slate-800 mb-1">
                      Enquiry Type
                    </label>
                    <select
                      id="contact-tradeType"
                      name="tradeType"
                      defaultValue="Export Enquiry"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    >
                      <option>Export Enquiry</option>
                      <option>Import Enquiry</option>
                      <option>Request a Quote</option>
                      <option>Global Procurement &amp; Sourcing</option>
                      <option>Customs &amp; Compliance Support</option>
                      <option>Warehousing &amp; Distribution</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-category" className="block text-sm font-medium text-slate-800 mb-1">
                      Product Category
                    </label>
                    <select
                      id="contact-category"
                      name="productCategory"
                      defaultValue={PRODUCT_CATEGORIES[0].name}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="Multiple / Other">Multiple / Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-origin" className="block text-sm font-medium text-slate-800 mb-1">
                      Origin Market / Port
                    </label>
                    <input
                      id="contact-origin"
                      name="origin"
                      type="text"
                      placeholder="Origin country or port"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-destination" className="block text-sm font-medium text-slate-800 mb-1">
                      Destination Market / Port
                    </label>
                    <input
                      id="contact-destination"
                      name="destination"
                      type="text"
                      placeholder="Destination country or port"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[46px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1">
                    Enquiry Details <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder="Share product description, estimated volume, preferred shipping mode, Incoterms, or documentation requirements..."
                    className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                  />
                  <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Please include at least a brief description of your enquiry.
                  </span>
                </div>

                {errorMsg && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-neon-cyan transition disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Submitting Enquiry…' : 'Submit Global Trade Enquiry'}
                  {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
