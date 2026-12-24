import { ArrowUp, Mail, Phone, Clock } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { BRAND, NAV_LINKS } from '../../data/tradeData.js';

/**
 * Section 17: Corporate Footer
 * Quick links, trade section anchors, legal disclaimers, configurable contact details, copyright.
 */
export default function CorporateFooter({ onOpenModal }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="Back to top — Neon Global Trade">
              <Logo variant="light" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {BRAND.tagline}. Structured sourcing, documentation discipline, customs readiness, and multi-modal freight coordination for cross-border business.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('quote')}
              className="inline-flex items-center rounded-lg border border-cyan-400/35 bg-cyan-950/50 px-4 py-2 text-xs font-semibold text-neon-glow hover:bg-neon-cyan hover:text-white transition cursor-pointer"
            >
              Request a Trade Quote
            </button>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-neon-glow transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Operations & Compliance Links */}
          <nav aria-label="Operations links" className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Capabilities</h3>
            <ul className="space-y-2.5 text-sm" role="list">
              <li><a href="#procurement" className="hover:text-neon-glow transition">Procurement Solutions</a></li>
              <li><a href="#documentation" className="hover:text-neon-glow transition">Documentation &amp; Compliance</a></li>
              <li><a href="#customs" className="hover:text-neon-glow transition">Customs &amp; HS Reference</a></li>
              <li><a href="#quality" className="hover:text-neon-glow transition">Quality Assurance</a></li>
              <li><a href="#supply-chain" className="hover:text-neon-glow transition">Supply Chain Operations</a></li>
              <li><a href="#warehousing" className="hover:text-neon-glow transition">Warehousing &amp; Distribution</a></li>
            </ul>
          </nav>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Trade Desk Contact</h3>
            <address className="not-italic space-y-3 text-sm">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white transition">
                  {BRAND.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <a href={`mailto:${BRAND.partnersEmail}`} className="hover:text-white transition">
                  {BRAND.partnersEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-neon-glow shrink-0" aria-hidden="true" />
                <span>{BRAND.hours}</span>
              </p>
            </address>
          </div>
        </div>

        {/* Legal Disclaimers */}
        <div className="py-6 border-b border-white/10 space-y-2 text-xs text-slate-400 leading-relaxed">
          <p>
            <strong className="text-slate-300">Trade Compliance &amp; HS Disclaimer:</strong> All product descriptions, Harmonized System chapter indicators, documentation outlines, and customs guidance presented on this homepage are provided for general informational orientation only and do not constitute legal, tax, or binding customs classification advice. Final tariff codes, duties, licensing requirements, and Incoterms must be verified for each shipment with licensed customs brokers and relevant authorities.
          </p>
          <p>
            <strong className="text-slate-300">Contact &amp; Verification Notice:</strong> Placeholder corporate contact details (email, phone, hours) are configured in <code className="font-mono text-slate-300">src/data/tradeData.js</code> for deployment customization. Neon publishes no fabricated certifications, shipment counts, or client testimonials.
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} {BRAND.legalName}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-neon-glow transition font-medium"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
