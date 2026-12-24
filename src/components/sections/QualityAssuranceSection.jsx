import {
  Building2,
  CheckCircle2,
  Microscope,
  Package,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { QUALITY_ASSURANCE_STEPS } from '../../data/tradeData.js';

const ICON_MAP = { Microscope, Building2, Ruler, Package, CheckCircle2 };

/**
 * Section 9: Quality Assurance
 * Product Quality Inspection, Supplier Quality Verification,
 * Specification Checks, Packaging Standards, Pre-shipment Inspection.
 */
export default function QualityAssuranceSection() {
  return (
    <section
      id="quality"
      aria-labelledby="quality-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            id="quality-heading"
            eyebrow="Inspection Discipline"
            title="Quality Assurance"
            description="Every export consignment carries commercial reputation. Our five-point verification framework checks product specs, vendor readiness, and transit packaging before container sealing."
          />

          <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-xl border border-slate-200 bg-surface-slate px-4 py-3 text-xs text-slate-700">
            <ShieldCheck className="w-5 h-5 text-neon-cyan shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-navy-900 block">Buyer-Aligned Criteria</strong>
              Checks reflect agreed purchase order specs &amp; packing sheets.
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {QUALITY_ASSURANCE_STEPS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || CheckCircle2;
            return (
              <Reveal
                key={item.step}
                delay={idx * 65}
                className="corporate-card rounded-2xl border border-slate-200 bg-surface-slate/65 p-6 flex flex-col justify-between hover:bg-white hover:border-neon-cyan/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-navy-900">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-neon-cyan tabular-nums">
                      QA-{item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-navy-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 h-1 w-10 rounded-full bg-cyan-200" aria-hidden="true" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
