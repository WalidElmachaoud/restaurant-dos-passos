import { MapPin, Phone, Shield } from 'lucide-react';
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { InstagramIcon, WhatsAppIcon } from './WhatsAppButton';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.defaultGreeting);

  return (
    <footer className="bg-white border-t border-slate-200 py-10 pb-20 sm:pb-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-2xl font-semibold text-[#0C1B2A]">
            {RESTAURANT_INFO.fullName}
          </p>
          <p className="text-xs text-slate-500">{t.port.addressFull}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
          <a href="#carte" className="hover:text-[#0C1B2A] transition-colors">
            {t.nav.menu}
          </a>
          <a href="#port" className="hover:text-[#0C1B2A] transition-colors">
            {t.nav.port}
          </a>
          <a href="#reservation" className="hover:text-[#0C1B2A] transition-colors">
            {t.nav.reserveCta}
          </a>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 hover:text-[#0C1B2A] transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{t.footer.adminLabel}</span>
            </button>
          )}
          <a
            href={RESTAURANT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#0C1B2A] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
            <span>{t.footer.mapsLabel}</span>
          </a>
          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#0C1B2A] transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>{t.footer.instagramLabel}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#15803D] hover:text-[#166534] transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>{t.whatsapp.floatingLabel}</span>
          </a>
          <a
            href={RESTAURANT_INFO.phoneHref}
            dir="ltr"
            className="inline-flex items-center gap-1.5 hover:text-[#0C1B2A] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
            <span>{RESTAURANT_INFO.phoneDisplay}</span>
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
