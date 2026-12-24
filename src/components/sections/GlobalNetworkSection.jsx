import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building,
  CheckCircle2,
  Globe2,
  Handshake,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { PRODUCT_CATEGORIES, TRADE_CORRIDORS } from '../../data/tradeData.js';
import { submitPartnerApplication } from '../../services/api.js';

/**
 * Section 13: Global Buyers & Suppliers
 * International buyer & supplier corridors, partnership opportunities,
 * tabbed Buyer / Supplier enquiry form, and Partner CTAs.
 */
export default function GlobalNetworkSection({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState('buyer');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  async function handlePartnerSubmit(e) {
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
    const res = await submitPartnerApplication({
      role: activeTab,
      contactName: fd.get('contactName'),
      company: fd.get('company'),
      email: fd.get('email'),
      region: fd.get('region'),
      categories: fd.get('categories'),
      details: fd.get('details'),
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
      id="global-network"
      aria-labelledby="global-network-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Regional Corridors & Partnership Opportunities */}
          <Reveal variant="fade-left" className="lg:col-span-6 space-y-8">
            <SectionHeading
              id="global-network-heading"
              eyebrow="Global Network"
              title="Global Buyers & Suppliers"
              description="Neon bridges commercial demand and verified export capacity across key international trade corridors. Whether you import for distribution or manufacture for global buyers, connect directly with our onboarding desk."
            />

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-neon-cyan" aria-hidden="true" />
                Active Corridor Focus Areas
              </h3>
              <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-surface-slate/60 overflow-hidden" role="list">
                {TRADE_CORRIDORS.map((corridor) => (
                  <li key={corridor.region} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5">
                    <span className="font-display text-sm font-bold text-navy-900 sm:w-44 shrink-0">
                      {corridor.region}
                    </span>
                    <span className="text-sm text-slate-600 leading-snug">{corridor.focus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('partner', { role: 'buyer' })}
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
              >
                <Handshake className="w-4 h-4" aria-hidden="true" />
                Register as Buyer
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('partner', { role: 'supplier' })}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:border-navy-900 transition cursor-pointer"
              >
                <Building className="w-4 h-4" aria-hidden="true" />
                Register as Supplier
              </button>
            </div>
          </Reveal>

          {/* Right: Dedicated Buyer / Supplier Enquiry Form */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-surface-slate p-6 sm:p-8 shadow-sm">
              <div
                role="tablist"
                aria-label="Network enquiry type"
                className="grid grid-cols-2 rounded-xl bg-slate-200/80 p-1 gap-1 mb-6"
              >
                <button
                  role="tab"
                  id="tab-buyer-form"
                  type="button"
                  aria-selected={activeTab === 'buyer'}
                  aria-controls="partner-enquiry-panel"
                  onClick={() => {
                    setActiveTab('buyer');
                    setResult(null);
                    setErrorMsg('');
                  }}
                  className={`rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
                    activeTab === 'buyer'
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-navy-900'
                  }`}
                >
                  Buyer Enquiry
                </button>
                <button
                  role="tab"
                  id="tab-supplier-form"
                  type="button"
                  aria-selected={activeTab === 'supplier'}
                  aria-controls="partner-enquiry-panel"
                  onClick={() => {
                    setActiveTab('supplier');
                    setResult(null);
                    setErrorMsg('');
                  }}
                  className={`rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
                    activeTab === 'supplier'
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-navy-900'
                  }`}
                >
                  Supplier Enquiry
                </button>
              </div>

              <div
                key={activeTab}
                id="partner-enquiry-panel"
                role="tabpanel"
                aria-labelledby={activeTab === 'buyer' ? 'tab-buyer-form' : 'tab-supplier-form'}
                className="animate-panel-swap"
              >
                <h3 className="text-lg font-bold text-navy-900">
                  {activeTab === 'buyer'
                    ? 'International Buyer Onboarding'
                    : 'Supplier & Exporter Registration'}
                </h3>
                <p className="mt-1 text-sm text-slate-600 mb-5">
                  {activeTab === 'buyer'
                    ? 'Share target product lines, destination markets, and typical order volumes.'
                    : 'Submit company details, export categories, and production capacity overview.'}
                </p>

                {result ? (
                  <div role="status" aria-live="polite" className="rounded-xl bg-white border border-slate-200 p-6 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-neon-cyan mx-auto" aria-hidden="true" />
                    <p className="text-base font-bold text-navy-900">Application Submitted</p>
                    <p className="text-sm text-slate-600">{result.message}</p>
                    <p className="inline-block rounded bg-slate-100 px-3 py-1 font-mono text-xs text-navy-900 border border-slate-200">
                      Reference: <strong className="text-neon-cyan">{result.referenceId}</strong>
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => setResult(null)}
                        className="mt-2 text-xs font-semibold text-neon-cyan hover:underline cursor-pointer"
                      >
                        Submit another application
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} noValidate className="space-y-4">
                    <div className="visually-hidden" aria-hidden="true">
                      <label htmlFor="net-website">Website</label>
                      <input id="net-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="net-name" className="block text-xs font-semibold text-slate-700 mb-1">
                          Contact Name <span className="text-red-700" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="net-name"
                          name="contactName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Full name"
                          className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                        />
                        <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Required field.
                        </span>
                      </div>

                      <div>
                        <label htmlFor="net-company" className="block text-xs font-semibold text-slate-700 mb-1">
                          Company Name <span className="text-red-700" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="net-company"
                          name="company"
                          type="text"
                          required
                          autoComplete="organization"
                          placeholder="Registered business name"
                          className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                        />
                        <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Required field.
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="net-email" className="block text-xs font-semibold text-slate-700 mb-1">
                          Business Email <span className="text-red-700" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="net-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck="false"
                          placeholder="contact@company.com"
                          className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                        />
                        <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Enter a valid email.
                        </span>
                      </div>

                      <div>
                        <label htmlFor="net-region" className="block text-xs font-semibold text-slate-700 mb-1">
                          Primary Region
                        </label>
                        <select
                          id="net-region"
                          name="region"
                          defaultValue="Asia-Pacific"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                        >
                          {TRADE_CORRIDORS.map((c) => (
                            <option key={c.region} value={c.region}>
                              {c.region}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="net-categories" className="block text-xs font-semibold text-slate-700 mb-1">
                        Primary Product Category
                      </label>
                      <select
                        id="net-categories"
                        name="categories"
                        defaultValue={PRODUCT_CATEGORIES[0].name}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                      >
                        {PRODUCT_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                        <option value="Multiple Categories">Multiple Categories</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="net-details" className="block text-xs font-semibold text-slate-700 mb-1">
                        {activeTab === 'buyer' ? 'Sourcing Brief' : 'Export Capabilities & Products'}
                      </label>
                      <textarea
                        id="net-details"
                        name="details"
                        rows={3}
                        placeholder={
                          activeTab === 'buyer'
                            ? 'Share products you wish to import, preferred Incoterms, and target delivery windows...'
                            : 'Outline manufactured/exported products, MOQs, lead times, and export experience...'
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neon-cyan transition disabled:opacity-60 cursor-pointer"
                    >
                      {submitting
                        ? 'Submitting…'
                        : activeTab === 'buyer'
                        ? 'Submit Buyer Enquiry'
                        : 'Submit Supplier Enquiry'}
                      {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
