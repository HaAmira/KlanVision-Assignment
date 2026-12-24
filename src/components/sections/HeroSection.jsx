import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Ship,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES, PRODUCT_CATEGORIES } from '../../data/tradeData.js';
import { submitTradeEnquiry } from '../../services/api.js';

/**
 * Section 2: Global Trade Hero Section
 * - Accessible scroll-snap visual slideshow carousel with Previous/Next + marker dots + live region
 * - Trade headline, company intro, export/import/logistics highlights, primary CTAs
 * - Interactive Shipment / Trade Enquiry Panel wired to the backend API
 */
export default function HeroSection({ onOpenModal }) {
  const trackRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  // Interactive Trade Enquiry Panel state
  const [tradeMode, setTradeMode] = useState('Export');
  const [submitting, setSubmitting] = useState(false);
  const [panelResult, setPanelResult] = useState(null);
  const [panelError, setPanelError] = useState('');

  const goToSlide = useCallback((index) => {
    const clamped = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[clamped];
    if (!target) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    track.scrollTo({
      left: target.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    setActiveSlide(clamped);
    setAnnouncement(`Slide ${clamped + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[clamped].eyebrow}`);
  }, []);

  // Sync active indicator on user drag/scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = null;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const width = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / width);
        if (idx >= 0 && idx < HERO_SLIDES.length && idx !== activeSlide) {
          setActiveSlide(idx);
        }
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeSlide]);

  async function handleQuickSubmit(e) {
    e.preventDefault();
    setPanelError('');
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
      tradeType: `${tradeMode} Quick Enquiry`,
      origin: fd.get('origin'),
      destination: fd.get('destination'),
      productCategory: fd.get('productCategory'),
      incoterm: fd.get('incoterm'),
      email: fd.get('email'),
      message: `Quick trade enquiry (${tradeMode}) from ${fd.get('origin')} to ${fd.get('destination')}.`,
      website: fd.get('website'),
    });
    setSubmitting(false);

    if (!res.ok) {
      setPanelError(res.error);
      return;
    }
    setPanelResult(res);
    form.reset();
  }

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Neon Global Trade Showcase"
      className="relative bg-navy-950 text-white overflow-hidden"
    >
      {/* Background Scroll-Snap Visual Carousel */}
      <div
        ref={trackRef}
        className="hero-track absolute inset-0 w-full h-full z-0"
        tabIndex={-1}
        aria-label="Trade Operations Slides"
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
            className="hero-slide relative w-full h-full"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`w-full h-full object-cover object-center ${
                index === activeSlide ? 'animate-hero-media' : ''
              }`}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
            {/* High-contrast corporate gradient scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/82 to-navy-900/45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/35"
            />
          </div>
        ))}
      </div>

      {/* Subtle architectural grid overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-corporate-grid pointer-events-none z-[1] opacity-40" />

      {/* Foreground Content + Interactive Enquiry Panel */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Headline, Value Highlights & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div key={currentSlide.id} className="space-y-6 animate-panel-swap">
              <p className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-navy-900/75 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-neon-glow backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-signal-ping absolute inline-flex h-full w-full rounded-full bg-neon-glow opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-glow" />
                </span>
                {currentSlide.eyebrow}
              </p>

              <h1 className="animate-hero-enter-delay-1 text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] text-white">
                {currentSlide.headline}
              </h1>

              <p className="animate-hero-enter-delay-2 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {currentSlide.summary}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="animate-hero-enter-delay-3 flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('quote')}
                className="group inline-flex items-center gap-2 rounded-lg bg-neon-cyan px-6 py-3.5 text-sm font-semibold text-white hover:bg-cyan-500 hover:shadow-xl hover:shadow-cyan-950/40 transition shadow-lg shadow-cyan-950/30 cursor-pointer"
              >
                Request a Trade Quote
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </button>
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/18 hover:border-white/40 backdrop-blur-sm transition"
              >
                Explore Product Portfolio
              </a>
            </div>

            {/* Export / Import / Logistics Highlights */}
            <dl key={`hl-${currentSlide.id}`} className="animate-panel-swap grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
              {currentSlide.highlights.map((item, idx) => {
                const Icon = idx === 0 ? Ship : idx === 1 ? ShieldCheck : Globe2;
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-neon-glow border border-white/10">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-sm font-semibold text-white">{item.label}</dt>
                      <dd className="text-xs text-slate-300 mt-0.5">{item.detail}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            {/* Accessible Slide Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-navy-900/70 text-white hover:bg-white/15 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-navy-900/70 text-white hover:bg-white/15 transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Choose a hero slide" className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer border ${
                        isActive
                          ? 'w-9 bg-neon-glow border-neon-glow'
                          : 'w-2.5 bg-white/30 border-white/50 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </nav>

              <span className="text-xs font-mono text-slate-300 tabular-nums">
                0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
          </div>

          {/* Right: Interactive Shipment & Trade Enquiry Panel */}
          <div className="lg:col-span-5 animate-hero-enter-delay-2">
            <div className="rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200/90 overflow-hidden">
              <div className="bg-slate-50 px-6 pt-5 pb-4 border-b border-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neon-cyan">
                  Interactive Trade Desk
                </p>
                <h2 className="mt-1 text-lg font-bold text-navy-900">
                  Quick Shipment &amp; Trade Enquiry
                </h2>

                {/* Mode Switcher */}
                <div
                  role="group"
                  aria-label="Select enquiry mode"
                  className="mt-3.5 grid grid-cols-3 rounded-lg bg-slate-200/75 p-1 gap-1"
                >
                  {['Export', 'Import', 'Freight'].map((mode) => {
                    const active = tradeMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTradeMode(mode);
                          setPanelResult(null);
                        }}
                        className={`rounded-md py-2 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-navy-900 text-white shadow-sm'
                            : 'text-slate-700 hover:text-navy-900'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6">
                {panelResult ? (
                  <div role="status" aria-live="polite" className="animate-panel-swap py-5 text-center space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-full bg-cyan-50 text-neon-cyan flex items-center justify-center border border-cyan-200">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900">Enquiry Logged</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{panelResult.message}</p>
                    <p className="inline-block rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-navy-900 border border-slate-200">
                      Ref: <strong className="text-neon-cyan">{panelResult.referenceId}</strong>
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setPanelResult(null)}
                        className="text-xs font-semibold text-neon-cyan hover:underline cursor-pointer"
                      >
                        Submit another route enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} noValidate aria-label="Quick Shipment Enquiry" className="space-y-3.5">
                    <div className="visually-hidden" aria-hidden="true">
                      <label htmlFor="hero-website">Website</label>
                      <input id="hero-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="hero-origin" className="block text-xs font-semibold text-slate-700 mb-1">
                          Origin Country / Port <span className="text-red-700" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="hero-origin"
                          name="origin"
                          type="text"
                          required
                          placeholder="Origin port or city"
                          className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[42px]"
                        />
                        <span className="field-error-msg items-center gap-1 mt-1 text-[11px] text-red-700">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          Required field.
                        </span>
                      </div>

                      <div>
                        <label htmlFor="hero-destination" className="block text-xs font-semibold text-slate-700 mb-1">
                          Destination <span className="text-red-700" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="hero-destination"
                          name="destination"
                          type="text"
                          required
                          placeholder="Destination port or city"
                          className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[42px]"
                        />
                        <span className="field-error-msg items-center gap-1 mt-1 text-[11px] text-red-700">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          Required field.
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="hero-category" className="block text-xs font-semibold text-slate-700 mb-1">
                          Cargo Category
                        </label>
                        <select
                          id="hero-category"
                          name="productCategory"
                          defaultValue={PRODUCT_CATEGORIES[0].name}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 min-h-[42px]"
                        >
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="hero-incoterm" className="block text-xs font-semibold text-slate-700 mb-1">
                          Incoterm
                        </label>
                        <select
                          id="hero-incoterm"
                          name="incoterm"
                          defaultValue="FOB"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 min-h-[42px]"
                        >
                          <option>FOB</option>
                          <option>CIF</option>
                          <option>CFR</option>
                          <option>EXW</option>
                          <option>DDP</option>
                          <option>Need Guidance</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="hero-email" className="block text-xs font-semibold text-slate-700 mb-1">
                        Business Email <span className="text-red-700" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="hero-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck="false"
                        placeholder="you@company.com"
                        className="corporate-input w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 min-h-[42px]"
                      />
                      <span className="field-error-msg items-center gap-1 mt-1 text-[11px] text-red-700">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        Enter a valid email address.
                      </span>
                    </div>

                    {panelError && (
                      <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                        {panelError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neon-cyan transition disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? 'Submitting Enquiry…' : `Submit ${tradeMode} Enquiry`}
                      {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                    </button>

                    <p className="text-[11px] text-slate-500 text-center">
                      No instant automated tariff quotes — enquiries receive a structured human review.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen-reader announcement for slide changes */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
