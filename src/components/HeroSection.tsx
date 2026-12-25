import { Anchor, ArrowRight, Clock, Compass, Fish, Phone, Star, UtensilsCrossed } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { SafeImage } from './SafeImage';
import { SeaWavesBand } from './SeaWavesBand';

interface HeroSectionProps {
  onReserveClick: () => void;
}

function isTangierKitchenOpen(): boolean {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const totalMinutes = h * 60 + m;
    return totalMinutes >= 12 * 60 && totalMinutes <= 23 * 60 + 30;
  } catch {
    return true;
  }
}

export function HeroSection({ onReserveClick }: HeroSectionProps) {
  const { t, isRtl } = useLanguage();
  const isOpenNow = isTangierKitchenOpen();

  return (
    <section id="accueil" className="relative pt-8 lg:pt-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 space-y-8 pb-8 lg:pb-12">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tracking-wide">
          <span className="inline-flex items-center gap-1.5 text-[#0C1B2A]">
            <Anchor className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
            <span>{t.hero.kickerPort}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{t.hero.kickerCity}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-[#0C1B2A]" dir="ltr">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
            <span>{RESTAURANT_INFO.ratingScore}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#0C4A6E]">
            {isOpenNow ? t.hero.openNowPrefix : t.hero.nextServicePrefix}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-5">
              <h1
                className="font-display font-semibold text-[#0C1B2A] tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
              >
                {t.hero.headline}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-[60ch]">
                {t.hero.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onReserveClick}
                className="group relative isolate overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#083B59] shadow-sm hover:shadow-[0_10px_24px_-8px_rgba(12,74,110,0.55)] transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0C4A6E]"
              >
                {/* Clean GPU-clipped LTR container so waves, sheen, and bubbles stay strictly inside rounded corners in all languages */}
                <span
                  aria-hidden="true"
                  dir="ltr"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] [transform:translateZ(0)]"
                >
                  {/* Animated water wave layers (sit low for crisp text contrast, rise smoothly on hover) */}
                  <span className="absolute inset-x-0 bottom-0 h-[125%] translate-y-[48%] group-hover:translate-y-[18%] transition-transform duration-500 ease-out">
                    {/* Back deep-water wave */}
                    <svg
                      viewBox="0 0 240 48"
                      preserveAspectRatio="none"
                      className="block absolute left-0 right-auto bottom-0 w-[200%] max-w-none h-full animate-btn-wave-back opacity-65"
                    >
                      <path
                        d="M0,18 C20,8 40,28 60,18 C80,8 100,28 120,18 C140,8 160,28 180,18 C200,8 220,28 240,18 L240,48 L0,48 Z"
                        fill="#0284C7"
                      />
                    </svg>

                    {/* Front wave with synchronized crest highlight */}
                    <svg
                      viewBox="0 0 240 48"
                      preserveAspectRatio="none"
                      className="block absolute left-0 right-auto bottom-0 w-[200%] max-w-none h-full animate-btn-wave-front opacity-75"
                    >
                      <path
                        d="M0,22 C20,12 40,32 60,22 C80,12 100,32 120,22 C140,12 160,32 180,22 C200,12 220,32 240,22 L240,48 L0,48 Z"
                        fill="#075985"
                      />
                      <path
                        d="M0,22 C20,12 40,32 60,22 C80,12 100,32 120,22 C140,12 160,32 180,22 C200,12 220,32 240,22"
                        fill="none"
                        stroke="#7DD3FC"
                        strokeOpacity="0.7"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>

                  {/* Subtle water-light sheen sweep */}
                  <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-sky-200/30 to-transparent animate-btn-water-sheen" />

                  {/* Micro rising bubbles */}
                  <span className="absolute bottom-1 left-[18%] w-1 h-1 rounded-full bg-sky-100/80 animate-btn-bubble-1" />
                  <span className="absolute bottom-0.5 left-[54%] w-1.5 h-1.5 rounded-full bg-sky-200/60 animate-btn-bubble-2" />
                  <span className="absolute bottom-1 left-[80%] w-1 h-1 rounded-full bg-sky-100/70 animate-btn-bubble-3" />
                </span>

                <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(12,27,42,0.35)]">
                  {t.hero.primaryCta}
                </span>
                <ArrowRight
                  className={`relative z-10 w-4 h-4 drop-shadow-[0_1px_1px_rgba(12,27,42,0.35)] transition-transform duration-300 ${
                    isRtl
                      ? 'rotate-180 group-hover:-translate-x-0.5'
                      : 'group-hover:translate-x-0.5'
                  }`}
                />
              </button>

              <a
                href="#carte"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#0C1B2A] hover:text-[#0C4A6E] underline underline-offset-8 decoration-slate-300 hover:decoration-[#0C4A6E] transition-colors whitespace-nowrap shrink-0"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#0C4A6E]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={IMAGES.heroTable}
                alt={t.hero.photoCaption}
                fallbackLabel={RESTAURANT_INFO.fullName}
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1B2A]/85 via-[#0C1B2A]/35 to-transparent p-6">
                <p className="text-sm font-medium text-white">{t.hero.photoCaption}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-white border border-slate-200/90 space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Compass className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{t.hero.addressLabel}</span>
            </div>
            <p className="text-sm font-semibold text-[#0C1B2A]">{t.hero.addressValue}</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/90 space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Clock className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{t.hero.hoursLabel}</span>
            </div>
            <p className="text-sm font-semibold text-[#0C1B2A] tabular-nums">
              {t.hero.hoursValue}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/90 space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Fish className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{t.hero.cuisineLabel}</span>
            </div>
            <p className="text-sm font-semibold text-[#0C1B2A]">{t.hero.cuisineValue}</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-200/90 space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Phone className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{t.hero.phoneLabel}</span>
            </div>
            <a
              href={RESTAURANT_INFO.phoneHref}
              dir="ltr"
              className="inline-block text-sm font-semibold text-[#0C4A6E] hover:underline tabular-nums"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <SeaWavesBand variant="hero" />
    </section>
  );
}
