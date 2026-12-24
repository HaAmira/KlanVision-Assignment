import { MessageSquarePlus, Quote, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { FEEDBACK_PILLARS } from '../../data/tradeData.js';

/**
 * Section 15: Trusted by Businesses Worldwide
 * Compliance-first authentic business feedback layout:
 * - Zero fabricated names, companies, star ratings, or fake quotes.
 * - Displays structured feedback slots reserved strictly for verified partner submissions,
 *   paired with an interactive modal form to submit real feedback for verification.
 */
export default function FeedbackSection({ onOpenModal }) {
  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="py-20 lg:py-24 bg-surface-slate border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            id="feedback-heading"
            eyebrow="Authentic Partner Feedback"
            title="Trusted by Businesses Worldwide"
            description="We maintain a strict verification policy: only genuine, partner-authorized reviews from completed trade engagements are published in this showcase."
          />
          <button
            type="button"
            onClick={() => onOpenModal('feedback')}
            className="self-start lg:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg border border-navy-900 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            Submit Verified Feedback
          </button>
        </Reveal>

        {/* Integrity Notice Banner */}
        <Reveal delay={70} className="mb-8 rounded-xl border border-cyan-200 bg-cyan-50/70 px-5 py-4 flex items-start sm:items-center gap-3 text-sm text-navy-900">
          <ShieldCheck className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Transparency Policy:</strong> This feedback layout contains{' '}
            <span className="font-semibold">zero fabricated testimonials</span>. Authorized partner comments are populated strictly after written verification and publication consent.
          </p>
        </Reveal>

        {/* 3 Structured Feedback Slots Designed for Authentic Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEEDBACK_PILLARS.map((slot, idx) => (
            <Reveal
              as="figure"
              key={slot.id}
              delay={idx * 70}
              className="corporate-card flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-white p-7 hover:border-neon-cyan/60 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                    <Quote className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {slot.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-navy-900">{slot.title}</h3>
                <blockquote className="mt-2.5 text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;Reserved for a verified client perspective evaluating: {slot.prompt}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-slate-700">Verified Trade Partner</p>
                  <p className="text-[11px] text-slate-500">Published upon written authorization</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('feedback')}
                  className="text-xs font-semibold text-neon-cyan hover:underline cursor-pointer shrink-0"
                >
                  Add Review
                </button>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
