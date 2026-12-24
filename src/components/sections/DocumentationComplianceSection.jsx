import { useState } from 'react';
import { Check, Clock, FileText, ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { TRADE_DOCUMENTS } from '../../data/tradeData.js';

/**
 * Section 7: Documentation & Compliance
 * Interactive inspector covering Commercial Invoice, Packing List,
 * Certificate of Origin, Bill of Lading / Airway Bill, and Export/Import Documentation guidance.
 */
export default function DocumentationComplianceSection({ onOpenModal }) {
  const [activeDocId, setActiveDocId] = useState(TRADE_DOCUMENTS[0].id);
  const currentDoc = TRADE_DOCUMENTS.find((d) => d.id === activeDocId) || TRADE_DOCUMENTS[0];

  return (
    <section
      id="documentation"
      aria-labelledby="documentation-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="documentation-heading"
            eyebrow="Trade Paperwork Accuracy"
            title="Documentation & Compliance"
            description="Accurate documentation keeps cargo moving through banks, ports, and customs authorities without avoidable demurrage or amendment delays. Explore our core document coordination scope."
            className="mb-12"
          />
        </Reveal>

        <Reveal delay={80} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Document Selector List */}
          <div
            role="tablist"
            aria-label="Core trade documents"
            aria-orientation="vertical"
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {TRADE_DOCUMENTS.map((doc) => {
              const isSelected = doc.id === activeDocId;
              return (
                <button
                  key={doc.id}
                  id={`tab-${doc.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${doc.id}`}
                  onClick={() => setActiveDocId(doc.id)}
                  className={`text-left rounded-xl border p-4 sm:p-5 transition cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-navy-900 border-navy-900 text-white shadow-md'
                      : 'bg-surface-slate/70 border-slate-200 text-slate-900 hover:bg-white hover:border-neon-cyan/50'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold px-2 py-1 rounded shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-white/10 text-neon-glow'
                        : 'bg-white border border-slate-200 text-slate-500'
                    }`}
                  >
                    {doc.code}
                  </span>
                  <div className="min-w-0">
                    <h3 className={`text-sm sm:text-base font-bold ${isSelected ? 'text-white' : 'text-navy-900'}`}>
                      {doc.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {doc.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Document Specification Panel */}
          <div
            key={currentDoc.id}
            id={`panel-${currentDoc.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${currentDoc.id}`}
            className="animate-panel-swap lg:col-span-7 rounded-2xl border border-slate-200 bg-light-grid bg-surface-slate/60 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-neon-glow">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-neon-cyan uppercase tracking-wider">
                      {currentDoc.code} · Mandatory Trade Record
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-navy-900">{currentDoc.title}</h3>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Operational Purpose
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {currentDoc.purpose}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 mb-3">
                    Key Information Reviewed
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="list">
                    {currentDoc.keyFields.map((field) => (
                      <li
                        key={field}
                        className="flex items-start gap-2.5 rounded-lg bg-white border border-slate-200 p-3.5 text-sm text-slate-700"
                      >
                        <Check className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{field}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                <Clock className="w-4 h-4 text-neon-cyan shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">Timing:</strong> {currentDoc.stage}
                </span>
              </p>
              <button
                type="button"
                onClick={() => onOpenModal('quote')}
                className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-neon-cyan transition cursor-pointer"
              >
                Request Checklist Review
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
