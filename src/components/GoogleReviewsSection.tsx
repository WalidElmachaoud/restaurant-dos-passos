import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ExternalLink,
  Fish,
  MapPin,
  MessageSquarePlus,
  Navigation,
  RefreshCw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useLanguage } from '../i18n/LanguageContext';
import { REVIEWS_COPY } from '../i18n/reviewsCopy';

interface GoogleAuthorAttribution {
  displayName: string;
  uri?: string | null;
  photoURI?: string | null;
}

interface GoogleReviewItem {
  id: string;
  rating: number;
  text: string;
  relativePublishTimeDescription: string;
  publishTimeMs?: number;
  author: GoogleAuthorAttribution;
  mentionsFishOrPort: boolean;
}

interface PlaceReviewSnapshot {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number } | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsURI: string;
  reviews: GoogleReviewItem[];
}

type ReviewFilter = 'all' | 'fish_port';

const TANGIER_PORT_BIAS = { lat: 35.7886, lng: -5.81 };
const FISH_PORT_KEYWORDS = [
  'poisson',
  'poissons',
  'port',
  'frais',
  'fraiche',
  'fraîche',
  'fraicheur',
  'fraîcheur',
  'dorade',
  'friture',
  'paella',
  'calamar',
  'crevette',
  'gambas',
  'sardine',
  'sole',
  'bar ',
  'loup',
  'pêche',
  'peche',
  'mer ',
  'grille',
  'grillé',
  'fish',
  'seafood',
  'harbor',
  'harbour',
  'fresh',
  'fried',
  'shrimp',
  'squid',
  'pescado',
  'marisco',
  'puerto',
  'fresco',
  'fresca',
  'fritura',
  'سمك',
  'أسماك',
  'الأسماك',
  'ميناء',
  'الميناء',
  'طازج',
  'طازجة',
  'سردين',
  'كلامار',
  'روبيان',
  'بحر',
  'مشوي',
];

function hasFishOrPortMention(text: string): boolean {
  if (!text) return false;
  const normalized = text.toLowerCase();
  return FISH_PORT_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

function isQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  const upper = message.toUpperCase();
  return (
    upper.includes('429') ||
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA') ||
    upper.includes('OVERQUOTA')
  );
}

function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return 'G';
  const parts = cleaned.split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join('');
}

function normalizeLocation(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined
): { lat: number; lng: number } | null {
  if (!loc) return null;
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const latLng = loc as google.maps.LatLng;
    return { lat: latLng.lat(), lng: latLng.lng() };
  }
  const literal = loc as google.maps.LatLngLiteral;
  if (typeof literal.lat === 'number' && typeof literal.lng === 'number') {
    return { lat: literal.lat, lng: literal.lng };
  }
  return null;
}

function mapPlaceToSnapshot(place: google.maps.places.Place): PlaceReviewSnapshot {
  const reviewsRaw = place.reviews ?? [];
  const reviews: GoogleReviewItem[] = reviewsRaw.map((rev, index) => {
    const text = rev.text ?? '';
    const displayName = rev.authorAttribution?.displayName ?? 'Google User';
    return {
      id: `${place.id ?? 'place'}-${index}-${displayName}`,
      rating: typeof rev.rating === 'number' ? rev.rating : 0,
      text,
      relativePublishTimeDescription: rev.relativePublishTimeDescription ?? '',
      publishTimeMs: rev.publishTime ? rev.publishTime.getTime() : undefined,
      author: {
        displayName,
        uri: rev.authorAttribution?.uri ?? null,
        photoURI: rev.authorAttribution?.photoURI ?? null,
      },
      mentionsFishOrPort: hasFishOrPortMention(text),
    };
  });

  return {
    placeId: place.id ?? '',
    displayName: place.displayName ?? RESTAURANT_INFO.fullName,
    formattedAddress: place.formattedAddress ?? '',
    location: normalizeLocation(place.location),
    rating: typeof place.rating === 'number' ? place.rating : null,
    userRatingCount:
      typeof place.userRatingCount === 'number' ? place.userRatingCount : null,
    googleMapsURI: place.googleMapsURI ?? RESTAURANT_INFO.mapsUrl,
    reviews,
  };
}

function StarRatingRow({
  rating,
  size = 'sm',
}: {
  rating: number;
  size?: 'sm' | 'md';
}) {
  const rounded = Math.round(Math.max(0, Math.min(5, rating)));
  const iconClass = size === 'md' ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-3.5 h-3.5';

  return (
    <span
      className="inline-flex items-center gap-0.5"
      dir="ltr"
      aria-label={`${rating.toFixed(1)} / 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconClass} ${
            star <= rounded
              ? 'text-amber-500 fill-amber-500'
              : 'text-slate-300 fill-slate-100'
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function ReviewAvatar({ author }: { author: GoogleAuthorAttribution }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (author.photoURI && !imgFailed) {
    return (
      <img
        src={author.photoURI}
        alt={author.displayName}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 bg-slate-100"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-10 h-10 rounded-full bg-[#0C4A6E]/10 text-[#0C4A6E] border border-[#0C4A6E]/20 inline-flex items-center justify-center text-xs font-semibold shrink-0"
    >
      {getInitials(author.displayName)}
    </span>
  );
}

function GoogleReviewsFallback({
  errorMode = false,
}: {
  errorMode?: boolean;
}) {
  const { language, isRtl } = useLanguage();
  const copy = REVIEWS_COPY[language];

  return (
    <section
      id="avis"
      className="py-16 lg:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p
              className={`text-xs font-medium text-[#0C4A6E] ${
                isRtl ? '' : 'tracking-wide'
              }`}
            >
              {copy.sectionEyebrow}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {errorMode ? copy.errorTitle : copy.fallbackTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {errorMode ? copy.errorDescription : copy.fallbackDescription}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0C4A6E] rounded-xl hover:bg-[#075985] transition-colors whitespace-nowrap"
            >
              <span>{copy.readMoreOnMaps}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleReviewsLive() {
  const { language, isRtl } = useLanguage();
  const copy = REVIEWS_COPY[language];
  const placesLib = useMapsLibrary('places');
  const placesLibRef = useRef(placesLib);
  placesLibRef.current = placesLib;
  const placesReady = placesLib !== null;

  const cacheRef = useRef<Record<string, PlaceReviewSnapshot>>({});
  const inFlightRef = useRef<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const [snapshot, setSnapshot] = useState<PlaceReviewSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorOccurred, setErrorOccurred] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('all');

  useEffect(() => {
    if (!placesReady || !placesLibRef.current) return;

    const requestKey = `dos-passos:${language}`;

    // Reuse cached response when switching back to a language already loaded
    const cached = cacheRef.current[requestKey];
    if (cached) {
      setSnapshot(cached);
      setErrorOccurred(false);
      setLoading(false);
      return;
    }

    // Prevent React StrictMode double-mounts or failed loops from retrying
    if (
      inFlightRef.current === requestKey ||
      lastFetchedKeyRef.current === requestKey
    ) {
      return;
    }

    inFlightRef.current = requestKey;
    setLoading(true);
    setErrorOccurred(false);

    const { Place } = placesLibRef.current;

    const fetchPlaceReviews = async () => {
      const requestedFields = [
        'id',
        'displayName',
        'formattedAddress',
        'location',
        'rating',
        'userRatingCount',
        'reviews',
        'googleMapsURI',
      ];

      const { places } = await Place.searchByText({
        textQuery: 'Restaurant Dos Passos Port de Pêche Tanger',
        fields: requestedFields,
        includedType: 'restaurant',
        locationBias: TANGIER_PORT_BIAS,
        maxResultCount: 1,
        language,
        region: 'MA',
      });

      const foundPlace = places?.[0];
      if (!foundPlace) {
        return null;
      }

      // If searchByText returned the place without populated reviews, perform one fetchFields call
      if (!foundPlace.reviews || foundPlace.reviews.length === 0) {
        try {
          await foundPlace.fetchFields({ fields: requestedFields });
        } catch (fieldErr) {
          if (isQuotaError(fieldErr)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          // Preserve partial place details if fetchFields itself fails
        }
      }

      return mapPlaceToSnapshot(foundPlace);
    };

    fetchPlaceReviews()
      .then((result) => {
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (result) {
          cacheRef.current[requestKey] = result;
          setSnapshot(result);
          setErrorOccurred(false);
        } else {
          setSnapshot(null);
          setErrorOccurred(false);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorOccurred(true);
        setLoading(false);
      });
  }, [placesReady, language]);

  const positiveReviews = useMemo(() => {
    if (!snapshot) return [];
    return snapshot.reviews
      .filter((rev) => rev.rating >= 4)
      .sort((a, b) => b.rating - a.rating);
  }, [snapshot]);

  const fishPortCount = useMemo(() => {
    return positiveReviews.filter((rev) => rev.mentionsFishOrPort).length;
  }, [positiveReviews]);

  const visibleReviews = useMemo(() => {
    if (activeFilter === 'fish_port') {
      return positiveReviews.filter((rev) => rev.mentionsFishOrPort);
    }
    return positiveReviews;
  }, [positiveReviews, activeFilter]);

  const mapsListingUrl = snapshot?.googleMapsURI || RESTAURANT_INFO.mapsUrl;

  if (errorOccurred && !snapshot) {
    return <GoogleReviewsFallback errorMode />;
  }

  return (
    <section
      id="avis"
      className="py-16 lg:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Section Header + Live Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p
              className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#0C4A6E] ${
                isRtl ? '' : 'tracking-wide'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.sectionEyebrow}</span>
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0C1B2A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.headline}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {snapshot && snapshot.rating !== null ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-center gap-5 shrink-0">
              <div className="space-y-1">
                <p
                  className="font-display text-4xl font-semibold text-[#0C1B2A] tabular-nums leading-none"
                  dir="ltr"
                >
                  {snapshot.rating.toFixed(1)}
                </p>
                <StarRatingRow rating={snapshot.rating} size="sm" />
              </div>
              <div className="border-s border-slate-200 ps-5 space-y-1">
                <p className="text-sm font-semibold text-[#0C1B2A]">
                  {copy.verifiedLabel}
                </p>
                {snapshot.userRatingCount !== null && (
                  <p className="text-xs text-slate-600 tabular-nums">
                    <span dir="ltr">{snapshot.userRatingCount}</span>{' '}
                    {copy.reviewsCountSuffix}
                  </p>
                )}
              </div>
            </div>
          ) : loading ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 flex items-center gap-3 text-sm text-slate-600 shrink-0">
              <RefreshCw
                className="w-4 h-4 animate-spin text-[#0C4A6E] shrink-0"
                aria-hidden="true"
              />
              <span>{copy.loadingText}</span>
            </div>
          ) : null}
        </div>

        {/* Filter Controls + Direct Google Actions */}
        {snapshot && positiveReviews.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={copy.verifiedLabel}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F8FAFC] border border-slate-200 w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#0C4A6E] text-white'
                    : 'text-slate-600 hover:text-[#0C1B2A]'
                }`}
              >
                {copy.filterAll}{' '}
                <span className="tabular-nums opacity-80" dir="ltr">
                  ({positiveReviews.length})
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'fish_port'}
                onClick={() => setActiveFilter('fish_port')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === 'fish_port'
                    ? 'bg-[#0C4A6E] text-white'
                    : 'text-slate-600 hover:text-[#0C1B2A]'
                }`}
              >
                <Fish className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.filterFishPort}</span>
                <span className="tabular-nums opacity-80" dir="ltr">
                  ({fishPortCount})
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={mapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#0C1B2A] bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <MessageSquarePlus
                  className="w-4 h-4 text-[#0C4A6E] shrink-0"
                  aria-hidden="true"
                />
                <span>{copy.leaveReviewCta}</span>
              </a>
            </div>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && !snapshot && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4 animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 w-28 bg-slate-200 rounded" />
                    <div className="h-3 w-20 bg-slate-200 rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-slate-200 rounded" />
                  <div className="h-3 w-5/6 bg-slate-200 rounded" />
                  <div className="h-3 w-2/3 bg-slate-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Verified Reviews Grid + Live Map */}
        {snapshot && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left / Main: Verified Reviews */}
            <div className="lg:col-span-7 space-y-5">
              {positiveReviews.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {copy.noReviewsYet}
                  </p>
                  <a
                    href={mapsListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-xl hover:bg-[#075985] transition-colors"
                  >
                    <span>{copy.readMoreOnMaps}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              ) : visibleReviews.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {copy.noFishFilterMatches}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0C4A6E] bg-white border border-[#0C4A6E]/25 rounded-lg hover:bg-sky-50 transition-colors cursor-pointer"
                  >
                    {copy.showAllReviews}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-2xl border border-slate-200 bg-[#F8FAFC]/70 hover:bg-white transition-colors p-5 sm:p-6 space-y-4"
                    >
                      {/* Mandatory Google Author Attribution Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <ReviewAvatar author={review.author} />
                          <div className="min-w-0 space-y-0.5">
                            {review.author.uri ? (
                              <a
                                href={review.author.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${copy.viewAuthorProfile} ${review.author.displayName}`}
                                className="block text-sm font-semibold text-[#0C1B2A] hover:text-[#0C4A6E] hover:underline underline-offset-2 truncate transition-colors"
                              >
                                {review.author.displayName}
                              </a>
                            ) : (
                              <p className="text-sm font-semibold text-[#0C1B2A] truncate">
                                {review.author.displayName}
                              </p>
                            )}
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <StarRatingRow rating={review.rating} size="sm" />
                              {review.relativePublishTimeDescription && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{review.relativePublishTimeDescription}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <span className="text-[11px] font-medium text-slate-500 shrink-0">
                          {copy.googleMapsLabel}
                        </span>
                      </div>

                      {/* Review Text */}
                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          review.text ? 'text-slate-700' : 'text-slate-500 italic'
                        }`}
                      >
                        {review.text || copy.noTextReview}
                      </p>

                      {/* Bottom Attribution Line */}
                      <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                        {review.mentionsFishOrPort ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#0C4A6E]">
                            <Fish className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{copy.fishPortTag}</span>
                          </span>
                        ) : (
                          <span className="text-slate-500">{copy.verifiedLabel}</span>
                        )}

                        {review.author.uri && (
                          <a
                            href={review.author.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0C4A6E] transition-colors"
                          >
                            <span>{copy.googleMapsLabel}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500">{copy.apiNote}</p>
                <a
                  href={mapsListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C4A6E] hover:text-[#075985] underline underline-offset-4 whitespace-nowrap"
                >
                  <span>{copy.readMoreOnMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Interactive Verified Google Map */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#0C4A6E]">
                      {copy.mapTitle}
                    </p>
                    <p className="text-sm font-semibold text-[#0C1B2A] truncate">
                      {snapshot.displayName}
                    </p>
                  </div>
                  <MapPin
                    className="w-4 h-4 text-[#0C4A6E] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {snapshot.location && (
                  <div className="h-72 sm:h-80 w-full bg-slate-100">
                    <GoogleMap
                      defaultCenter={snapshot.location}
                      defaultZoom={16}
                      mapId="DEMO_MAP_ID"
                      gestureHandling="cooperative"
                      disableDefaultUI={false}
                      mapTypeControl={false}
                      streetViewControl={false}
                      fullscreenControl={false}
                      internalUsageAttributionIds={[
                        'gmp_mcp_codeassist_v1_aistudio',
                      ]}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <AdvancedMarker
                        position={snapshot.location}
                        title={snapshot.displayName}
                      >
                        <Pin
                          background="#0C4A6E"
                          borderColor="#0C1B2A"
                          glyphColor="#FFFFFF"
                        />
                      </AdvancedMarker>
                    </GoogleMap>
                  </div>
                )}

                <div className="p-5 space-y-4">
                  {snapshot.formattedAddress && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {snapshot.formattedAddress}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={mapsListingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-xl hover:bg-[#075985] transition-colors whitespace-nowrap"
                    >
                      <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{copy.openDirectionsCta}</span>
                    </a>
                    <a
                      href={mapsListingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0C1B2A] bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      <MessageSquarePlus
                        className="w-4 h-4 text-[#0C4A6E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.leaveReviewCta}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* If loaded cleanly with 0 matching place returned */}
        {!loading && !snapshot && !errorOccurred && (
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              {copy.noReviewsYet}
            </p>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-xl hover:bg-[#075985] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.readMoreOnMaps}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function GoogleReviewsSection({
  apiKeyConfigured,
}: {
  apiKeyConfigured: boolean;
}) {
  if (!apiKeyConfigured) {
    return <GoogleReviewsFallback />;
  }
  return <GoogleReviewsLive />;
}
