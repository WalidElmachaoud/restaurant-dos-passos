import { useState } from 'react';
import {
  ArrowRight,
  Car,
  Clock,
  Compass,
  Fish,
  Footprints,
  HelpCircle,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Users,
  Utensils,
} from 'lucide-react';
import { IMAGES, RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { SeatingArea } from '../types/reservation';
import { SafeImage } from './SafeImage';
import { SeaWavesBand } from './SeaWavesBand';
import { InstagramIcon, WhatsAppIcon } from './WhatsAppButton';

interface PortStorySectionProps {
  onSelectSpace?: (space: SeatingArea) => void;
}

const SPACE_ICON_BY_ID: Record<SeatingArea, typeof Compass> = {
  terrasse_port: Compass,
  comptoir_peche: Fish,
  salle_interieure: Utensils,
};

export function PortStorySection({ onSelectSpace }: PortStorySectionProps) {
  const { t, isRtl } = useLanguage();
  const [activeSpaceId, setActiveSpaceId] = useState<SeatingArea>('terrasse_port');

  const activeSpace =
    t.port.spaces.find((space) => space.id === activeSpaceId) ?? t.port.spaces[0];

  return (
    <section id="port" className="pt-16 lg:pt-24 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={IMAGES.portAmbiance}
                alt={t.port.mapHarbor}
                fallbackLabel={RESTAURANT_INFO.fullName}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#0C4A6E] tracking-wide">
                {t.port.sectionEyebrow}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0C1B2A] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.port.headline}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.port.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div className="space-y-1 pt-2">
                <p className="font-display text-3xl font-semibold text-[#0C1B2A] tabular-nums inline-flex items-center gap-2" dir="ltr">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.ratingScore}</span>
                </p>
                <p className="text-xs text-slate-600">{t.port.ratingCaption}</p>
              </div>
              <div className="space-y-1 pt-2">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0C1B2A]">
                  <ShieldCheck className="w-4 h-4 text-[#0C4A6E]" aria-hidden="true" />
                  <span>{t.port.traceabilityTitle}</span>
                </div>
                <p className="text-xs text-slate-600">{t.port.traceabilitySubtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.port.highlights.map((item) => (
                <figure
                  key={item.author}
                  className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
                >
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    « {item.quote} »
                  </blockquote>
                  <figcaption className="text-xs text-slate-500">
                    <span className="font-semibold text-[#0C1B2A]">{item.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Dining Spaces Explorer */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#0C4A6E] tracking-wide">
                {t.port.spacesEyebrow}
              </p>
              <h3
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.port.spacesHeadline}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.port.spacesIntro}</p>
            </div>

            <div
              role="tablist"
              aria-label={t.port.spacesHeadline}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl shrink-0"
            >
              {t.port.spaces.map((space) => {
                const active = space.id === activeSpace.id;
                const Icon = SPACE_ICON_BY_ID[space.id];
                return (
                  <button
                    key={space.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSpaceId(space.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0C4A6E] text-white'
                        : 'text-slate-600 hover:text-[#0C1B2A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{space.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">{activeSpace.subtitle}</p>
                <h4 className="font-display text-2xl font-semibold text-[#0C1B2A]">
                  {activeSpace.title}
                </h4>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeSpace.highlight}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-xs text-slate-600 leading-relaxed">{activeSpace.bestFor}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeSpace.hygieneNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onSelectSpace?.(activeSpace.id)}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#0C4A6E] text-white rounded-xl hover:bg-[#075985] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.port.reserveThisSpace}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Location, Animated Harbor Map & Practical Guest Tips */}
        <div
          id="acces"
          className="bg-[#0C1B2A] text-white rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8 border border-slate-800/80"
        >
          {/* Card Header */}
          <div className="space-y-2 border-b border-slate-800 pb-6">
            <p className="text-xs font-medium text-sky-300 tracking-wide">
              {t.port.accessEyebrow}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {t.port.accessHeadline}
            </h3>
          </div>

          {/* Primary Location Grid: Contact Details + Actions | Animated Harbor Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {/* Structured Contact & Hours Details */}
              <div className="space-y-3">
                <div className="rounded-xl bg-[#112438]/90 border border-slate-700/70 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-sky-300" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/90">
                      {t.hero.addressLabel}
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {t.port.addressFull}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#112438]/90 border border-slate-700/70 p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-sky-300" aria-hidden="true" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/90">
                        {t.hero.phoneLabel}
                      </p>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        dir="ltr"
                        className="inline-block text-sm font-medium text-white hover:text-sky-300 underline underline-offset-4 tabular-nums transition-colors"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#112438]/90 border border-slate-700/70 p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-sky-300" aria-hidden="true" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/90">
                        {t.hero.hoursLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-snug tabular-nums">
                        {t.port.hoursSummary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Aligned Action Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(t.whatsapp.defaultGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-[#15803D] text-white rounded-xl hover:bg-[#166534] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.whatsapp.portCta}</span>
                </a>
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-slate-600/90 bg-[#112438]/60 text-white rounded-xl hover:bg-white/10 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0 text-sky-300" />
                  <span className="truncate">{t.port.instagramCta}</span>
                </a>
              </div>
            </div>

            {/* Framed Animated Harbor Map */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl border border-slate-700/80 bg-[#112438] p-4 sm:p-5 flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
                    <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.port.mapHarbor}</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums" dir="ltr">
                    N° 13 &amp; 15
                  </span>
                </div>

                <div
                  dir="ltr"
                  className="flex-1 min-h-[200px] bg-[#0F2133] border border-slate-800/90 rounded-lg overflow-hidden flex items-center"
                >
                  <svg
                    viewBox="0 0 360 190"
                    role="img"
                    aria-label={t.port.mapHarbor}
                    className="w-full h-auto block"
                  >
                    <defs>
                      <clipPath id="harborClip">
                        <rect x="0" y="0" width="360" height="190" rx="8" />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#harborClip)">
                      <rect x="0" y="0" width="360" height="190" rx="8" fill="#0F2133" />

                      {/* Quay support pilings grounded in harbor water */}
                      <rect x="44" y="76" width="5" height="44" fill="#1B3148" />
                      <rect x="150" y="76" width="5" height="44" fill="#1B3148" />
                      <rect x="242" y="76" width="5" height="44" fill="#1B3148" />
                      <rect x="318" y="76" width="5" height="44" fill="#1B3148" />

                      <g className="animate-wave-slow">
                        <path
                          d="M0 115 Q45 103 90 115 T180 115 T270 115 T360 115 T450 115 T540 115 T630 115 T720 115 L720 205 L0 205 Z"
                          fill="#163A59"
                        />
                      </g>
                      <g className="animate-wave-medium">
                        <path
                          d="M0 129 Q45 119 90 129 T180 129 T270 129 T360 129 T450 129 T540 129 T630 129 T720 129 L720 205 L0 205 Z"
                          fill="#0E2E4A"
                          fillOpacity="0.65"
                        />
                        <path
                          d="M0 129 Q45 119 90 129 T180 129 T270 129 T360 129 T450 129 T540 129 T630 129 T720 129"
                          stroke="#38BDF8"
                          strokeOpacity="0.48"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </g>

                      {/* School 1 swimming right with tail wag */}
                      <g className="animate-harbor-fish">
                        <g className="animate-tail-wag">
                          <path d="M88 156 L78 148 L82 156 L78 164 Z" fill="#7DD3FC" fillOpacity="0.52" />
                        </g>
                        <path
                          d="M112 156 C105 149 95 149 86 154 L86 158 C95 163 105 163 112 156 Z"
                          fill="#7DD3FC"
                          fillOpacity="0.55"
                        />
                        <circle cx="106" cy="154.5" r="0.9" fill="#0F2133" />

                        <g className="animate-tail-wag-fast">
                          <path d="M120 165 L113 159 L116 165 L113 171 Z" fill="#7DD3FC" fillOpacity="0.38" />
                        </g>
                        <path
                          d="M135 165 C130 160 124 160 118 163.5 L118 166.5 C124 170 130 170 135 165 Z"
                          fill="#7DD3FC"
                          fillOpacity="0.4"
                        />
                        <circle cx="72" cy="152" r="1.4" fill="#BAE6FD" fillOpacity="0.5" className="animate-bubble-1" />
                        <circle cx="67" cy="158" r="1" fill="#BAE6FD" fillOpacity="0.45" className="animate-bubble-2" />
                      </g>

                      {/* School 2 swimming left */}
                      <g className="animate-harbor-fish-reverse">
                        <g transform="translate(150 144) scale(-1 1)">
                          <path
                            d="M22 0 C16 -5 8 -5 2 -1.5 L-6 -6 L-3 0 L-6 6 L2 1.5 C8 5 16 5 22 0 Z"
                            fill="#38BDF8"
                            fillOpacity="0.38"
                          />
                          <circle cx="17" cy="-1.2" r="0.8" fill="#0F2133" />
                        </g>
                      </g>

                      {/* Harbor mooring buoy */}
                      <g className="animate-buoy-bob">
                        <ellipse cx="182" cy="126" rx="5.5" ry="2.2" fill="#38BDF8" fillOpacity="0.35" />
                        <path d="M178 125 L180 116 L184 116 L186 125 Z" fill="#F97316" fillOpacity="0.85" />
                        <circle cx="182" cy="114.5" r="1.5" fill="#FDE68A" />
                      </g>

                      {/* Artisanal fishing boat centered on waterline */}
                      <g className="animate-boat-bob">
                        <path d="M250 122 L292 122 L286 132 L256 132 Z" fill="#38BDF8" />
                        <path d="M252 124 L290 124" stroke="#E0F2FE" strokeOpacity="0.6" strokeWidth="1" />
                        <line
                          x1="271"
                          y1="103"
                          x2="271"
                          y2="122"
                          stroke="#E2E8F0"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M272 104 L287 119 L272 119 Z"
                          fill="#F8FAFC"
                          fillOpacity="0.88"
                        />
                      </g>

                      {/* Harbor Quay Platform */}
                      <rect x="20" y="30" width="320" height="50" rx="5" fill="#1E354D" />
                      <rect x="26" y="39" width="76" height="32" rx="4" fill="#264360" />
                      <text
                        x="64"
                        y="58"
                        textAnchor="middle"
                        fill="#E2E8F0"
                        fontSize="8.5"
                        fontWeight="500"
                        fontFamily="Plus Jakarta Sans, IBM Plex Sans Arabic, Noto Sans Arabic, sans-serif"
                      >
                        {t.port.mapEntry}
                      </text>

                      {/* Quay label positioned cleanly above the dashed pedestrian path */}
                      <text
                        x="154"
                        y="50"
                        textAnchor="middle"
                        fill="#CBD5E1"
                        fontSize="8.5"
                        fontFamily="Plus Jakarta Sans, IBM Plex Sans Arabic, Noto Sans Arabic, sans-serif"
                      >
                        {t.port.mapQuay}
                      </text>
                      <line
                        x1="106"
                        y1="62"
                        x2="202"
                        y2="62"
                        stroke="#7DD3FC"
                        strokeDasharray="3 3"
                        strokeWidth="1.25"
                      />
                      <circle cx="202" cy="62" r="2.2" fill="#7DD3FC" />

                      <rect x="208" y="39" width="126" height="32" rx="4" fill="#0EA5E9" />
                      <text
                        x="271"
                        y="58.5"
                        textAnchor="middle"
                        fill="#0C1B2A"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="Plus Jakarta Sans, IBM Plex Sans Arabic, Noto Sans Arabic, sans-serif"
                      >
                        Dos Passos · 13 &amp; 15
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Compact Route Waypoint Legend */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-800/90 text-[11px] text-slate-300">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-200 font-medium">{t.port.mapEntry}</span>
                    <ArrowRight className={`w-3 h-3 text-sky-400 shrink-0 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                    <span className="text-slate-300">{t.port.mapQuay}</span>
                  </div>
                  <span className="font-semibold text-sky-300 tabular-nums" dir="ltr">
                    Dos Passos · 13 &amp; 15
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Zone 2: Practical Access Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
            {t.port.accessTips.map((tip, index) => {
              const TipIcon = index === 0 ? Footprints : index === 1 ? Car : Users;
              return (
                <div
                  key={tip.title}
                  className="rounded-xl bg-[#112438]/75 border border-slate-700/70 p-5 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0">
                      <TipIcon className="w-4 h-4 text-sky-300" aria-hidden="true" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">{tip.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{tip.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Zone 3: Practical Guest FAQs */}
          <div className="pt-6 border-t border-slate-800 space-y-4">
            <h4 className="text-sm font-semibold text-sky-300 inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.port.faqTitle}</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.port.faqs.map((item, idx) => (
                <div
                  key={item.q}
                  className="rounded-xl bg-[#0F2133] border border-slate-800 p-5 space-y-2"
                >
                  <span className="inline-block text-[11px] font-mono text-sky-300/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-medium text-white leading-snug">{item.q}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-12">
        <SeaWavesBand variant="port" />
      </div>
    </section>
  );
}
