import { Language } from './translations';

export interface ReservationEnhancementsCopy {
  stepDateGuests: string;
  stepServiceSlot: string;
  stepSeating: string;
  stepDishes: string;
  stepDetails: string;
  summaryDate: string;
  summaryTime: string;
  summaryGuests: string;
  summarySpace: string;
  summaryDishesLabel: string;
  summaryEstimatedTotal: string;
  dishesIntro: string;
  dishesOptionalTag: string;
  dishesShowPicker: string;
  dishesHidePicker: string;
  dishesSelectedCount: string;
  dishesClearAll: string;
  dishesAdd: string;
  dishesSoldOut: string;
  dishesNotePrefix: string;
  dishesAllCategory: string;
  lastTable: string;
  quickNotesLabel: string;
  quickNotes: string[];
  copyCode: string;
  copiedCode: string;
  availableTablesHint: string;
  noSlotsLeftHint: string;
  partyHint: string;
}

export const RESERVATION_ENHANCEMENTS: Record<Language, ReservationEnhancementsCopy> = {
  fr: {
    stepDateGuests: '01 · Date et convives',
    stepServiceSlot: '02 · Service et horaire',
    stepSeating: '03 · Choix de l’espace',
    stepDishes: '04 · Sélection des plats du menu',
    stepDetails: '05 · Vos coordonnées',
    summaryDate: 'Date',
    summaryTime: 'Heure',
    summaryGuests: 'Convives',
    summarySpace: 'Espace',
    summaryDishesLabel: 'Plats présélectionnés',
    summaryEstimatedTotal: 'Total estimé',
    dishesIntro:
      'Préparez votre table en indiquant vos envies de la carte (poissons grillés, fritures, paellas). Règlement sur place.',
    dishesOptionalTag: 'Optionnel',
    dishesShowPicker: 'Choisir des plats',
    dishesHidePicker: 'Masquer la carte',
    dishesSelectedCount: 'plat(s) choisi(s)',
    dishesClearAll: 'Tout effacer',
    dishesAdd: 'Ajouter',
    dishesSoldOut: 'Épuisé',
    dishesNotePrefix: 'Plats souhaités',
    dishesAllCategory: 'Tous',
    lastTable: 'Dernière table',
    quickNotesLabel: 'Précisions rapides (optionnel)',
    quickNotes: [
      'Vue sur le port',
      'Anniversaire',
      'Chaise bébé',
      'Sans gluten',
      'Poisson à partager',
    ],
    copyCode: 'Copier',
    copiedCode: 'Copié',
    availableTablesHint: 'disponible(s) sur ce créneau',
    noSlotsLeftHint: 'Créneau complet — choisissez une autre heure',
    partyHint: 'Groupes > 12 pers. : contactez-nous par téléphone',
  },
  en: {
    stepDateGuests: '01 · Date & guests',
    stepServiceSlot: '02 · Service & time',
    stepSeating: '03 · Seating area',
    stepDishes: '04 · Select dishes from the menu',
    stepDetails: '05 · Your details',
    summaryDate: 'Date',
    summaryTime: 'Time',
    summaryGuests: 'Guests',
    summarySpace: 'Area',
    summaryDishesLabel: 'Pre-selected dishes',
    summaryEstimatedTotal: 'Estimated total',
    dishesIntro:
      'Let the kitchen know your favorite dishes in advance (grilled fish, fried platters, paella). Pay at the restaurant.',
    dishesOptionalTag: 'Optional',
    dishesShowPicker: 'Select dishes',
    dishesHidePicker: 'Hide menu',
    dishesSelectedCount: 'dish(es) selected',
    dishesClearAll: 'Clear all',
    dishesAdd: 'Add',
    dishesSoldOut: 'Sold out',
    dishesNotePrefix: 'Requested dishes',
    dishesAllCategory: 'All',
    lastTable: 'Last table',
    quickNotesLabel: 'Quick preferences (optional)',
    quickNotes: [
      'Harbor view',
      'Birthday',
      'Baby chair',
      'Gluten-free',
      'Whole fish to share',
    ],
    copyCode: 'Copy',
    copiedCode: 'Copied',
    availableTablesHint: 'available for this slot',
    noSlotsLeftHint: 'Slot full — choose another time',
    partyHint: 'Groups over 12: please call us directly',
  },
  es: {
    stepDateGuests: '01 · Fecha y comensales',
    stepServiceSlot: '02 · Servicio y hora',
    stepSeating: '03 · Zona preferida',
    stepDishes: '04 · Selección de platos del menú',
    stepDetails: '05 · Tus datos',
    summaryDate: 'Fecha',
    summaryTime: 'Hora',
    summaryGuests: 'Personas',
    summarySpace: 'Zona',
    summaryDishesLabel: 'Platos preseleccionados',
    summaryEstimatedTotal: 'Total estimado',
    dishesIntro:
      'Adelanta tus platos favoritos de la carta (pescados a la brasa, frituras, paellas). Pago en el restaurante.',
    dishesOptionalTag: 'Opcional',
    dishesShowPicker: 'Elegir platos',
    dishesHidePicker: 'Ocultar carta',
    dishesSelectedCount: 'plato(s) elegido(s)',
    dishesClearAll: 'Borrar todo',
    dishesAdd: 'Añadir',
    dishesSoldOut: 'Agotado',
    dishesNotePrefix: 'Platos deseados',
    dishesAllCategory: 'Todos',
    lastTable: 'Última mesa',
    quickNotesLabel: 'Preferencias rápidas (opcional)',
    quickNotes: [
      'Vista al puerto',
      'Cumpleaños',
      'Trona bebé',
      'Sin gluten',
      'Pescado para compartir',
    ],
    copyCode: 'Copiar',
    copiedCode: 'Copiado',
    availableTablesHint: 'disponible(s) en este horario',
    noSlotsLeftHint: 'Horario completo — elige otra hora',
    partyHint: 'Grupos de más de 12: llámanos directamente',
  },
  ar: {
    stepDateGuests: '01 · التاريخ وعدد الأشخاص',
    stepServiceSlot: '02 · الفترة والتوقيت',
    stepSeating: '03 · اختيار الجلسة',
    stepDishes: '04 · اختيار أطباق القائمة',
    stepDetails: '05 · بياناتك الشخصية',
    summaryDate: 'التاريخ',
    summaryTime: 'الساعة',
    summaryGuests: 'الأشخاص',
    summarySpace: 'الجلسة',
    summaryDishesLabel: 'الأطباق المختارة',
    summaryEstimatedTotal: 'المجموع التقديري',
    dishesIntro:
      'يمكنك اختيار أطباقك المفضلة مسبقاً (أسماك مشوية، مقليات، باييلا) لتجهيز طاولتك. الدفع في المطعم.',
    dishesOptionalTag: 'اختياري',
    dishesShowPicker: 'اختيار الأطباق',
    dishesHidePicker: 'إخفاء القائمة',
    dishesSelectedCount: 'أطباق مختارة',
    dishesClearAll: 'مسح الكل',
    dishesAdd: 'إضافة',
    dishesSoldOut: 'غير متوفر',
    dishesNotePrefix: 'الأطباق المطلوبة',
    dishesAllCategory: 'الكل',
    lastTable: 'آخر طاولة',
    quickNotesLabel: 'تفضيلات سريعة (اختياري)',
    quickNotes: [
      'إطلالة على الميناء',
      'عيد ميلاد',
      'كرسي للأطفال',
      'بدون غلوتين',
      'سمكة كاملة للمشاركة',
    ],
    copyCode: 'نسخ',
    copiedCode: 'تم النسخ',
    availableTablesHint: 'متاحة في هذا التوقيت',
    noSlotsLeftHint: 'التوقيت ممتلئ — اختر ساعة أخرى',
    partyHint: 'للمجموعات أكثر من 12 شخصاً: يرجى الاتصال بنا',
  },
};
