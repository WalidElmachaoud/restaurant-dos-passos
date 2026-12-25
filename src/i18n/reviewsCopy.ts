import { Language } from './translations';

export interface ReviewsCopy {
  sectionEyebrow: string;
  headline: string;
  subtitle: string;
  verifiedLabel: string;
  googleMapsLabel: string;
  reviewsCountSuffix: string;
  filterAll: string;
  filterFishPort: string;
  fishPortTag: string;
  noFishFilterMatches: string;
  showAllReviews: string;
  viewAuthorProfile: string;
  noTextReview: string;
  readMoreOnMaps: string;
  leaveReviewCta: string;
  openDirectionsCta: string;
  mapTitle: string;
  loadingText: string;
  fallbackTitle: string;
  fallbackDescription: string;
  noReviewsYet: string;
  apiNote: string;
  errorTitle: string;
  errorDescription: string;
}

export const REVIEWS_COPY: Record<Language, ReviewsCopy> = {
  fr: {
    sectionEyebrow: 'Avis vérifiés · Google Maps',
    headline: 'Ce que disent nos clients sur nos poissons frais du port',
    subtitle:
      'Retours authentiques publiés en direct sur Google Maps par les visiteurs du Restaurant Dos Passos au Port de Pêche de Tanger.',
    verifiedLabel: 'Avis vérifiés Google',
    googleMapsLabel: 'Google Maps',
    reviewsCountSuffix: 'avis sur Google',
    filterAll: 'Tous les avis',
    filterFishPort: 'Poissons & Port',
    fishPortTag: 'Poissons & Port',
    noFishFilterMatches:
      'Aucun des derniers avis affichés ne contient explicitement les mots « poisson » ou « port ».',
    showAllReviews: 'Afficher tous les avis',
    viewAuthorProfile: 'Voir le profil Google de',
    noTextReview: 'Note attribuée sans commentaire écrit.',
    readMoreOnMaps: 'Voir tous les avis sur Google Maps',
    leaveReviewCta: 'Laisser un avis Google',
    openDirectionsCta: 'Ouvrir l’itinéraire',
    mapTitle: 'Localisation vérifiée sur Google Maps',
    loadingText: 'Chargement des avis vérifiés Google Maps…',
    fallbackTitle: 'Consultez nos avis vérifiés sur Google Maps',
    fallbackDescription:
      'Retrouvez l’ensemble des notes et témoignages clients sur la fraîcheur de nos poissons du port directement sur notre fiche Google Maps.',
    noReviewsYet:
      'Les avis détaillés ne sont pas disponibles pour le moment. Vous pouvez consulter tous les retours directement sur Google Maps.',
    apiNote:
      'Sélection en direct des avis positifs (4★ et 5★) publiés sur Google Maps — consultez l’ensemble des avis directement sur Google.',
    errorTitle: 'Avis temporairement indisponibles',
    errorDescription:
      'Impossible de récupérer les avis en direct pour le moment. Consultez notre fiche officielle Google Maps pour lire tous les témoignages.',
  },
  en: {
    sectionEyebrow: 'Verified Reviews · Google Maps',
    headline: 'What our guests say about our fresh harbor fish',
    subtitle:
      'Authentic reviews loaded live from Google Maps from guests visiting Restaurant Dos Passos at Tangier’s fishing port.',
    verifiedLabel: 'Verified Google Reviews',
    googleMapsLabel: 'Google Maps',
    reviewsCountSuffix: 'reviews on Google',
    filterAll: 'All reviews',
    filterFishPort: 'Fish & Harbor',
    fishPortTag: 'Fish & Harbor',
    noFishFilterMatches:
      'None of the latest displayed reviews explicitly mention “fish” or “port/harbor”.',
    showAllReviews: 'Show all reviews',
    viewAuthorProfile: 'View Google profile of',
    noTextReview: 'Rating submitted without a written comment.',
    readMoreOnMaps: 'See all reviews on Google Maps',
    leaveReviewCta: 'Leave a Google review',
    openDirectionsCta: 'Get directions',
    mapTitle: 'Verified location on Google Maps',
    loadingText: 'Loading verified Google Maps reviews…',
    fallbackTitle: 'Explore our verified reviews on Google Maps',
    fallbackDescription:
      'Read all ratings and guest stories about our fresh Tangier harbor seafood directly on our Google Maps listing.',
    noReviewsYet:
      'Detailed reviews are currently unavailable. You can view every guest review directly on Google Maps.',
    apiNote:
      'Live highlight of positive reviews (4★ and 5★) from Google Maps — read all reviews directly on Google.',
    errorTitle: 'Reviews temporarily unavailable',
    errorDescription:
      'We couldn’t load live reviews right now. Visit our official Google Maps listing to read all guest feedback.',
  },
  es: {
    sectionEyebrow: 'Reseñas verificadas · Google Maps',
    headline: 'Lo que dicen nuestros clientes del pescado fresco del puerto',
    subtitle:
      'Reseñas auténticas cargadas en directo desde Google Maps por quienes visitan el Restaurante Dos Passos en el puerto pesquero de Tánger.',
    verifiedLabel: 'Reseñas verificadas de Google',
    googleMapsLabel: 'Google Maps',
    reviewsCountSuffix: 'reseñas en Google',
    filterAll: 'Todas las reseñas',
    filterFishPort: 'Pescado y Puerto',
    fishPortTag: 'Pescado y Puerto',
    noFishFilterMatches:
      'Ninguna de las últimas reseñas mostradas menciona explícitamente «pescado» o «puerto».',
    showAllReviews: 'Ver todas las reseñas',
    viewAuthorProfile: 'Ver perfil de Google de',
    noTextReview: 'Valoración sin comentario escrito.',
    readMoreOnMaps: 'Ver todas las reseñas en Google Maps',
    leaveReviewCta: 'Dejar una reseña en Google',
    openDirectionsCta: 'Cómo llegar',
    mapTitle: 'Ubicación verificada en Google Maps',
    loadingText: 'Cargando reseñas verificadas de Google Maps…',
    fallbackTitle: 'Consulta nuestras reseñas verificadas en Google Maps',
    fallbackDescription:
      'Lee todas las valoraciones y opiniones sobre nuestro pescado fresco del puerto directamente en nuestra ficha de Google Maps.',
    noReviewsYet:
      'Las reseñas detalladas no están disponibles en este momento. Puedes ver todas en Google Maps.',
    apiNote:
      'Selección en directo de reseñas positivas (4★ y 5★) en Google Maps — consulta todas las opiniones directamente en Google.',
    errorTitle: 'Reseñas temporalmente no disponibles',
    errorDescription:
      'No se pudieron cargar las reseñas en directo. Visita nuestra ficha oficial de Google Maps para ver todas las opiniones.',
  },
  ar: {
    sectionEyebrow: 'تقييمات موثقة · خرائط Google',
    headline: 'آراء زبائننا حول الأسماك الطازجة في ميناء طنجة',
    subtitle:
      'تقييمات حقيقية ومباشرة من خرائط Google لزوار مطعم دوس باسوس بميناء الصيد التقليدي في طنجة.',
    verifiedLabel: 'تقييمات موثقة من Google',
    googleMapsLabel: 'خرائط Google',
    reviewsCountSuffix: 'تقييم على Google',
    filterAll: 'جميع التقييمات',
    filterFishPort: 'السمك والميناء',
    fishPortTag: 'السمك والميناء',
    noFishFilterMatches:
      'لا تتضمن أحدث التقييمات المعروضة حالياً كلمتي «سمك» أو «ميناء» بشكل مباشر.',
    showAllReviews: 'عرض جميع التقييمات',
    viewAuthorProfile: 'عرض ملف Google الخاص بـ',
    noTextReview: 'تقييم بالنجوم بدون تعليق مكتوب.',
    readMoreOnMaps: 'عرض جميع التقييمات على خرائط Google',
    leaveReviewCta: 'أضف تقييمك على Google',
    openDirectionsCta: 'عرض الاتجاهات',
    mapTitle: 'الموقع الموثق على خرائط Google',
    loadingText: 'جارٍ تحميل التقييمات الموثقة من خرائط Google…',
    fallbackTitle: 'اطلع على تقييماتنا الموثقة على خرائط Google',
    fallbackDescription:
      'اقرأ جميع التقييمات وشهادات الزبائن حول طزاجة أسماكنا القادمة من ميناء طنجة مباشرة عبر صفحتنا على خرائط Google.',
    noReviewsYet:
      'التقييمات التفصيلية غير متوفرة حالياً. يمكنك الاطلاع على جميع الآراء مباشرة عبر خرائط Google.',
    apiNote:
      'عرض مباشر للتقييمات الإيجابية (4 و5 نجوم) من خرائط Google — ويمكنك الاطلاع على جميع الآراء مباشرة عبر Google.',
    errorTitle: 'التقييمات غير متوفرة مؤقتاً',
    errorDescription:
      'تعذر تحميل التقييمات المباشرة حالياً. تفضل بزيارة صفحتنا الرسمية على خرائط Google لقراءة كافة الآراء.',
  },
};
