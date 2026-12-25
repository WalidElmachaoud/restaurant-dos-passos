import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  BookOpen,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Fish,
  LogOut,
  Mail,
  MessageSquare,
  Minus,
  Moon,
  Phone,
  Plus,
  Printer,
  Sun,
  User as UserIcon,
  Users,
  Utensils,
  X,
  XCircle,
} from 'lucide-react';
import { MENU_CATEGORIES, MenuCategory, RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurantData';
import { WhatsAppIcon } from './WhatsAppButton';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import { useMenuItems, useRestaurantSettings } from '../hooks/useRestaurantData';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import { RESERVATION_ENHANCEMENTS } from '../i18n/reservationEnhancements';
import { Language, TranslationSchema } from '../i18n/translations';
import {
  MealService,
  ReservationRecord,
  ReservationSource,
  ReservationStatus,
  STATUS_LABELS,
  SeatingArea,
  SlotAvailabilityRecord,
  TIME_SLOTS_BY_SERVICE,
  TimeSlot,
  VALIDATION_RULES,
  buildSlotKey,
  generateConfirmationCode,
} from '../types/reservation';

export type ReservationTab = 'book' | 'mine';

interface ReservationSectionProps {
  activeTab: ReservationTab;
  onTabChange: (tab: ReservationTab) => void;
  prefillNote?: string;
  onClearPrefillNote?: () => void;
  prefillSeatingArea?: SeatingArea | null;
}

const LOCALE_BY_LANG: Record<Language, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  es: 'es-ES',
  ar: 'ar-MA',
};

function getDateISO(offsetDays = 0): string {
  const target = new Date();
  target.setDate(target.getDate() + offsetDays);
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekendISO(): string {
  const now = new Date();
  const day = now.getDay();
  const daysUntilSaturday = day === 6 ? 7 : (6 - day + 7) % 7;
  return getDateISO(daysUntilSaturday === 0 ? 7 : daysUntilSaturday);
}

function isSlotInPast(selectedDate: string, slot: TimeSlot): boolean {
  const today = getDateISO(0);
  if (selectedDate !== today) return false;
  const now = new Date();
  const [hStr, mStr] = slot.split(':');
  const slotMinutes = Number(hStr) * 60 + Number(mStr);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return slotMinutes <= nowMinutes + 15;
}

function getInitialBookingState(): {
  date: string;
  service: MealService;
  slot: TimeSlot;
} {
  const today = getDateISO(0);
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const lunchAvailable = TIME_SLOTS_BY_SERVICE.dejeuner.find((slot) => {
    const [h, m] = slot.split(':').map(Number);
    return h * 60 + m > nowMinutes + 15;
  });
  if (lunchAvailable) {
    return { date: today, service: 'dejeuner', slot: lunchAvailable };
  }

  const dinnerAvailable = TIME_SLOTS_BY_SERVICE.diner.find((slot) => {
    const [h, m] = slot.split(':').map(Number);
    return h * 60 + m > nowMinutes + 15;
  });
  if (dinnerAvailable) {
    return { date: today, service: 'diner', slot: dinnerAvailable };
  }

  return { date: getDateISO(1), service: 'dejeuner', slot: '13:15' };
}

function formatLocalizedDate(isoDate: string, language: Language): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(LOCALE_BY_LANG[language], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

function downloadReservationICS(
  res: ReservationRecord,
  t: TranslationSchema
): void {
  const [year, month, day] = res.date.split('-');
  const [hour, minute] = res.timeSlot.split(':');
  const startLocal = `${year}${month}${day}T${hour}${minute}00`;
  const endHourNum = (Number(hour) + 2) % 24;
  const endLocal = `${year}${month}${day}T${String(endHourNum).padStart(2, '0')}${minute}00`;
  const ics = t.reservation.ics;
  const guestUnit =
    res.partySize > 1 ? t.reservation.personPlural : t.reservation.personSingular;

  const description = [
    `${ics.ref}: ${res.confirmationCode}`,
    `${ics.guests}: ${res.partySize} ${guestUnit}`,
    `${ics.space}: ${t.reservation.seatingAreas[res.seatingArea].label}`,
    res.specialRequests ? `${ics.note}: ${res.specialRequests}` : '',
    `${ics.phone}: ${RESTAURANT_INFO.phoneDisplay}`,
    `${ics.map}: ${RESTAURANT_INFO.mapsUrl}`,
  ]
    .filter(Boolean)
    .join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Restaurant Dos Passos//Tangier//EN',
    'BEGIN:VEVENT',
    `UID:${res.confirmationCode}@dospassos-tanger`,
    `DTSTART:${startLocal}`,
    `DTEND:${endLocal}`,
    `SUMMARY:${ics.summaryPrefix} (${res.confirmationCode})`,
    `LOCATION:${t.port.addressFull}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Dos-Passos-${res.confirmationCode}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ReservationSection({
  activeTab,
  onTabChange,
  prefillNote,
  onClearPrefillNote,
  prefillSeatingArea,
}: ReservationSectionProps) {
  const { language, t, isRtl } = useLanguage();
  const { settings } = useRestaurantSettings();
  const { items: liveMenuItems } = useMenuItems();
  const dbCopy = ADMIN_DB_COPY[language];
  const enh = RESERVATION_ENHANCEMENTS[language];
  const initialBooking = useMemo(() => getInitialBookingState(), []);

  const dailyNotice = useMemo(() => {
    const raw =
      language === 'ar'
        ? settings.noticeAr
        : language === 'es'
        ? settings.noticeEs
        : language === 'en'
        ? settings.noticeEn
        : settings.noticeFr;
    return raw.trim();
  }, [language, settings.noticeAr, settings.noticeEn, settings.noticeEs, settings.noticeFr]);

  const effectiveMaxParty = Math.max(
    VALIDATION_RULES.minPartySize,
    Math.min(VALIDATION_RULES.maxPartySize, settings.maxPartySize)
  );

  // Auth state
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Form state
  const [date, setDate] = useState<string>(initialBooking.date);
  const [mealService, setMealService] = useState<MealService>(initialBooking.service);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(initialBooking.slot);
  const [partySize, setPartySize] = useState<number>(2);
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('terrasse_port');
  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [dishPickerOpen, setDishPickerOpen] = useState<boolean>(true);
  const [dishCategory, setDishCategory] = useState<MenuCategory>('all');
  const [selectedDishes, setSelectedDishes] = useState<Record<string, number>>({});

  // Feedback & confirmation
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [confirmedReservation, setConfirmedReservation] =
    useState<ReservationRecord | null>(null);

  // Availability for selected date
  const [slotMap, setSlotMap] = useState<Record<string, SlotAvailabilityRecord>>({});
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Guest reservations
  const [myReservations, setMyReservations] = useState<ReservationRecord[]>([]);
  const [loadingMine, setLoadingMine] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState<string>('');
  const [busyReservationId, setBusyReservationId] = useState<string | null>(null);
  const [listFeedback, setListFeedback] = useState<string | null>(null);

  const minDate = useMemo(() => getDateISO(0), []);
  const tomorrowDate = useMemo(() => getDateISO(1), []);
  const weekendDate = useMemo(() => getWeekendISO(), []);
  const maxDate = useMemo(() => getDateISO(30), []);

  // Apply prefilled dish/fish note from MenuSection
  useEffect(() => {
    if (!prefillNote) return;
    setConfirmedReservation(null);
    setSpecialRequests((prev) => {
      if (prev.includes(prefillNote)) return prev;
      const combined = prev.trim() ? `${prefillNote} · ${prev.trim()}` : prefillNote;
      return combined.slice(0, VALIDATION_RULES.specialRequestsMax);
    });
  }, [prefillNote]);

  // Apply prefilled seating space from PortStorySection
  useEffect(() => {
    if (!prefillSeatingArea) return;
    setConfirmedReservation(null);
    setSeatingArea(prefillSeatingArea);
  }, [prefillSeatingArea]);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (currentUser) {
        if (currentUser.displayName) {
          const fallbackName = currentUser.displayName.slice(0, VALIDATION_RULES.guestNameMax);
          setGuestName((prev) => prev || fallbackName);
        }
        if (currentUser.email) {
          const fallbackEmail = currentUser.email.slice(0, VALIDATION_RULES.emailMax);
          setGuestEmail((prev) => prev || fallbackEmail);
        }
      } else {
        setMyReservations([]);
      }
    });

    return unsubscribe;
  }, []);

  // Keep mealService aligned with live settings open flags
  useEffect(() => {
    if (mealService === 'dejeuner' && !settings.lunchOpen && settings.dinnerOpen) {
      setMealService('diner');
    } else if (mealService === 'diner' && !settings.dinnerOpen && settings.lunchOpen) {
      setMealService('dejeuner');
    }
  }, [mealService, settings.dinnerOpen, settings.lunchOpen]);

  // Clamp partySize if admin reduces maxPartySize
  useEffect(() => {
    setPartySize((prev) => Math.min(prev, effectiveMaxParty));
  }, [effectiveMaxParty]);

  // Keep timeSlot synced with selected service and non-past availability
  useEffect(() => {
    const validSlots = TIME_SLOTS_BY_SERVICE[mealService];
    const currentValid = validSlots.includes(timeSlot) && !isSlotInPast(date, timeSlot);
    if (!currentValid) {
      const nextUpcoming = validSlots.find((s) => !isSlotInPast(date, s));
      if (nextUpcoming) {
        setTimeSlot(nextUpcoming);
      } else if (!validSlots.includes(timeSlot)) {
        setTimeSlot(validSlots[0]);
      }
    }
  }, [date, mealService, timeSlot]);

  // Live slot availability for selected date (zero PII)
  useEffect(() => {
    if (!date) return;
    setLoadingSlots(true);
    const path = 'slotAvailability';
    const q = query(collection(db, path), where('date', '==', date), limit(16));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const next: Record<string, SlotAvailabilityRecord> = {};
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          next[docSnap.id] = {
            id: docSnap.id,
            date: String(data.date ?? date),
            timeSlot: data.timeSlot as TimeSlot,
            bookedTables: Number(data.bookedTables ?? 0),
            maxTables: Number(data.maxTables ?? settings.maxTablesPerSlot),
            isBlocked: Boolean(data.isBlocked),
          };
        });
        setSlotMap(next);
        setLoadingSlots(false);
      },
      (error) => {
        setLoadingSlots(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [date, settings.maxTablesPerSlot]);

  // Load guest reservations
  const fetchMyReservations = useCallback(async (uid: string) => {
    setLoadingMine(true);
    const path = 'reservations';
    try {
      const q = query(collection(db, path), where('userId', '==', uid), limit(30));
      const snapshot = await getDocs(q);
      const records: ReservationRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          userId: String(d.userId ?? ''),
          guestName: String(d.guestName ?? ''),
          guestPhone: String(d.guestPhone ?? ''),
          guestEmail: String(d.guestEmail ?? ''),
          date: String(d.date ?? ''),
          mealService: (d.mealService as MealService) || 'dejeuner',
          timeSlot: (d.timeSlot as TimeSlot) || '13:15',
          partySize: Number(d.partySize ?? 2),
          seatingArea: (d.seatingArea as SeatingArea) || 'terrasse_port',
          specialRequests: String(d.specialRequests ?? ''),
          status: (d.status as ReservationStatus) || 'pending',
          confirmationCode: String(d.confirmationCode ?? ''),
          slotKey: String(d.slotKey ?? ''),
          tableNumber: d.tableNumber ? String(d.tableNumber) : undefined,
          source: d.source ? (d.source as ReservationSource) : undefined,
          createdAt: d.createdAt ?? null,
          updatedAt: d.updatedAt ?? null,
        };
      });
      records.sort((a, b) => {
        const dateCmp = b.date.localeCompare(a.date);
        if (dateCmp !== 0) return dateCmp;
        return b.timeSlot.localeCompare(a.timeSlot);
      });
      setMyReservations(records);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingMine(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    if (activeTab === 'mine') {
      void fetchMyReservations(user.uid);
    }
  }, [activeTab, authReady, fetchMyReservations, user]);

  const handleGoogleSignIn = async (): Promise<User | null> => {
    setAuthBusy(true);
    setFormError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return cred.user;
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      if (message.includes('popup-closed-by-user')) {
        setFormError(t.reservation.errors.authCancelled);
      } else {
        setFormError(t.reservation.errors.authOpenFailed);
      }
      return null;
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const validateBookingForm = (): string | null => {
    const trimmedName = guestName.trim();
    const trimmedPhone = guestPhone.trim();
    const trimmedEmail = guestEmail.trim();
    const trimmedNotes = specialRequests.trim();

    if (!date || date < minDate || date > maxDate) {
      return t.reservation.errors.invalidDate;
    }
    if (isSlotInPast(date, timeSlot)) {
      return t.reservation.errors.pastSlot;
    }
    if (
      trimmedName.length < VALIDATION_RULES.guestNameMin ||
      trimmedName.length > VALIDATION_RULES.guestNameMax
    ) {
      return t.reservation.errors.invalidName;
    }
    if (!VALIDATION_RULES.phoneRegex.test(trimmedPhone)) {
      return t.reservation.errors.invalidPhone;
    }
    if (
      trimmedEmail.length < VALIDATION_RULES.emailMin ||
      trimmedEmail.length > VALIDATION_RULES.emailMax ||
      !trimmedEmail.includes('@') ||
      !trimmedEmail.includes('.')
    ) {
      return t.reservation.errors.invalidEmail;
    }
    if (!settings.bookingOpen) {
      return dbCopy.bookingClosed.title;
    }
    if (
      (mealService === 'dejeuner' && !settings.lunchOpen) ||
      (mealService === 'diner' && !settings.dinnerOpen)
    ) {
      return dbCopy.bookingClosed.serviceClosed;
    }
    if (
      !Number.isInteger(partySize) ||
      partySize < VALIDATION_RULES.minPartySize ||
      partySize > effectiveMaxParty
    ) {
      return t.reservation.errors.invalidPartySize;
    }
    if (trimmedNotes.length > VALIDATION_RULES.specialRequestsMax) {
      return t.reservation.errors.notesTooLong;
    }

    const slotKey = buildSlotKey(date, timeSlot);
    const slotDoc = slotMap[slotKey];
    const currentBooked = slotDoc?.bookedTables ?? 0;
    const effectiveMaxTables = slotDoc?.maxTables ?? settings.maxTablesPerSlot;
    if (slotDoc?.isBlocked) {
      return dbCopy.blockedSlot;
    }
    if (currentBooked >= effectiveMaxTables) {
      return t.reservation.errors.slotFull;
    }

    return null;
  };

  const handleSubmitBooking = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    const validationError = validateBookingForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await handleGoogleSignIn();
      if (!activeUser) return;
    }

    if (!activeUser.emailVerified) {
      setFormError(t.reservation.errors.emailNotVerified);
      return;
    }

    setSubmitting(true);
    const slotKey = buildSlotKey(date, timeSlot);
    const slotRef = doc(db, 'slotAvailability', slotKey);
    const reservationRef = doc(collection(db, 'reservations'));
    const confirmationCode = generateConfirmationCode();

    try {
      const slotSnap = await getDoc(slotRef);
      const slotData = slotSnap.exists() ? slotSnap.data() : null;
      const currentBooked = slotData ? Number(slotData.bookedTables ?? 0) : 0;
      const effectiveMaxTables = Math.max(
        VALIDATION_RULES.maxTablesMin,
        Math.min(
          VALIDATION_RULES.maxTablesMax,
          slotData ? Number(slotData.maxTables ?? settings.maxTablesPerSlot) : settings.maxTablesPerSlot
        )
      );

      if (slotData?.isBlocked === true) {
        setFormError(dbCopy.bookingClosed.serviceClosed);
        setSubmitting(false);
        return;
      }

      if (currentBooked >= effectiveMaxTables) {
        setFormError(t.reservation.errors.slotJustFilled);
        setSubmitting(false);
        return;
      }

      const batch = writeBatch(db);

      if (slotSnap.exists()) {
        batch.update(slotRef, {
          bookedTables: currentBooked + 1,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(slotRef, {
          date,
          timeSlot,
          bookedTables: 1,
          maxTables: effectiveMaxTables,
          isBlocked: false,
          updatedAt: serverTimestamp(),
        });
      }

      const finalSpecialRequests = combinedSpecialRequests.slice(
        0,
        VALIDATION_RULES.specialRequestsMax
      );

      const payload = {
        userId: activeUser.uid,
        guestName: guestName.trim().slice(0, VALIDATION_RULES.guestNameMax),
        guestPhone: guestPhone.trim().slice(0, 24),
        guestEmail: guestEmail.trim().slice(0, VALIDATION_RULES.emailMax),
        date,
        mealService,
        timeSlot,
        partySize,
        seatingArea,
        specialRequests: finalSpecialRequests,
        status: 'pending' as const,
        confirmationCode,
        slotKey,
        source: 'web' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      batch.set(reservationRef, payload);

      await batch.commit();

      setConfirmedReservation({
        id: reservationRef.id,
        ...payload,
        createdAt: null,
        updatedAt: null,
      });
      setSpecialRequests('');
      setSelectedDishes({});
      onClearPrefillNote?.();
    } catch (error) {
      setFormError(t.reservation.errors.saveFailed);
      handleFirestoreError(error, OperationType.WRITE, `reservations/${reservationRef.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveNote = async (reservation: ReservationRecord) => {
    const trimmed = editingNoteText.trim().slice(0, VALIDATION_RULES.specialRequestsMax);
    setBusyReservationId(reservation.id);
    setListFeedback(null);
    const resRef = doc(db, 'reservations', reservation.id);
    try {
      const batch = writeBatch(db);
      batch.update(resRef, {
        specialRequests: trimmed,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setEditingNoteId(null);
      setListFeedback(t.reservation.mine.noteSaved);
      if (user) {
        await fetchMyReservations(user.uid);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const handleCancelGuestReservation = async (reservation: ReservationRecord) => {
    if (reservation.status === 'cancelled' || reservation.status === 'completed') return;
    setBusyReservationId(reservation.id);
    setListFeedback(null);

    const resRef = doc(db, 'reservations', reservation.id);
    const slotRef = doc(db, 'slotAvailability', reservation.slotKey);

    try {
      const slotSnap = await getDoc(slotRef);
      const batch = writeBatch(db);
      batch.update(resRef, {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });

      if (slotSnap.exists()) {
        const currentBooked = Number(slotSnap.data().bookedTables ?? 0);
        if (currentBooked > 0) {
          batch.update(slotRef, {
            bookedTables: currentBooked - 1,
            updatedAt: serverTimestamp(),
          });
        }
      }

      await batch.commit();
      setListFeedback(`${t.reservation.mine.bookingCancelled} (${reservation.confirmationCode})`);
      if (user) {
        await fetchMyReservations(user.uid);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const buildConfirmationWhatsAppHref = (res: ReservationRecord): string => {
    const msg = t.whatsapp.bookingSummaryTemplate
      .replace('{code}', res.confirmationCode)
      .replace('{date}', res.date)
      .replace('{time}', res.timeSlot)
      .replace('{guests}', String(res.partySize))
      .replace('{area}', t.reservation.seatingAreas[res.seatingArea].label)
      .replace('{name}', res.guestName);
    return buildWhatsAppUrl(msg);
  };

  const validateQuickWhatsApp = (): string | null => {
    const trimmedName = guestName.trim();
    const trimmedPhone = guestPhone.trim();
    if (!date || date < minDate || date > maxDate) {
      return t.reservation.errors.invalidDate;
    }
    if (isSlotInPast(date, timeSlot)) {
      return t.reservation.errors.pastSlot;
    }
    if (!settings.bookingOpen) {
      return dbCopy.bookingClosed.title;
    }
    if (
      (mealService === 'dejeuner' && !settings.lunchOpen) ||
      (mealService === 'diner' && !settings.dinnerOpen)
    ) {
      return dbCopy.bookingClosed.serviceClosed;
    }
    const slotDoc = slotMap[buildSlotKey(date, timeSlot)];
    if (slotDoc?.isBlocked) {
      return dbCopy.blockedSlot;
    }
    if ((slotDoc?.bookedTables ?? 0) >= (slotDoc?.maxTables ?? settings.maxTablesPerSlot)) {
      return t.reservation.errors.slotFull;
    }
    if (
      trimmedName.length < VALIDATION_RULES.guestNameMin ||
      trimmedName.length > VALIDATION_RULES.guestNameMax
    ) {
      return t.reservation.errors.invalidName;
    }
    if (!VALIDATION_RULES.phoneRegex.test(trimmedPhone)) {
      return t.reservation.errors.invalidPhone;
    }
    return null;
  };

  const menuCatalog = useMemo(() => {
    const parsePriceMad = (priceText: string): number => {
      const match = priceText.match(/\d+/);
      return match ? Number(match[0]) : 0;
    };

    if (liveMenuItems.length === 0) {
      return t.menu.items.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        priceLabel: item.price,
        priceMad: parsePriceMad(item.price),
        available: true,
      }));
    }

    return liveMenuItems.map((item) => {
      const localizedName =
        language === 'ar'
          ? item.nameAr
          : language === 'es'
          ? item.nameEs
          : language === 'en'
          ? item.nameEn
          : item.nameFr;
      return {
        id: item.id,
        name: localizedName || item.nameFr,
        category: item.category,
        priceLabel: `${item.priceMad} DH`,
        priceMad: item.priceMad,
        available: item.available !== false,
      };
    });
  }, [language, liveMenuItems, t.menu.items]);

  const filteredMenuCatalog = useMemo(() => {
    if (dishCategory === 'all') return menuCatalog;
    return menuCatalog.filter((item) => item.category === dishCategory);
  }, [dishCategory, menuCatalog]);

  const selectedDishEntries = useMemo(() => {
    return Object.entries(selectedDishes)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const dish = menuCatalog.find((item) => item.id === id);
        return dish ? { dish, qty } : null;
      })
      .filter(
        (entry): entry is { dish: (typeof menuCatalog)[number]; qty: number } =>
          entry !== null
      );
  }, [menuCatalog, selectedDishes]);

  const selectedDishesCount = useMemo(
    () => selectedDishEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [selectedDishEntries]
  );

  const selectedDishesTotalMad = useMemo(
    () =>
      selectedDishEntries.reduce(
        (sum, entry) => sum + entry.dish.priceMad * entry.qty,
        0
      ),
    [selectedDishEntries]
  );

  const dishesSummaryText = useMemo(() => {
    if (selectedDishEntries.length === 0) return '';
    const itemsText = selectedDishEntries
      .map(({ dish, qty }) => (qty > 1 ? `${qty}× ${dish.name}` : dish.name))
      .join(', ');
    const totalText =
      selectedDishesTotalMad > 0 ? ` (~${selectedDishesTotalMad} DH)` : '';
    return `${enh.dishesNotePrefix} : ${itemsText}${totalText}`;
  }, [enh.dishesNotePrefix, selectedDishEntries, selectedDishesTotalMad]);

  const combinedSpecialRequests = useMemo(() => {
    const manual = specialRequests.trim();
    if (dishesSummaryText && manual) {
      return `${dishesSummaryText} · ${manual}`;
    }
    return dishesSummaryText || manual;
  }, [dishesSummaryText, specialRequests]);

  const adjustDishQuantity = (dishId: string, delta: number) => {
    setSelectedDishes((prev) => {
      const nextQty = Math.max(0, Math.min(12, (prev[dishId] ?? 0) + delta));
      const next = { ...prev };
      if (nextQty === 0) {
        delete next[dishId];
      } else {
        next[dishId] = nextQty;
      }
      return next;
    });
  };

  const quickWhatsAppHref = useMemo(() => {
    const notesSuffix = combinedSpecialRequests
      ? ` ${t.reservation.notesLabel}: ${combinedSpecialRequests}`
      : '';
    const msg = dbCopy.quickWhatsApp.messageTemplate
      .replace('{date}', date)
      .replace('{time}', timeSlot)
      .replace('{guests}', String(partySize))
      .replace('{area}', t.reservation.seatingAreas[seatingArea].label)
      .replace('{name}', guestName.trim())
      .replace('{phone}', guestPhone.trim())
      .replace('{notes}', notesSuffix);
    return buildWhatsAppUrl(msg);
  }, [
    combinedSpecialRequests,
    date,
    dbCopy.quickWhatsApp.messageTemplate,
    guestName,
    guestPhone,
    partySize,
    seatingArea,
    t.reservation.notesLabel,
    t.reservation.seatingAreas,
    timeSlot,
  ]);

  const toggleQuickNote = (chip: string) => {
    setSpecialRequests((prev) => {
      const parts = prev
        .split('·')
        .map((p) => p.trim())
        .filter(Boolean);
      const exists = parts.some((p) => p.toLowerCase() === chip.toLowerCase());
      const nextParts = exists
        ? parts.filter((p) => p.toLowerCase() !== chip.toLowerCase())
        : [...parts, chip];
      return nextParts.join(' · ').slice(0, VALIDATION_RULES.specialRequestsMax);
    });
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const currentServiceSlots = TIME_SLOTS_BY_SERVICE[mealService];
  const selectedSlotKey = buildSlotKey(date, timeSlot);
  const selectedSlotDoc = slotMap[selectedSlotKey];
  const selectedSlotBooked = selectedSlotDoc?.bookedTables ?? 0;
  const selectedSlotMax = selectedSlotDoc?.maxTables ?? settings.maxTablesPerSlot;
  const selectedSlotBlocked = Boolean(selectedSlotDoc?.isBlocked);
  const selectedSlotRemaining = Math.max(0, selectedSlotMax - selectedSlotBooked);
  const selectedSlotUnavailable =
    selectedSlotBlocked || selectedSlotRemaining === 0 || isSlotInPast(date, timeSlot);
  const activeUpcomingCount = myReservations.filter(
    (r) => r.status === 'pending' || r.status === 'confirmed'
  ).length;

  return (
    <section
      id="reservation"
      className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-3 max-w-2xl">
            <p
              className={`text-xs font-medium text-[#0C4A6E] ${
                isRtl ? '' : 'tracking-wide'
              }`}
            >
              {t.reservation.sectionEyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0C1B2A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.reservation.headline}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.reservation.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label={t.reservation.sectionEyebrow}
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'book'}
                onClick={() => onTabChange('book')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'book'
                    ? 'bg-white text-[#0C1B2A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0C1B2A]'
                }`}
              >
                <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.reservation.tabs.book}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'mine'}
                onClick={() => onTabChange('mine')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'mine'
                    ? 'bg-white text-[#0C1B2A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0C1B2A]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.reservation.tabs.mine}</span>
                {user && activeUpcomingCount > 0 && (
                  <span
                    dir="ltr"
                    className="ms-0.5 text-[11px] font-semibold tabular-nums text-[#0C4A6E]"
                  >
                    ({activeUpcomingCount})
                  </span>
                )}
              </button>
            </div>

            {authReady && user && (
              <button
                type="button"
                onClick={handleSignOut}
                title={user.email ?? ''}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#0C1B2A] border border-slate-200 rounded-lg bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.reservation.signOut}</span>
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: BOOKING FORM OR CONFIRMATION */}
        {activeTab === 'book' && (
          <div className="space-y-6">
            {dailyNotice && (
              <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm text-[#0C4A6E] flex items-center gap-3">
                <Fish className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{dailyNotice}</span>
              </div>
            )}

            {!settings.bookingOpen && !confirmedReservation ? (
              <div className="max-w-xl mx-auto bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 text-center space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A]">
                  {dbCopy.bookingClosed.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {dbCopy.bookingClosed.desc}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    dir="ltr"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(t.whatsapp.defaultGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] rounded-lg hover:bg-[#166534]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : confirmedReservation ? (
              <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm shadow-slate-900/5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-slate-300 pb-6">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{t.reservation.confirmation.badge}</span>
                    </div>
                    <h3 className="font-display text-3xl font-semibold text-[#0C1B2A]">
                      {t.reservation.confirmation.title}
                    </h3>
                  </div>

                  <div className="text-start sm:text-end space-y-1">
                    <span className="block text-xs text-slate-500">
                      {t.reservation.confirmation.reference}
                    </span>
                    <div className="inline-flex items-center gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-lg font-semibold text-[#0C4A6E] tabular-nums"
                      >
                        {confirmedReservation.confirmationCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyCode(confirmedReservation.confirmationCode)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-md border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 hover:text-[#0C1B2A] transition-colors cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                            <span>{enh.copiedCode}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>{enh.copyCode}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">
                      {t.reservation.confirmation.date}
                    </span>
                    <span className="font-semibold text-[#0C1B2A] capitalize">
                      {formatLocalizedDate(confirmedReservation.date, language)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">
                      {t.reservation.confirmation.time}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-block font-semibold text-[#0C1B2A] tabular-nums"
                    >
                      {confirmedReservation.timeSlot}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">
                      {t.reservation.confirmation.guests}
                    </span>
                    <span className="font-semibold text-[#0C1B2A] tabular-nums">
                      {confirmedReservation.partySize}{' '}
                      {confirmedReservation.partySize > 1
                        ? t.reservation.personPlural
                        : t.reservation.personSingular}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">
                      {t.reservation.confirmation.space}
                    </span>
                    <span className="font-semibold text-[#0C1B2A]">
                      {
                        t.reservation.seatingAreas[confirmedReservation.seatingArea]
                          .label
                      }
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1">
                  <p>
                    <strong className="text-[#0C1B2A]">
                      {t.reservation.confirmation.holder}
                    </strong>{' '}
                    {confirmedReservation.guestName} (
                    <span dir="ltr">{confirmedReservation.guestPhone}</span>)
                  </p>
                  {confirmedReservation.specialRequests && (
                    <p>
                      <strong className="text-[#0C1B2A]">
                        {t.reservation.confirmation.noteLabel}
                      </strong>{' '}
                      {confirmedReservation.specialRequests}
                    </p>
                  )}
                  <p>
                    <strong className="text-[#0C1B2A]">
                      {t.reservation.confirmation.statusLabel}
                    </strong>{' '}
                    {t.reservation.confirmation.statusDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onTabChange('mine')}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
                    >
                      {t.reservation.confirmation.viewMine}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmedReservation(null)}
                      className="px-4 py-2.5 text-sm font-medium text-[#0C1B2A] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      {t.reservation.confirmation.newRequest}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildConfirmationWhatsAppHref(confirmedReservation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#15803D] rounded-lg hover:bg-[#166534] transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>{t.whatsapp.confirmationCta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadReservationICS(confirmedReservation, t)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0C4A6E] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>{t.reservation.confirmation.addToCalendar}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-[#0C1B2A] cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>{t.reservation.confirmation.print}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitBooking}
                noValidate
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm shadow-slate-900/5">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-2 text-xs font-semibold text-[#0C4A6E]"
                      >
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{enh.stepDateGuests}</span>
                      </label>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          { label: t.reservation.presets.today, value: minDate },
                          { label: t.reservation.presets.tomorrow, value: tomorrowDate },
                          { label: t.reservation.presets.saturday, value: weekendDate },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setDate(preset.value)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                              date === preset.value
                                ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                                : 'bg-white text-slate-600 border-slate-200 hover:text-[#0C1B2A]'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <input
                        id="booking-date"
                        type="date"
                        dir="ltr"
                        min={minDate}
                        max={maxDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:border-[#0C4A6E]"
                      />

                      <div className="flex items-center justify-between h-11 px-2 bg-white border border-slate-300 rounded-lg">
                        <span className="flex items-center gap-1.5 ps-1.5 text-xs text-slate-500">
                          <Users className="w-4 h-4 text-[#0C4A6E]" />
                          <span>{t.reservation.guestsLabel}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="−"
                            onClick={() =>
                              setPartySize((prev) =>
                                Math.max(VALIDATION_RULES.minPartySize, prev - 1)
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-md text-[#0C1B2A] hover:bg-slate-100 font-semibold cursor-pointer"
                          >
                            −
                          </button>
                          <span className="text-sm font-semibold text-[#0C1B2A] tabular-nums min-w-[4rem] text-center">
                            {partySize}{' '}
                            {partySize > 1
                              ? t.reservation.personPlural
                              : t.reservation.personSingular}
                          </span>
                          <button
                            type="button"
                            aria-label="+"
                            onClick={() =>
                              setPartySize((prev) =>
                                Math.min(effectiveMaxParty, prev + 1)
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-md text-[#0C1B2A] hover:bg-slate-100 font-semibold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="capitalize font-medium text-slate-600">
                        {formatLocalizedDate(date, language)}
                      </span>
                      <span>{enh.partyHint}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C4A6E]">
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{enh.stepServiceSlot}</span>
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(['dejeuner', 'diner'] as const).map((svc) => {
                        const active = mealService === svc;
                        const serviceOpen =
                          svc === 'dejeuner' ? settings.lunchOpen : settings.dinnerOpen;
                        const ServiceIcon = svc === 'dejeuner' ? Sun : Moon;
                        return (
                          <button
                            key={svc}
                            type="button"
                            disabled={!serviceOpen}
                            onClick={() => setMealService(svc)}
                            className={`px-4 py-3 text-start rounded-xl border transition-colors ${
                              !serviceOpen
                                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                                : active
                                ? 'bg-[#0C4A6E] text-white border-[#0C4A6E] cursor-pointer'
                                : 'bg-white text-[#0C1B2A] border-slate-200 hover:border-slate-300 cursor-pointer'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                              <ServiceIcon
                                className={`w-4 h-4 shrink-0 ${
                                  !serviceOpen
                                    ? 'text-slate-400'
                                    : active
                                    ? 'text-sky-200'
                                    : 'text-[#0C4A6E]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{t.reservation.services[svc].label}</span>
                            </span>
                            <span
                              dir="ltr"
                              className={`block text-xs tabular-nums mt-0.5 ${
                                !serviceOpen
                                  ? 'text-slate-400'
                                  : active
                                  ? 'text-sky-100'
                                  : 'text-slate-500'
                              }`}
                            >
                              {serviceOpen
                                ? t.reservation.services[svc].hours
                                : dbCopy.blockedSlot}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-xs font-semibold text-[#0C1B2A]">
                        <Clock className="w-4 h-4 text-[#0C4A6E]" />
                        <span>{t.reservation.timeSlotLabel}</span>
                      </span>
                      {loadingSlots && (
                        <span className="text-xs text-slate-500">
                          {t.reservation.updatingSlots}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {currentServiceSlots.map((slot) => {
                        const slotKey = buildSlotKey(date, slot);
                        const slotDoc = slotMap[slotKey];
                        const booked = slotDoc?.bookedTables ?? 0;
                        const maxTables = slotDoc?.maxTables ?? settings.maxTablesPerSlot;
                        const blocked = Boolean(slotDoc?.isBlocked);
                        const remaining = Math.max(0, maxTables - booked);
                        const pastSlot = isSlotInPast(date, slot);
                        const isUnavailable = blocked || remaining === 0 || pastSlot;
                        const selected = timeSlot === slot && !isUnavailable;

                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={isUnavailable}
                            onClick={() => setTimeSlot(slot)}
                            className={`px-3 py-3 rounded-xl border text-center transition-colors ${
                              isUnavailable
                                ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                : selected
                                ? 'bg-[#0C1B2A] border-[#0C1B2A] text-white cursor-pointer'
                                : 'bg-white border-slate-200 text-[#0C1B2A] hover:border-[#0C4A6E] cursor-pointer'
                            }`}
                          >
                            <span
                              dir="ltr"
                              className="block text-sm font-semibold tabular-nums"
                            >
                              {slot}
                            </span>
                            <span
                              className={`block text-[11px] tabular-nums mt-0.5 ${
                                isUnavailable
                                  ? 'text-slate-400'
                                  : selected
                                  ? 'text-sky-200'
                                  : remaining <= 2
                                  ? 'text-amber-700 font-medium'
                                  : 'text-slate-500'
                              }`}
                            >
                              {pastSlot
                                ? t.reservation.slotPast
                                : blocked
                                ? dbCopy.blockedSlot
                                : remaining === 0
                                ? t.reservation.slotFull
                                : remaining === 1
                                ? enh.lastTable
                                : `${remaining} ${t.reservation.slotTablesSuffix}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C4A6E]">
                      <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{enh.stepSeating}</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(Object.keys(t.reservation.seatingAreas) as SeatingArea[]).map(
                        (areaKey) => {
                          const selected = seatingArea === areaKey;
                          const area = t.reservation.seatingAreas[areaKey];
                          const AreaIcon =
                            areaKey === 'terrasse_port'
                              ? Compass
                              : areaKey === 'comptoir_peche'
                              ? Fish
                              : Utensils;
                          return (
                            <button
                              key={areaKey}
                              type="button"
                              onClick={() => setSeatingArea(areaKey)}
                              className={`relative p-3.5 text-start rounded-xl border transition-all cursor-pointer ${
                                selected
                                  ? 'bg-sky-50/60 border-[#0C4A6E] ring-1 ring-[#0C4A6E]'
                                  : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <span className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0C1B2A]">
                                <span className="inline-flex items-center gap-1.5">
                                  <AreaIcon className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                                  <span>{area.label}</span>
                                </span>
                                {selected && (
                                  <Check className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                                )}
                              </span>
                              <span className="block text-[11px] text-slate-600 mt-1 leading-snug">
                                {area.detail}
                              </span>
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                  {/* Step 04: Menu Dish Pre-Selection */}
                  <div className="space-y-3.5 pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C4A6E]">
                          <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{enh.stepDishes}</span>
                          {selectedDishesCount > 0 && (
                            <span
                              dir="ltr"
                              className="text-[11px] font-semibold tabular-nums text-[#0C1B2A]"
                            >
                              ({selectedDishesCount})
                            </span>
                          )}
                        </span>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {enh.dishesIntro}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {selectedDishesCount > 0 && (
                          <button
                            type="button"
                            onClick={() => setSelectedDishes({})}
                            className="text-xs font-medium text-slate-500 hover:text-rose-700 transition-colors cursor-pointer"
                          >
                            {enh.dishesClearAll}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setDishPickerOpen((prev) => !prev)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0C4A6E] bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>
                            {dishPickerOpen ? enh.dishesHidePicker : enh.dishesShowPicker}
                          </span>
                          {dishPickerOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {dishPickerOpen && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {MENU_CATEGORIES.map((cat) => {
                            const active = dishCategory === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setDishCategory(cat.id)}
                                className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                                  active
                                    ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                                    : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:text-[#0C1B2A]'
                                }`}
                              >
                                {cat.id === 'all'
                                  ? enh.dishesAllCategory
                                  : t.menu.categories[cat.id]}
                              </button>
                            );
                          })}
                        </div>

                        <div className="max-h-[280px] overflow-y-auto pe-1 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-[#F8FAFC]/50">
                          {filteredMenuCatalog.map((dish) => {
                            const qty = selectedDishes[dish.id] ?? 0;
                            const isSelected = qty > 0;
                            return (
                              <div
                                key={dish.id}
                                className={`px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                                  !dish.available
                                    ? 'opacity-55 bg-slate-50'
                                    : isSelected
                                    ? 'bg-sky-50/70'
                                    : 'bg-white hover:bg-slate-50/80'
                                }`}
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <p className="text-xs sm:text-sm font-medium text-[#0C1B2A] truncate">
                                    {dish.name}
                                  </p>
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span dir="ltr" className="font-semibold text-[#0C4A6E] tabular-nums">
                                      {dish.priceLabel}
                                    </span>
                                    {!dish.available && (
                                      <span className="text-rose-600 font-medium">
                                        {enh.dishesSoldOut}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {dish.available ? (
                                  isSelected ? (
                                    <div className="inline-flex items-center gap-1 rounded-lg border border-[#0C4A6E]/30 bg-white p-0.5 shrink-0">
                                      <button
                                        type="button"
                                        aria-label="−"
                                        onClick={() => adjustDishQuantity(dish.id, -1)}
                                        className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#0C1B2A] hover:bg-slate-100 cursor-pointer"
                                      >
                                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                      </button>
                                      <span
                                        dir="ltr"
                                        className="min-w-[1.5rem] text-center text-xs font-semibold text-[#0C1B2A] tabular-nums"
                                      >
                                        {qty}
                                      </span>
                                      <button
                                        type="button"
                                        aria-label="+"
                                        onClick={() => adjustDishQuantity(dish.id, 1)}
                                        className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#0C4A6E] hover:bg-sky-50 cursor-pointer"
                                      >
                                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => adjustDishQuantity(dish.id, 1)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0C4A6E] bg-white border border-slate-200 rounded-lg hover:border-[#0C4A6E] hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>{enh.dishesAdd}</span>
                                    </button>
                                  )
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Live Summary + Guest Details */}
                <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm shadow-slate-900/5">
                  <div className="space-y-4 border-b border-slate-200 pb-5">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#0C4A6E]">
                        {enh.stepDetails}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#0C1B2A]">
                        {t.reservation.coordinatesTitle}
                      </h3>
                    </div>

                    {/* Structured Live Booking Recap */}
                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200/90 p-3.5 text-xs">
                      <div className="space-y-0.5 min-w-0">
                        <span className="block text-[11px] text-slate-500">{enh.summaryDate}</span>
                        <span className="block font-semibold text-[#0C1B2A] capitalize truncate">
                          {formatLocalizedDate(date, language)}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="block text-[11px] text-slate-500">{enh.summaryTime}</span>
                        <span dir="ltr" className="inline-block font-semibold text-[#0C1B2A] tabular-nums">
                          {timeSlot}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="block text-[11px] text-slate-500">{enh.summaryGuests}</span>
                        <span className="block font-semibold text-[#0C1B2A] tabular-nums">
                          {partySize}{' '}
                          {partySize > 1
                            ? t.reservation.personPlural
                            : t.reservation.personSingular}
                        </span>
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <span className="block text-[11px] text-slate-500">{enh.summarySpace}</span>
                        <span className="block font-semibold text-[#0C1B2A] truncate">
                          {t.reservation.seatingAreas[seatingArea].label}
                        </span>
                      </div>
                    </div>

                    {selectedDishEntries.length > 0 && (
                      <div className="rounded-xl bg-sky-50/60 border border-sky-200/80 p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#0C4A6E]">
                            {enh.summaryDishesLabel} ({selectedDishesCount})
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedDishes({})}
                            className="text-[11px] font-medium text-slate-500 hover:text-rose-700 cursor-pointer"
                          >
                            {enh.dishesClearAll}
                          </button>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#0C1B2A]">
                          {selectedDishEntries.map(({ dish, qty }) => (
                            <li
                              key={dish.id}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="truncate">
                                <span dir="ltr" className="font-semibold tabular-nums text-[#0C4A6E]">
                                  {qty}×
                                </span>{' '}
                                {dish.name}
                              </span>
                              <div className="inline-flex items-center gap-2 shrink-0">
                                {dish.priceMad > 0 && (
                                  <span dir="ltr" className="text-slate-600 tabular-nums">
                                    {dish.priceMad * qty} DH
                                  </span>
                                )}
                                <button
                                  type="button"
                                  aria-label={t.reservation.removePrefill}
                                  onClick={() => adjustDishQuantity(dish.id, -qty)}
                                  className="text-slate-400 hover:text-rose-700 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                        {selectedDishesTotalMad > 0 && (
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-sky-200/80 text-xs font-semibold text-[#0C1B2A]">
                            <span>{enh.summaryEstimatedTotal}</span>
                            <span dir="ltr" className="tabular-nums text-[#0C4A6E]">
                              {selectedDishesTotalMad} DH
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {!loadingSlots && (
                      <p
                        className={`text-xs font-medium ${
                          selectedSlotUnavailable
                            ? 'text-rose-700'
                            : selectedSlotRemaining <= 2
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {selectedSlotUnavailable
                          ? enh.noSlotsLeftHint
                          : selectedSlotRemaining === 1
                          ? `${enh.lastTable} · ${enh.availableTablesHint}`
                          : `${selectedSlotRemaining} ${t.reservation.slotTablesSuffix} ${enh.availableTablesHint}`}
                      </p>
                    )}
                  </div>

                  {prefillNote && (
                    <div className="flex items-start justify-between gap-2 p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs text-[#0C1B2A]">
                      <span>{prefillNote}</span>
                      {onClearPrefillNote && (
                        <button
                          type="button"
                          aria-label={t.reservation.removePrefill}
                          onClick={() => {
                            onClearPrefillNote();
                            setSpecialRequests('');
                          }}
                          className="text-slate-400 hover:text-[#0C1B2A] shrink-0 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="guest-name"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1B2A]"
                      >
                        <UserIcon className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                        <span>{t.reservation.fullNameLabel}</span>
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        maxLength={VALIDATION_RULES.guestNameMax}
                        placeholder={t.reservation.fullNamePlaceholder}
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-lg text-[#0C1B2A] focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="guest-phone"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1B2A]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                        <span>{t.reservation.phoneLabel}</span>
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        dir="ltr"
                        required
                        maxLength={24}
                        placeholder="+212 6 00 00 00 00"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="guest-email"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1B2A]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                        <span>{t.reservation.emailLabel}</span>
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        dir="ltr"
                        required
                        maxLength={VALIDATION_RULES.emailMax}
                        placeholder="name@example.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-lg text-[#0C1B2A] focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="guest-notes"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1B2A]"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                          <span>{t.reservation.notesLabel}</span>
                        </label>
                        <span className="text-[11px] text-slate-400 tabular-nums" dir="ltr">
                          {specialRequests.length}/{VALIDATION_RULES.specialRequestsMax}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-[11px] text-slate-500">{enh.quickNotesLabel}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {enh.quickNotes.map((chip) => {
                            const active = specialRequests
                              .toLowerCase()
                              .includes(chip.toLowerCase());
                            return (
                              <button
                                key={chip}
                                type="button"
                                onClick={() => toggleQuickNote(chip)}
                                className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                                    : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0C1B2A]'
                                }`}
                              >
                                {chip}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <textarea
                        id="guest-notes"
                        rows={3}
                        maxLength={VALIDATION_RULES.specialRequestsMax}
                        placeholder={t.reservation.notesPlaceholder}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-lg text-[#0C1B2A] focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:bg-white resize-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting || authBusy}
                      className="w-full h-12 px-5 text-sm font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting
                        ? t.reservation.submitting
                        : user
                        ? t.reservation.submitSignedIn
                        : t.reservation.submitGuest}
                    </button>

                    <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                      {user
                        ? `${t.reservation.signedInAs} ${user.email ?? ''}`
                        : t.reservation.googleInfo}
                    </p>

                    {!user && (
                      <div className="pt-2 space-y-2.5">
                        <div className="flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="flex-1 h-px bg-slate-200" />
                          <span>{dbCopy.quickWhatsApp.dividerOr}</span>
                          <span className="flex-1 h-px bg-slate-200" />
                        </div>
                        <a
                          href={quickWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            const err = validateQuickWhatsApp();
                            if (err) {
                              e.preventDefault();
                              setFormError(err);
                            } else {
                              setFormError(null);
                            }
                          }}
                          className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#15803D] bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>{dbCopy.quickWhatsApp.buttonLabel}</span>
                        </a>
                        <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                          {dbCopy.quickWhatsApp.helper}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 2: MY RESERVATIONS */}
        {activeTab === 'mine' && (
          <div className="space-y-6">
            {!authReady ? (
              <p className="text-sm text-slate-500 py-8">{t.reservation.mine.loadingSession}</p>
            ) : !user ? (
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 text-center max-w-lg mx-auto space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#0C1B2A]">
                  {t.reservation.mine.signInTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.reservation.mine.signInDesc}
                </p>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void handleGoogleSignIn()}
                  className="px-6 py-3 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
                >
                  {authBusy ? t.reservation.mine.signingIn : t.reservation.mine.signInBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-slate-600">
                    {t.reservation.mine.historyFor}{' '}
                    <span dir="ltr" className="font-semibold text-[#0C1B2A]">
                      {user.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onTabChange('book')}
                    className="px-4 py-2 text-xs font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
                  >
                    {t.reservation.mine.newBookingBtn}
                  </button>
                </div>

                {listFeedback && (
                  <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                    {listFeedback}
                  </div>
                )}

                {loadingMine ? (
                  <p className="text-sm text-slate-500 py-8">
                    {t.reservation.mine.loadingList}
                  </p>
                ) : myReservations.length === 0 ? (
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                    <p className="text-sm text-slate-600">{t.reservation.mine.emptyList}</p>
                    <button
                      type="button"
                      onClick={() => onTabChange('book')}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
                    >
                      {t.reservation.mine.bookNowBtn}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {myReservations.map((res) => {
                      const statusMeta = STATUS_LABELS[res.status];
                      const isTerminal =
                        res.status === 'cancelled' || res.status === 'completed';
                      const isEditing = editingNoteId === res.id;
                      const isBusy = busyReservationId === res.id;

                      return (
                        <article
                          key={res.id}
                          className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-4 flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <span
                                  dir="ltr"
                                  className="inline-block font-mono text-xs font-semibold text-[#0C4A6E] tabular-nums"
                                >
                                  {res.confirmationCode}
                                </span>
                                <h3 className="font-display text-2xl font-semibold text-[#0C1B2A] capitalize">
                                  {formatLocalizedDate(res.date, language)}
                                </h3>
                              </div>

                              <span
                                className={`px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${statusMeta.toneClass}`}
                              >
                                {t.reservation.statuses[res.status]}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                              <span dir="ltr">{res.timeSlot}</span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {res.partySize}{' '}
                                {res.partySize > 1
                                  ? t.reservation.personPlural
                                  : t.reservation.personSingular}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{t.reservation.seatingAreas[res.seatingArea].label}</span>
                              {res.tableNumber && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span dir="ltr" className="font-semibold text-[#0C4A6E]">
                                    {dbCopy.tableAssignLabel} {res.tableNumber}
                                  </span>
                                </>
                              )}
                            </div>

                            {isEditing ? (
                              <div className="space-y-2 pt-1">
                                <textarea
                                  rows={2}
                                  maxLength={VALIDATION_RULES.specialRequestsMax}
                                  value={editingNoteText}
                                  onChange={(e) => setEditingNoteText(e.target.value)}
                                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] resize-none"
                                />
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void handleSaveNote(res)}
                                    className="px-3 py-1.5 text-xs font-medium text-white bg-[#0C4A6E] rounded-md hover:bg-[#075985] cursor-pointer"
                                  >
                                    {t.reservation.mine.saveNote}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingNoteId(null)}
                                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0C1B2A] cursor-pointer"
                                  >
                                    {t.reservation.mine.cancelEdit}
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <p className="text-xs text-slate-600">
                                <span className="font-medium text-[#0C1B2A]">
                                  {t.reservation.mine.notePrefix}
                                </span>{' '}
                                {res.specialRequests || t.reservation.mine.noNote}
                              </p>
                            )}
                          </div>

                          {!isTerminal && (
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
                              <div className="flex items-center gap-4">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => {
                                    setEditingNoteId(res.id);
                                    setEditingNoteText(res.specialRequests);
                                  }}
                                  className="text-xs font-medium text-[#0C4A6E] hover:underline cursor-pointer"
                                >
                                  {t.reservation.mine.editNote}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => downloadReservationICS(res, t)}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0C1B2A] cursor-pointer"
                                >
                                  <CalendarPlus className="w-3.5 h-3.5" />
                                  <span>{t.reservation.mine.calendarBtn}</span>
                                </button>
                              </div>

                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleCancelGuestReservation(res)}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 hover:text-rose-900 cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>{t.reservation.mine.cancelBooking}</span>
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
