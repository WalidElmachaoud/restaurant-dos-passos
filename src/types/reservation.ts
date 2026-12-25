import { Timestamp } from 'firebase/firestore';

export type MealService = 'dejeuner' | 'diner';

export type TimeSlot =
  | '12:30'
  | '13:15'
  | '14:00'
  | '15:00'
  | '19:30'
  | '20:15'
  | '21:00'
  | '21:45';

export type SeatingArea = 'terrasse_port' | 'salle_interieure' | 'comptoir_peche';

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type ReservationSource = 'web' | 'phone' | 'whatsapp' | 'walk_in';

export interface ReservationRecord {
  id: string;
  userId: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  date: string;
  mealService: MealService;
  timeSlot: TimeSlot;
  partySize: number;
  seatingArea: SeatingArea;
  specialRequests: string;
  status: ReservationStatus;
  confirmationCode: string;
  slotKey: string;
  tableNumber?: string;
  source?: ReservationSource;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface SlotAvailabilityRecord {
  id: string;
  date: string;
  timeSlot: TimeSlot;
  bookedTables: number;
  maxTables: number;
  isBlocked?: boolean;
}

export interface RestaurantSettings {
  maxTablesPerSlot: number;
  maxPartySize: number;
  bookingOpen: boolean;
  lunchOpen: boolean;
  dinnerOpen: boolean;
  noticeFr: string;
  noticeEn: string;
  noticeEs: string;
  noticeAr: string;
  updatedAt: Timestamp | null;
  updatedBy?: string;
}

export const DEFAULT_RESTAURANT_SETTINGS: RestaurantSettings = {
  maxTablesPerSlot: 14,
  maxPartySize: 12,
  bookingOpen: true,
  lunchOpen: true,
  dinnerOpen: true,
  noticeFr: '',
  noticeEn: '',
  noticeEs: '',
  noticeAr: '',
  updatedAt: null,
};

export type DailyCatchUnit = 'piece' | 'portion' | 'kg';
export type DailyCatchStatus = 'available' | 'limited' | 'sold_out';

export interface DailyCatchRecord {
  id: string;
  speciesFr: string;
  speciesEn: string;
  speciesEs: string;
  speciesAr: string;
  originFr: string;
  originEn: string;
  originEs: string;
  originAr: string;
  preparationFr: string;
  preparationEn: string;
  preparationEs: string;
  preparationAr: string;
  priceMad: number;
  unit: DailyCatchUnit;
  status: DailyCatchStatus;
  sortOrder: number;
  updatedAt: Timestamp | null;
}

export type MenuItemCategory = 'fritures' | 'grilles' | 'paellas' | 'desserts';

export interface MenuItemRecord {
  id: string;
  nameFr: string;
  nameEn: string;
  nameEs: string;
  nameAr: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionEs: string;
  descriptionAr: string;
  noteFr: string;
  noteEn: string;
  noteEs: string;
  noteAr: string;
  category: MenuItemCategory;
  priceMad: number;
  glutenFree: boolean;
  shareable: boolean;
  available: boolean;
  sortOrder: number;
  updatedAt: Timestamp | null;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  role: 'manager';
  createdAt: Timestamp | null;
}

export const MAX_TABLES_PER_SLOT = 14;
export const ADMIN_EMAIL = 'walidelmachaoud@gmail.com';
export const SETTINGS_DOC_ID = 'config';

export const TIME_SLOTS_BY_SERVICE: Record<MealService, readonly TimeSlot[]> = {
  dejeuner: ['12:30', '13:15', '14:00', '15:00'],
  diner: ['19:30', '20:15', '21:00', '21:45'],
};

export const SEATING_AREA_LABELS: Record<SeatingArea, { label: string; detail: string }> = {
  terrasse_port: {
    label: 'Terrasse Vue Port',
    detail: 'Au bord des barques artisanales',
  },
  salle_interieure: {
    label: 'Salle Intérieure',
    detail: 'Ambiance conviviale & abritée',
  },
  comptoir_peche: {
    label: 'Près de l’Étal du Jour',
    detail: 'Vue directe sur la sélection de poissons',
  },
};

export const STATUS_LABELS: Record<
  ReservationStatus,
  { label: string; toneClass: string }
> = {
  pending: {
    label: 'En attente',
    toneClass: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  confirmed: {
    label: 'Confirmée',
    toneClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  },
  cancelled: {
    label: 'Annulée',
    toneClass: 'text-slate-600 bg-slate-100 border-slate-200',
  },
  completed: {
    label: 'Honorée',
    toneClass: 'text-sky-800 bg-sky-50 border-sky-200',
  },
};

// Blueprint-synchronized validation constants
export const VALIDATION_RULES = {
  guestNameMin: 2,
  guestNameMax: 80,
  phoneRegex: /^[+0-9\s\-()]{8,24}$/,
  emailMin: 5,
  emailMax: 120,
  specialRequestsMax: 300,
  tableNumberMax: 16,
  minPartySize: 1,
  maxPartySize: 24,
  maxTablesMin: 1,
  maxTablesMax: 50,
  noticeMax: 200,
  priceMadMin: 1,
  priceMadMax: 5000,
  menuNameMin: 2,
  menuNameMax: 100,
  menuDescMax: 260,
  menuNoteMax: 60,
  sortOrderMax: 200,
};

export function buildSlotKey(date: string, timeSlot: TimeSlot): string {
  return `${date}_${timeSlot.replace(':', '')}`;
}

export function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `DP-${suffix}`;
}

export const DEFAULT_CATCH_SEED: Array<Omit<DailyCatchRecord, 'id' | 'updatedAt'>> = [
  {
    speciesFr: 'Dorade Royale',
    speciesEn: 'Royal Sea Bream',
    speciesEs: 'Dorada Real',
    speciesAr: 'سمك الدوراد الملكي',
    originFr: 'Côtes de Tanger',
    originEn: 'Tangier coast',
    originEs: 'Costas de Tánger',
    originAr: 'سواحل طنجة',
    preparationFr: 'Grillée à la braise ou au four',
    preparationEn: 'Charcoal-grilled or baked',
    preparationEs: 'A la brasa o al horno',
    preparationAr: 'شواء على الفحم أو بالفرن',
    priceMad: 110,
    unit: 'piece',
    status: 'available',
    sortOrder: 1,
  },
  {
    speciesFr: 'Loup de Mer Sauvage',
    speciesEn: 'Wild Sea Bass',
    speciesEs: 'Lubina Salvaje',
    speciesAr: 'سمك القاروص البري',
    originFr: 'Détroit de Gibraltar',
    originEn: 'Strait of Gibraltar',
    originEs: 'Estrecho de Gibraltar',
    originAr: 'مضيق جبل طارق',
    preparationFr: 'Grillé au gros sel et romarin',
    preparationEn: 'Grilled with sea salt and rosemary',
    preparationEs: 'A la parrilla con sal marina y romero',
    preparationAr: 'مشوي بالملح وإكليل الجبل',
    priceMad: 140,
    unit: 'piece',
    status: 'limited',
    sortOrder: 2,
  },
  {
    speciesFr: 'Sole de Ligne',
    speciesEn: 'Line-Caught Sole',
    speciesEs: 'Lenguado de Anzuelo',
    speciesAr: 'سمك موسى (الصول)',
    originFr: 'Barques artisanales',
    originEn: 'Artisanal boats',
    originEs: 'Barcas artesanales',
    originAr: 'قوارب الصيد التقليدي',
    preparationFr: 'Meunière au beurre citronné ou grillée',
    preparationEn: 'Pan-seared lemon butter or grilled',
    preparationEs: 'A la meunière o a la plancha',
    preparationAr: 'مقلي بالزبدة أو مشوي',
    priceMad: 130,
    unit: 'piece',
    status: 'available',
    sortOrder: 3,
  },
  {
    speciesFr: 'Gambas & Calamars',
    speciesEn: 'Fresh Prawns & Calamari',
    speciesEs: 'Gambas y Calamares',
    speciesAr: 'قمرون وكالامار طازج',
    originFr: 'Quai n° 13 du port',
    originEn: 'Harbor Pier 13',
    originEs: 'Muelle n° 13 del puerto',
    originAr: 'رصيف 13 بالميناء',
    preparationFr: 'Pil-pil à l’ail ou friture légère',
    preparationEn: 'Garlic pil-pil or lightly fried',
    preparationEs: 'Al pil-pil o fritura ligera',
    preparationAr: 'بيل-بيل بالثوم أو مقلي',
    priceMad: 95,
    unit: 'portion',
    status: 'available',
    sortOrder: 4,
  },
];
