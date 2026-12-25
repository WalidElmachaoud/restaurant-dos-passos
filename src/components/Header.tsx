import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  onNavigateReserve: () => void;
  onOpenMyBookings: () => void;
}

function HarborBrandMark() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="w-7 h-7 shrink-0"
    >
      <rect width="28" height="28" rx="8" fill="#0C1B2A" />
      <path
        d="M6.5 17.5C8.5 15.8 10.5 15.8 12.5 17.5C14.5 19.2 16.5 19.2 18.5 17.5C19.6 16.6 20.6 16.2 21.5 16.3"
        stroke="#7DD3FC"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M19.5 11.2C17.2 8.7 13.5 8.7 10.2 10.6L7.4 8.8L8.4 11.6L7.4 14.2L10.2 12.5C13.5 14.4 17.2 14.2 19.5 11.2Z"
        fill="#F8FAFC"
      />
      <circle cx="16.8" cy="10.9" r="0.8" fill="#0C1B2A" />
    </svg>
  );
}

export function Header({ onNavigateReserve, onOpenMyBookings }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAndNavigate = (targetId: string, callback?: () => void) => {
    setMobileOpen(false);
    if (callback) {
      callback();
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm shadow-slate-900/5'
          : 'bg-[#F8FAFC]/90 backdrop-blur-md border-slate-200/75'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[68px] flex items-center justify-between gap-4">
        {/* Zone 1: Maritime Brand Wordmark */}
        <a
          href="#accueil"
          className="inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C4A6E]"
        >
          <HarborBrandMark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0C1B2A] whitespace-nowrap">
              Dos Passos
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#0C4A6E] mt-0.5 whitespace-nowrap">
              {t.hero.kickerCity}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Centered Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium text-slate-600"
        >
          <a
            href="#carte"
            className="px-3 py-2 rounded-lg hover:text-[#0C1B2A] hover:bg-slate-200/50 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.menu}
          </a>
          <a
            href="#port"
            className="px-3 py-2 rounded-lg hover:text-[#0C1B2A] hover:bg-slate-200/50 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.port}
          </a>
          <a
            href="#acces"
            className="px-3 py-2 rounded-lg hover:text-[#0C1B2A] hover:bg-slate-200/50 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.access}
          </a>
          <button
            type="button"
            onClick={() => closeAndNavigate('reservation', onOpenMyBookings)}
            className="px-3 py-2 rounded-lg hover:text-[#0C1B2A] hover:bg-slate-200/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.myBookings}
          </button>
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageSwitcher variant="dropdown" />

          <a
            href={RESTAURANT_INFO.phoneHref}
            dir="ltr"
            aria-label={RESTAURANT_INFO.phoneDisplay}
            title={RESTAURANT_INFO.phoneDisplay}
            className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#0C1B2A] hover:border-slate-300 transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => closeAndNavigate('reservation', onNavigateReserve)}
            className="hidden md:inline-flex items-center gap-2 h-10 px-4 lg:px-5 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0C4A6E]"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.reserveCta}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#0C1B2A] bg-white hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-4 space-y-1.5 shadow-lg shadow-slate-900/5">
          <a
            href="#carte"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0C1B2A] hover:bg-slate-50"
          >
            {t.nav.menu}
          </a>
          <a
            href="#port"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0C1B2A] hover:bg-slate-50"
          >
            {t.nav.port}
          </a>
          <a
            href="#acces"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0C1B2A] hover:bg-slate-50"
          >
            {t.nav.access}
          </a>
          <button
            type="button"
            onClick={() => closeAndNavigate('reservation', onOpenMyBookings)}
            className="block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0C1B2A] hover:bg-slate-50 cursor-pointer"
          >
            {t.nav.myBookings}
          </button>

          <div className="pt-3 mt-2 border-t border-slate-100 flex items-center gap-2.5">
            <a
              href={RESTAURANT_INFO.phoneHref}
              dir="ltr"
              className="inline-flex items-center justify-center h-11 px-3.5 rounded-lg border border-slate-200 text-xs font-medium text-[#0C1B2A] hover:bg-slate-50 shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 me-1.5 text-[#0C4A6E]" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => closeAndNavigate('reservation', onNavigateReserve)}
              className="flex-1 h-11 px-4 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
            >
              {t.nav.reserveCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
