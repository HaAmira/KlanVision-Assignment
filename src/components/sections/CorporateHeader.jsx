import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import ScrollProgressBar from '../ui/ScrollProgressBar.jsx';
import { NAV_LINKS } from '../../data/tradeData.js';

/**
 * Section 1: Corporate Header & Navigation
 * - Uses semantic <header> + single <nav aria-label="Primary">
 * - State-aware sticky behavior via CSS scroll-state queries with IntersectionObserver fallback
 * - Native Popover API for accessible mobile navigation drawer
 */
export default function CorporateHeader({ onOpenModal }) {
  const stickyRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [activeHref, setActiveHref] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track stuck state for browsers lacking CSS scroll-state queries
  useEffect(() => {
    const el = stickyRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
    el.parentNode?.insertBefore(sentinel, el);

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle('is-stuck', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  // Track active nav section on scroll
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Sync popover toggle state for aria-expanded / button icon
  useEffect(() => {
    const menuEl = mobileMenuRef.current;
    if (!menuEl) return;
    const onToggle = (e) => {
      setMobileOpen(e.newState === 'open');
    };
    menuEl.addEventListener('toggle', onToggle);
    return () => menuEl.removeEventListener('toggle', onToggle);
  }, []);

  function closeMobileMenu() {
    const menuEl = mobileMenuRef.current;
    if (menuEl && typeof menuEl.hidePopover === 'function') {
      try {
        menuEl.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
    setMobileOpen(false);
  }

  return (
    <div ref={stickyRef} className="sticky-header-shell">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      <header className="site-header-bar relative w-full">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Corporate Logo */}
          <a href="#home" aria-label="Neon Global Trade Home" className="shrink-0">
            <Logo variant="dark" />
          </a>

          {/* Single semantic primary navigation landmark */}
          <nav aria-label="Primary" className="flex items-center gap-2 lg:gap-6">
            {/* Desktop inline links */}
            <ul className="hidden lg:flex items-center gap-1" role="list">
              {NAV_LINKS.map((link) => {
                const isCurrent = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition ${
                        isCurrent
                          ? 'text-navy-900 font-semibold bg-slate-100/80'
                          : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                      }`}
                    >
                      {link.label}
                      {isCurrent && (
                        <span
                          aria-hidden="true"
                          className="nav-active-bar absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-neon-cyan"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('quote')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer whitespace-nowrap"
              >
                Request a Quote
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Popover Menu Trigger */}
            <button
              type="button"
              popoverTarget="mobile-site-menu"
              popoverTargetAction="toggle"
              aria-controls="mobile-site-menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>

            {/* Native Popover Drawer */}
            <div
              ref={mobileMenuRef}
              id="mobile-site-menu"
              {...{ popover: 'auto' }}
              className="mobile-nav-popover lg:hidden fixed top-[4.85rem] right-4 left-4 sm:left-auto sm:w-80 m-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"
            >
              <ul className="space-y-1" role="list">
                {NAV_LINKS.map((link) => {
                  const isCurrent = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={closeMobileMenu}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition ${
                          isCurrent
                            ? 'bg-slate-100 text-navy-900 font-semibold border-l-2 border-neon-cyan'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-3 border-t border-slate-100 grid gap-2">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    onOpenModal('quote');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neon-cyan transition cursor-pointer"
                >
                  Request a Quote
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    onOpenModal('partner', { role: 'buyer' });
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition cursor-pointer"
                >
                  Become a Partner
                </button>
              </div>
            </div>
          </nav>
        </div>
        <ScrollProgressBar />
      </header>
    </div>
  );
}
