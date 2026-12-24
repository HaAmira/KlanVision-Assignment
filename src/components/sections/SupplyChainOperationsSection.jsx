import { useState } from 'react';
import {
  ClipboardCheck,
  FileText,
  Handshake,
  Search,
  ShieldCheck,
  Ship,
  Truck,
  Warehouse,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { SUPPLY_CHAIN_OPERATIONS } from '../../data/tradeData.js';

const ICON_MAP = {
  Search,
  Handshake,
  ClipboardCheck,
  FileText,
  ShieldCheck,
  Ship,
  Warehouse,
  Truck,
};

/**
 * Section 10: End-to-End Logistics Supply Chain Operations
 * 8-step visual representation: Product Sourcing -> Supplier Coordination ->
 * Purchase Management -> Export Documentation -> Customs Clearance ->
 * International Shipping -> Warehousing -> Final Delivery.
 */
export default function SupplyChainOperationsSection() {
  const [activeStep, setActiveStep] = useState(1);
  const current =
    SUPPLY_CHAIN_OPERATIONS.find((s) => s.step === activeStep) || SUPPLY_CHAIN_OPERATIONS[0];

  return (
    <section
      id="supply-chain"
      aria-labelledby="supply-chain-heading"
      className="py-20 lg:py-24 bg-surface-slate border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="supply-chain-heading"
            eyebrow="Integrated Operations Flow"
            title="End-to-End Logistics Supply Chain Operations"
            description="Eight coordinated operational stages connect upstream sourcing directly to downstream delivery, keeping ownership clear from start to finish."
            align="center"
            className="mb-14"
          />
        </Reveal>

        {/* Desktop connected grid / Mobile stacked list */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Eight supply chain operations stages">
          {SUPPLY_CHAIN_OPERATIONS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Ship;
            const isSelected = item.step === activeStep;
            return (
              <Reveal as="li" key={item.step} delay={idx * 45} className="relative">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveStep(item.step)}
                  className={`corporate-card w-full h-full text-left rounded-2xl border p-5 cursor-pointer flex flex-col ${
                    isSelected
                      ? 'bg-navy-900 border-navy-900 text-white shadow-lg shadow-navy-900/15'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-neon-cyan/60 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                        isSelected
                          ? 'bg-white/10 border-cyan-400/35 text-neon-glow'
                          : 'bg-surface-slate border-slate-200 text-navy-900'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-cyan-500/20 text-neon-glow'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      STEP 0{item.step}
                    </span>
                  </div>
                  <h3 className={`mt-4 text-base font-bold ${isSelected ? 'text-white' : 'text-navy-900'}`}>
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.detail}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </ol>

        {/* Active Stage Progress Strip */}
        <div
          key={current.step}
          aria-live="polite"
          className="animate-panel-swap mt-8 rounded-xl bg-white border border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-neon-glow font-mono text-xs font-bold tabular-nums shrink-0">
              {current.step}/8
            </span>
            <p className="text-sm text-slate-700">
              <strong className="text-navy-900">{current.title}:</strong> {current.detail}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            {SUPPLY_CHAIN_OPERATIONS.map((s) => (
              <span
                key={s.step}
                className={`h-1.5 rounded-full transition-all ${
                  s.step <= activeStep ? 'w-5 bg-neon-cyan' : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
