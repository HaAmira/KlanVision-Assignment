import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Plane,
  ShieldCheck,
  Ship,
  Truck,
  Warehouse,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { SERVICES } from '../../data/tradeData.js';

const ICON_MAP = { Ship, Plane, Truck, Warehouse, ShieldCheck };

/**
 * Section 3: Our Comprehensive Services
 * Covers Sea Freight, Air Freight, Land Transportation, Warehouse & Distribution, Custom Clearance.
 */
export default function ServicesSection({ onOpenModal }) {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === selectedId) || SERVICES[0];

  return (
    <section id="services" aria-labelledby="services-heading" className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            id="services-heading"
            eyebrow="Freight & Logistics"
            title="Our Comprehensive Services"
            description="Five integrated operational pillars designed to coordinate cargo safely from factory floor to destination warehouse with documentation clarity at every handoff."
          />
          <button
            type="button"
            onClick={() => onOpenModal('quote')}
            className="self-start lg:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-neon-cyan hover:text-neon-cyan transition cursor-pointer"
          >
            Discuss Freight Requirements
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </button>
        </Reveal>

        {/* 5 Service Cards Grid */}
        <Reveal delay={80} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Ship;
            const isActive = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedId(service.id)}
                className={`corporate-card group text-left rounded-xl border p-5 flex flex-col justify-between min-h-[210px] cursor-pointer ${
                  isActive
                    ? 'bg-navy-900 border-navy-900 text-white shadow-lg shadow-navy-900/15'
                    : 'bg-surface-slate/70 border-slate-200 text-slate-900 hover:bg-white hover:border-neon-cyan/60 hover:shadow-md'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition ${
                      isActive
                        ? 'bg-white/10 border-cyan-400/35 text-neon-glow'
                        : 'bg-white border-slate-200 text-navy-900 group-hover:border-neon-cyan/40 group-hover:text-neon-cyan'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <p
                    className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] ${
                      isActive ? 'text-neon-glow' : 'text-neon-cyan'
                    }`}
                  >
                    {service.mode}
                  </p>
                  <h3 className={`mt-1 text-lg font-bold ${isActive ? 'text-white' : 'text-navy-900'}`}>
                    {service.title}
                  </h3>
                </div>
                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    isActive ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {isActive ? 'Viewing scope details below' : 'Select to inspect scope'}
                </p>
              </button>
            );
          })}
        </Reveal>

        {/* Active Service Scope Panel */}
        <div
          key={activeService.id}
          aria-live="polite"
          className="animate-panel-swap mt-6 rounded-2xl border border-slate-200 bg-surface-slate p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-neon-cyan">
              Service Scope · {activeService.mode}
            </p>
            <h3 className="text-2xl font-bold text-navy-900">{activeService.title}</h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeService.shortDesc}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('quote')}
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
              >
                Request {activeService.title} Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" role="list">
              {activeService.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-3 rounded-xl bg-white border border-slate-200/90 p-4"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-neon-cyan">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-slate-700 leading-snug">{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
