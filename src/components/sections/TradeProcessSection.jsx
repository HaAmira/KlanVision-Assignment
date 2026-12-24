import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { TRADE_WORKFLOW_STEPS } from '../../data/tradeData.js';

/**
 * Section 11: How RELANCE / Neon Global Trade Works
 * Six-stage visual timeline: Submit Enquiry -> Share Requirements ->
 * Supplier/Buyer Coordination -> Quotation & Confirmation ->
 * Documentation & Shipment -> Delivery & Follow-up.
 */
export default function TradeProcessSection({ onOpenModal }) {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            id="process-heading"
            eyebrow="RELANCE / Neon Trade Workflow"
            title="How RELANCE / Neon Global Trade Works"
            description="A disciplined six-step execution timeline built to reduce friction between initial enquiry, commercial confirmation, compliant shipping, and post-delivery follow-up."
          />
          <button
            type="button"
            onClick={() => onOpenModal('quote')}
            className="self-start lg:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
          >
            Start Step 01: Submit Enquiry
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </button>
        </Reveal>

        {/* Visual Horizontal/Responsive Timeline */}
        <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Six-step global trade workflow">
          {TRADE_WORKFLOW_STEPS.map((item, idx) => (
            <Reveal
              as="li"
              key={item.step}
              delay={idx * 65}
              className="corporate-card relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-neon-cyan/60 hover:shadow-lg hover:shadow-navy-900/6"
            >
              {/* Top connector bar */}
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-neon-glow font-mono text-xs font-bold tabular-nums">
                  {item.step}
                </span>
                <div className="flex-1 h-px bg-slate-200 relative" aria-hidden="true">
                  <span
                    className="absolute inset-y-0 left-0 bg-neon-cyan rounded-full"
                    style={{ width: `${Math.round(((idx + 1) / TRADE_WORKFLOW_STEPS.length) * 100)}%` }}
                  />
                </div>
                {idx < TRADE_WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </div>

              <h3 className="text-lg font-bold text-navy-900">{item.title}</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
