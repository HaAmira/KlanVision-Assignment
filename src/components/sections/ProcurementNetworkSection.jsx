import { ArrowRight, CheckCircle2, Layers3, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { PROCUREMENT_NETWORK_REASONS } from '../../data/tradeData.js';

/**
 * Section 6: Why Choose Our Procurement Network?
 * Covers: Verified supplier info, competitive sourcing, multi-category coverage,
 * professional coordination, transparent communication.
 */
export default function ProcurementNetworkSection({ onOpenModal }) {
  return (
    <section
      id="about-network"
      aria-labelledby="procurement-network-heading"
      className="py-20 lg:py-24 bg-surface-slate border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Intro + Structural Snapshot */}
          <Reveal variant="fade-left" className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              id="procurement-network-heading"
              eyebrow="About Neon's Sourcing Standard"
              title="Why Choose Our Procurement Network?"
              description="Cross-border purchasing succeeds when vetting discipline, cost clarity, and proactive follow-up work together. Neon operates with documented workflows rather than opaque brokerage."
            />

            <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7 space-y-5 shadow-lg shadow-navy-900/10">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-neon-glow">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Structured Trade Governance</h3>
                  <p className="text-xs text-slate-300">Process transparency across every order</p>
                </div>
              </div>

              {/* Structural capability summary (real scope facts — zero fabricated volume metrics) */}
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-300">Product Verticals</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-neon-glow tabular-nums">6</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-300">Logistics Modes</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-neon-glow tabular-nums">5</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-300">Supply Chain Steps</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-white tabular-nums">8</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-300">Trade Desk Stages</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-white tabular-nums">6</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onOpenModal('partner', { role: 'supplier' })}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-neon-cyan border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition cursor-pointer"
              >
                Apply as a Supply Partner
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right: 5 Structured Network Pillars */}
          <div className="lg:col-span-7 space-y-4">
            {PROCUREMENT_NETWORK_REASONS.map((reason, idx) => (
              <Reveal
                key={reason.title}
                variant="fade-right"
                delay={idx * 65}
                className="corporate-card flex items-start gap-4 sm:gap-5 rounded-2xl bg-white border border-slate-200 p-6 hover:border-neon-cyan/60 hover:shadow-md"
              >
                <div className="flex flex-col items-center shrink-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-neon-cyan border border-cyan-100">
                    {idx === 2 ? (
                      <Layers3 className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    )}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-navy-900">{reason.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{reason.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
