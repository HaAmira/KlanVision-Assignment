import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import {
  submitPartnerApplication,
  submitPartnerFeedback,
  submitTradeEnquiry,
} from '../../services/api.js';
import { PRODUCT_CATEGORIES } from '../../data/tradeData.js';

const MODAL_META = {
  quote: {
    eyebrow: 'Commercial Desk',
    title: 'Request a Trade Quotation',
    subtitle: 'Share shipment scope, product category, and destination for a structured trade review.',
    submitLabel: 'Submit Quote Request',
  },
  partner: {
    eyebrow: 'Global Network',
    title: 'Become a Neon Trade Partner',
    subtitle: 'Apply to connect with Neon as an international buyer, supplier, or logistics collaborator.',
    submitLabel: 'Submit Partnership Application',
  },
  product: {
    eyebrow: 'Product Specification Enquiry',
    title: 'Request Product Specs & Availability',
    subtitle: 'Outline required grades, volumes, packaging terms, and target destination market.',
    submitLabel: 'Send Product Enquiry',
  },
  feedback: {
    eyebrow: 'Verified Partner Feedback',
    title: 'Submit Trade Feedback',
    subtitle:
      'All submissions are reviewed for partner verification before publication. No unverified or fabricated quotes are displayed.',
    submitLabel: 'Submit for Verification',
  },
};

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

export default function EnquiryModal({ modalState, onClose }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const titleId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [partnerRole, setPartnerRole] = useState('buyer');

  const isOpen = Boolean(modalState?.open);
  const mode = modalState?.mode || 'quote';
  const defaultCategory = modalState?.category || '';
  const meta = MODAL_META[mode] || MODAL_META.quote;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setResult(null);
      setErrorMsg('');
      setSubmitting(false);
      setPartnerRole(modalState?.role || 'buyer');
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      closeTopLayer(dialog);
    }
  }, [isOpen, modalState]);

  // Progressive enhancement fallback for light-dismiss when <dialog closedby="any"> is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      if (dialog.returnValue) dialog.returnValue = '';
      dialog.removeAttribute('data-closing');
      onClose();
    };

    const handleCancel = (e) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer(dialog);
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('cancel', handleCancel);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg('');

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    setSubmitting(true);

    let response;
    if (mode === 'partner') {
      response = await submitPartnerApplication({
        role: partnerRole,
        contactName: fd.get('fullName'),
        company: fd.get('company'),
        email: fd.get('email'),
        region: fd.get('region'),
        categories: fd.get('productCategory'),
        details: fd.get('message'),
        website: fd.get('website'),
      });
    } else if (mode === 'feedback') {
      response = await submitPartnerFeedback({
        contactName: fd.get('fullName'),
        company: fd.get('company'),
        email: fd.get('email'),
        category: fd.get('feedbackCategory'),
        feedback: fd.get('message'),
        consentToPublish: fd.get('consent') === 'on',
        website: fd.get('website'),
      });
    } else {
      response = await submitTradeEnquiry({
        fullName: fd.get('fullName'),
        company: fd.get('company'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        tradeType: mode === 'product' ? 'Product Specification Enquiry' : fd.get('tradeType'),
        productCategory: fd.get('productCategory'),
        origin: fd.get('origin'),
        destination: fd.get('destination'),
        incoterm: fd.get('incoterm'),
        message: fd.get('message'),
        website: fd.get('website'),
      });
    }

    setSubmitting(false);
    if (!response.ok) {
      setErrorMsg(response.error);
      return;
    }
    setResult(response);
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="neon-dialog"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[calc(100dvh-2.5rem)] flex flex-col">
        {/* Modal Header */}
        <div className="bg-navy-900 text-white px-6 py-5 sm:px-8 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neon-glow">
              {meta.eyebrow}
            </p>
            <h1 id={titleId} className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">
              {meta.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 leading-relaxed max-w-xl">
              {meta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => closeTopLayer(dialogRef.current)}
            aria-label="Close dialog"
            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {result ? (
            <div role="status" aria-live="polite" className="text-center py-6 space-y-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-cyan-50 border border-cyan-200 flex items-center justify-center text-neon-cyan">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-navy-900">Submission Received</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {result.message}
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-100 border border-slate-200 px-4 py-2 text-xs font-mono font-medium text-navy-900">
                <span>Reference ID:</span>
                <strong className="text-neon-cyan">{result.referenceId}</strong>
              </div>
              {result.mode === 'preview' && (
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Demo note: Start the Express API via <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">npm run dev:full</code> to persist records server-side.
                </p>
              )}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => closeTopLayer(dialogRef.current)}
                  className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition cursor-pointer"
                >
                  Return to Homepage
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot anti-spam field hidden from assistive tech */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="modal-website">Website</label>
                <input id="modal-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {mode === 'partner' && (
                <fieldset className="space-y-2">
                  <legend className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Partnership Role
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'buyer', label: 'International Buyer' },
                      { value: 'supplier', label: 'Supplier / Exporter' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium cursor-pointer transition ${
                          partnerRole === opt.value
                            ? 'border-neon-cyan bg-cyan-50/70 text-navy-900'
                            : 'border-slate-300 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="partnerRole"
                          value={opt.value}
                          checked={partnerRole === opt.value}
                          onChange={() => setPartnerRole(opt.value)}
                          className="accent-cyan-700"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-fullName" className="block text-sm font-medium text-slate-800 mb-1">
                    Full Name <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="modal-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                  />
                  <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Please enter your full name.
                  </span>
                </div>

                <div>
                  <label htmlFor="modal-company" className="block text-sm font-medium text-slate-800 mb-1">
                    Company Name <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="modal-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Organization or trading entity"
                    className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                  />
                  <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Please enter your company name.
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-email" className="block text-sm font-medium text-slate-800 mb-1">
                    Business Email <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="modal-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    placeholder="name@company.com"
                    className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                  />
                  <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Enter a valid business email address.
                  </span>
                </div>

                {mode === 'partner' ? (
                  <div>
                    <label htmlFor="modal-region" className="block text-sm font-medium text-slate-800 mb-1">
                      Primary Trade Region
                    </label>
                    <select
                      id="modal-region"
                      name="region"
                      defaultValue="Asia-Pacific"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                    >
                      <option>Asia-Pacific</option>
                      <option>Middle East &amp; Gulf</option>
                      <option>Europe</option>
                      <option>Africa</option>
                      <option>North America</option>
                      <option>Latin America</option>
                    </select>
                  </div>
                ) : mode === 'feedback' ? (
                  <div>
                    <label htmlFor="modal-feedbackCategory" className="block text-sm font-medium text-slate-800 mb-1">
                      Review Category
                    </label>
                    <select
                      id="modal-feedbackCategory"
                      name="feedbackCategory"
                      defaultValue="Documentation & Communication"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                    >
                      <option>Documentation &amp; Communication</option>
                      <option>Procurement &amp; Quality Alignment</option>
                      <option>Logistics &amp; Delivery Coordination</option>
                      <option>Customs &amp; Compliance Support</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="modal-phone" className="block text-sm font-medium text-slate-800 mb-1">
                      Phone / WhatsApp (optional)
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+00 000 000 0000"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                    />
                  </div>
                )}
              </div>

              {mode !== 'feedback' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-category" className="block text-sm font-medium text-slate-800 mb-1">
                      Product Category
                    </label>
                    <select
                      id="modal-category"
                      name="productCategory"
                      defaultValue={defaultCategory || PRODUCT_CATEGORIES[0].name}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                    >
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Multiple Categories">Multiple Categories</option>
                    </select>
                  </div>

                  {mode === 'quote' ? (
                    <div>
                      <label htmlFor="modal-tradeType" className="block text-sm font-medium text-slate-800 mb-1">
                        Enquiry Type
                      </label>
                      <select
                        id="modal-tradeType"
                        name="tradeType"
                        defaultValue="Export Enquiry"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                      >
                        <option>Export Enquiry</option>
                        <option>Import Enquiry</option>
                        <option>Freight &amp; Logistics Quote</option>
                        <option>Procurement &amp; Sourcing</option>
                        <option>Customs &amp; Documentation</option>
                      </select>
                    </div>
                  ) : mode === 'product' ? (
                    <div>
                      <label htmlFor="modal-incoterm" className="block text-sm font-medium text-slate-800 mb-1">
                        Preferred Incoterm
                      </label>
                      <select
                        id="modal-incoterm"
                        name="incoterm"
                        defaultValue="FOB"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 min-h-[44px]"
                      >
                        <option>FOB</option>
                        <option>CIF</option>
                        <option>CFR</option>
                        <option>EXW</option>
                        <option>DDP</option>
                        <option>To Be Discussed</option>
                      </select>
                    </div>
                  ) : null}
                </div>
              )}

              {(mode === 'quote' || mode === 'product') && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-origin" className="block text-sm font-medium text-slate-800 mb-1">
                      Origin Port / Country
                    </label>
                    <input
                      id="modal-origin"
                      name="origin"
                      type="text"
                      placeholder="e.g., Origin port or city"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-destination" className="block text-sm font-medium text-slate-800 mb-1">
                      Destination Port / Country
                    </label>
                    <input
                      id="modal-destination"
                      name="destination"
                      type="text"
                      placeholder="e.g., Destination port or city"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[44px]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="modal-message" className="block text-sm font-medium text-slate-800 mb-1">
                  {mode === 'feedback' ? 'Your Trade Experience' : 'Requirements & Details'}{' '}
                  <span className="text-red-700" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="modal-message"
                  name="message"
                  rows={4}
                  required
                  minLength={mode === 'feedback' ? 15 : 10}
                  placeholder={
                    mode === 'feedback'
                      ? 'Share factual feedback regarding a completed shipment or coordination engagement...'
                      : 'Describe product specifications, target volume, timeline, packaging notes, or compliance questions...'
                  }
                  className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                />
                <span className="field-error-msg items-center gap-1 mt-1 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Please provide brief details so our team can respond accurately.
                </span>
              </div>

              {mode === 'feedback' && (
                <label className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    className="mt-0.5 accent-cyan-700 w-4 h-4 shrink-0"
                  />
                  <span>
                    I confirm this feedback reflects an authentic business interaction and consent to Neon verifying my details prior to any public publication.
                  </span>
                </label>
              )}

              {errorMsg && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-neon-cyan shrink-0" aria-hidden="true" />
                  Submitted details are handled solely for trade coordination.
                </p>
                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => closeTopLayer(dialogRef.current)}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neon-cyan transition disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Submitting…' : meta.submitLabel}
                    {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
