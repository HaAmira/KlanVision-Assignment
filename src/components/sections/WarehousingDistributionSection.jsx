import {
  Archive,
  ArrowRight,
  Layers,
  Radar,
  Route,
  ScanLine,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { WAREHOUSING_CAPABILITIES } from '../../data/tradeData.js';

const ICON_MAP = { Layers, ScanLine, Archive, Route, Radar };

/**
 * Section 12: Warehousing & Distribution
 * Warehouse Coordination, Inventory Handling, Cargo Storage,
 * Distribution Management, Shipment Tracking Coordination.
 */
export default function WarehousingDistributionSection({ onOpenModal }) {
  return (
    <section
      id="warehousing"
      aria-labelledby="warehousing-heading"
      className="py-20 lg:py-24 bg-surface-slate border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Featured Architectural Warehouse Visual */}
          <Reveal variant="fade-left" className="lg:col-span-6 space-y-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-navy-900 aspect-[4/3]">
              <img
                src="/images/hero-warehouse.jpg"
                alt="High-bay modern distribution facility with organized steel pallet racking"
                loading="lazy"
                className="scroll-media-zoom w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neon-glow">
                  Staging · Consolidation · Dispatch
                </p>
                <p className="mt-1 text-base sm:text-lg font-bold">
                  Coordinated Storage &amp; Inventory Control Across Port Corridors
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-navy-900">Need Consolidation or Short-Term Staging?</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Coordinate receiving, relabeling, palletization, and scheduled onward release.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('quote')}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
              >
                Enquire Now
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right Capabilities Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="fade-right">
              <SectionHeading
                id="warehousing-heading"
                eyebrow="Storage & Fulfillment"
                title="Warehousing & Distribution"
                description="Our distribution coordination protects cargo integrity between supplier handover, export consolidation, customs release, and final-mile delivery."
              />
            </Reveal>

            <ul className="space-y-3.5" role="list">
              {WAREHOUSING_CAPABILITIES.map((cap, idx) => {
                const Icon = ICON_MAP[cap.icon] || Layers;
                return (
                  <Reveal
                    as="li"
                    key={cap.title}
                    variant="fade-right"
                    delay={idx * 55}
                    className="corporate-card flex items-start gap-4 rounded-xl bg-white border border-slate-200 p-4 sm:p-5 hover:border-neon-cyan/50 hover:shadow-md"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-neon-cyan border border-cyan-100">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{cap.title}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{cap.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
