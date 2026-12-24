import {
  Award,
  Briefcase,
  Clock3,
  Globe2,
  MessageSquareText,
  SlidersHorizontal,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { WHY_CHOOSE_NEON } from '../../data/tradeData.js';

const ICON_MAP = {
  Briefcase,
  Globe2,
  Award,
  MessageSquareText,
  SlidersHorizontal,
  Clock3,
};

/**
 * Section 14: Why Businesses Choose Neon
 * Professional Approach, Global Connectivity, Quality Focus,
 * Transparent Communication, Customer Solutions, Reliable Coordination.
 */
export default function WhyChooseNeonSection() {
  return (
    <section
      id="why-neon"
      aria-labelledby="why-neon-heading"
      className="py-20 lg:py-24 bg-navy-900 text-white relative overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-corporate-grid opacity-30 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="why-neon-heading"
            eyebrow="Our Commitment"
            title="Why Businesses Choose Neon"
            description="Built around operational discipline, honest communication, and multi-party coordination — so buyers and exporters can focus on growing commercial relationships."
            theme="dark"
            align="center"
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_NEON.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Briefcase;
            return (
              <Reveal
                key={item.title}
                delay={idx * 60}
                className="corporate-card rounded-2xl border border-white/12 bg-navy-950/60 p-7 hover:border-cyan-400/45 hover:bg-navy-950/90"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/8 border border-white/10 text-neon-glow">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
