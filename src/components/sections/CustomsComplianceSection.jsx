import { useState } from 'react';
import {
  BookOpenCheck,
  Calculator,
  FileCheck2,
  Hash,
  Search,
  Info,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { CUSTOMS_PILLARS, HS_REFERENCE_CHAPTERS } from '../../data/tradeData.js';

const ICON_MAP = { FileCheck2, BookOpenCheck, Hash, Calculator };

/**
 * Section 8: Customs & Trade Compliance
 * Dark navy authority band covering clearance coordination, regulations,
 * HS Code classification support, duties & tax guidance, plus an interactive
 * HS chapter orientation lookup.
 */
export default function CustomsComplianceSection() {
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? HS_REFERENCE_CHAPTERS.filter(
        (item) =>
          item.chapter.toLowerCase().includes(normalized) ||
          item.category.toLowerCase().includes(normalized) ||
          item.note.toLowerCase().includes(normalized)
      )
    : HS_REFERENCE_CHAPTERS;

  return (
    <section
      id="customs"
      aria-labelledby="customs-heading"
      className="relative py-20 lg:py-24 bg-navy-950 text-white overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-corporate-grid opacity-35 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Heading + 4 Pillars */}
          <Reveal variant="fade-left" className="lg:col-span-7 space-y-8">
            <SectionHeading
              id="customs-heading"
              eyebrow="Regulatory Readiness"
              title="Customs & Trade Compliance"
              description="Cross-border cargo depends on aligned tariff classification, accurate customs value declarations, and clear understanding of destination-country rules before goods depart."
              theme="dark"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CUSTOMS_PILLARS.map((pillar) => {
                const Icon = ICON_MAP[pillar.icon] || FileCheck2;
                return (
                  <div
                    key={pillar.title}
                    className="corporate-card rounded-xl border border-white/12 bg-navy-900/80 p-6 hover:border-cyan-400/45 hover:bg-navy-900"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-neon-glow border border-white/10">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Interactive HS Chapter Orientation Tool */}
          <Reveal variant="fade-right" delay={110} className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-navy-900/95 p-6 sm:p-7 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neon-glow">
                    Orientation Tool
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    HS Code Chapter Reference
                  </h3>
                </div>
                <Hash className="w-5 h-5 text-neon-glow shrink-0 mt-1" aria-hidden="true" />
              </div>

              <search className="mt-4 block">
                <label htmlFor="hs-search" className="sr-only">
                  Filter HS chapters by keyword or chapter number
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hs-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter e.g. textiles, 84, steel, spices..."
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    className="w-full rounded-lg border border-white/20 bg-navy-950 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 min-h-[44px]"
                  />
                </div>
              </search>

              <ul className="mt-4 space-y-2.5 max-h-[310px] overflow-y-auto pr-1" role="list">
                {matches.length ? (
                  matches.map((item) => (
                    <li
                      key={item.chapter}
                      className="rounded-lg border border-white/10 bg-navy-950/75 p-3.5 flex items-start gap-3"
                    >
                      <span className="shrink-0 font-mono text-xs font-semibold text-neon-glow bg-cyan-950/80 border border-cyan-500/30 rounded px-2 py-1 tabular-nums">
                        Ch. {item.chapter}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.category}</p>
                        <p className="mt-0.5 text-xs text-slate-300 leading-snug">{item.note}</p>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="rounded-lg border border-white/10 bg-navy-950/60 p-4 text-xs text-slate-300 text-center">
                    No sample chapter matched &ldquo;{query}&rdquo;. Contact our trade desk for product-specific tariff review.
                  </li>
                )}
              </ul>

              <p className="mt-4 pt-3.5 border-t border-white/10 flex items-start gap-2 text-[11px] text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-neon-glow shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Informational reference aligned to public WCO Harmonized System chapters only. Not binding legal or customs tariff advice. Confirm final codes and duty rates with a licensed customs broker.
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
