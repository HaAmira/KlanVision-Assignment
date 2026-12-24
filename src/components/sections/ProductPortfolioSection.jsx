import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { PRODUCT_CATEGORIES } from '../../data/tradeData.js';

const FILTER_GROUPS = ['All', 'Commodities', 'Industrial', 'Apparel & Fabrics', 'Retail & FMCG'];

/**
 * Section 4: Explore Our Global Product Portfolio
 * 6 mandatory export/import categories with interactive category filtering and contextual spec enquiry CTA.
 */
export default function ProductPortfolioSection({ onOpenModal }) {
  const [activeGroup, setActiveGroup] = useState('All');

  const filtered =
    activeGroup === 'All'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((item) => item.group === activeGroup);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-20 lg:py-24 bg-surface-slate border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            id="products-heading"
            eyebrow="Multi-Category Trade"
            title="Explore Our Global Product Portfolio"
            description="Six core trade verticals coordinated for importers, wholesalers, manufacturers, and distributors seeking structured sourcing and export-ready fulfillment."
          />

          {/* Clean filter bar */}
          <div
            role="group"
            aria-label="Filter product categories"
            className="flex flex-wrap gap-2"
          >
            {FILTER_GROUPS.map((group) => {
              const isSelected = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition border cursor-pointer ${
                    isSelected
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-navy-900 hover:text-navy-900'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Product Portfolio Grid */}
        <div key={activeGroup} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, index) => (
            <Reveal
              as="article"
              key={product.id}
              delay={index * 65}
              className="corporate-card group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-navy-900/10 hover:border-slate-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-md bg-navy-900/88 px-2.5 py-1 text-[11px] font-mono font-medium text-neon-glow backdrop-blur-sm">
                  {product.hsPreview}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neon-cyan">
                  {product.group}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-navy-900">{product.name}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {product.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5" role="list" aria-label={`${product.name} examples`}>
                  {product.examples.map((ex) => (
                    <li
                      key={ex}
                      className="rounded-md bg-slate-100 border border-slate-200/70 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {ex}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenModal('product', { category: product.name })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-neon-cyan transition cursor-pointer"
                  >
                    Enquire for {product.name}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Note: HS chapter ranges are indicative Harmonized System orientation references only; exact 6–10 digit tariff classification is confirmed per product specification prior to filing.
        </p>
      </div>
    </section>
  );
}
