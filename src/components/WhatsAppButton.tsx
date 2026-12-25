import { buildWhatsAppUrl } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20.5 11.8a8.5 8.5 0 0 1-12.56 7.47L3.5 20.5l1.27-4.32A8.5 8.5 0 1 1 20.5 11.8Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.9c.2-.45.42-.46.63-.47h.53c.17 0 .45.06.68.58l.55 1.3c.06.15.1.33-.02.52-.12.19-.18.3-.36.47-.18.17-.37.38-.53.51-.18.15-.36.32-.16.66.21.34.92 1.52 1.98 2.46 1.36 1.21 2.5 1.59 2.85 1.76.35.18.55.15.76-.09.2-.24.87-1.01 1.1-1.36.24-.35.47-.29.79-.17l1.86.88c.32.15.53.24.61.38.08.14.08.81-.19 1.58-.27.78-1.57 1.49-2.18 1.58-.56.08-1.26.12-2.03-.13a18.2 18.2 0 0 1-1.84-.68c-3.24-1.4-5.35-4.67-5.51-4.89-.16-.22-1.32-1.76-1.32-3.36s.84-2.38 1.13-2.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3.2"
        y="3.2"
        width="17.6"
        height="17.6"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppFloatingButton() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(t.whatsapp.defaultGreeting);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingTooltip}
      title={t.whatsapp.floatingTooltip}
      className="fixed bottom-5 end-5 z-40 print:hidden inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#15803D] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-slate-900/20 border border-emerald-400/30 hover:bg-[#166534] transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span className="whitespace-nowrap">{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
