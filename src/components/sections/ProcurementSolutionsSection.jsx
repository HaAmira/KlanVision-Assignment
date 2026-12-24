import {
  ArrowRight,
  Boxes,
  ClipboardList,
  Globe,
  PackageCheck,
  Scale,
  SearchCheck,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { PROCUREMENT_SOLUTIONS } from '../../data/tradeData.js';

const ICON_MAP = { Globe, PackageCheck, SearchCheck, Scale, Boxes, ClipboardList };

/**
 * Section 5: Procurement Solutions
 * Global Supplier Sourcing, Product Procurement, Supplier Identification,
 * Price Negotiation Support, Bulk Order Procurement, Purchase Coordination.
 */
export default function ProcurementSolutionsSection({ onOpenModal }) {
  return (
    <section id="procurement" aria-labelledby="procurement-heading" className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            id="procurement-heading"
            eyebrow="Strategic Sourcing"
            title="Procurement Solutions"
            description="Structured buying support built to help importers and corporate buyers identify reliable supply sources, align specifications, and manage purchase orders cleanly."
          />
          <button
            type="button"
            onClick={() => onOpenModal('quote')}
            className="self-start lg:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
          >
            Submit Sourcing Brief
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </button>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCUREMENT_SOLUTIONS.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Globe;
            return (
              <Reveal
                key={item.id}
                delay={index * 60}
                className="corporate-card group relative rounded-2xl border border-slate-200 bg-white p-7 hover:border-neon-cyan/60 hover:shadow-lg hover:shadow-navy-900/6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-slate border border-slate-200 text-navy-900 group-hover:bg-navy-900 group-hover:text-neon-glow group-hover:border-navy-900 transition">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
