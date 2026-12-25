import { useEffect, useMemo, useState } from 'react';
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
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ArrowLeft, LogOut, Shield } from 'lucide-react';
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurantData';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import {
  useDailyCatch,
  useMenuItems,
  useRestaurantSettings,
} from '../hooks/useRestaurantData';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import { TranslationSchema } from '../i18n/translations';
import {
  ADMIN_EMAIL,
  MealService,
  ReservationRecord,
  ReservationSource,
  ReservationStatus,
  SeatingArea,
  SlotAvailabilityRecord,
  TimeSlot,
  VALIDATION_RULES,
  buildSlotKey,
  generateConfirmationCode,
} from '../types/reservation';
import { AdminDashboard, ManualBookingInput } from './AdminDashboard';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AdminPageProps {
  onBackToSite: () => void;
}

const FALLBACK_MANUAL_EMAIL = 'accueil@dospassos-tanger.ma';

function getDateISO(offsetDays = 0): string {
  const target = new Date();
  target.setDate(target.getDate() + offsetDays);
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function exportReservationsCSV(
  records: ReservationRecord[],
  t: TranslationSchema,
  sourceLabels: Record<ReservationSource, string>,
  tableHeader: string,
  channelHeader: string
): void {
  const headers = [
    t.reservation.admin.columns.ref,
    t.reservation.admin.columns.guest,
    t.reservation.phoneLabel.replace(/\s*\*/, ''),
    t.reservation.emailLabel.replace(/\s*\*/, ''),
    t.reservation.confirmation.date,
    t.reservation.confirmation.time,
    t.reservation.admin.columns.covers,
    t.reservation.confirmation.space,
    tableHeader,
    channelHeader,
    t.reservation.admin.columns.status,
    t.reservation.notesLabel,
  ];
  const rows = records.map((r) => [
    r.confirmationCode,
    r.guestName,
    r.guestPhone,
    r.guestEmail,
    r.date,
    r.timeSlot,
    r.partySize,
    t.reservation.seatingAreas[r.seatingArea].label,
    r.tableNumber ?? '',
    sourceLabels[r.source ?? 'web'],
    t.reservation.statuses[r.status],
    r.specialRequests,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dos-passos-reservations-${getDateISO(0)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function AdminPage({ onBackToSite }: AdminPageProps) {
  const { language, t, isRtl } = useLanguage();
  const dbCopy = ADMIN_DB_COPY[language];
  const { settings } = useRestaurantSettings();
  const { items: dailyCatchItems } = useDailyCatch();
  const { items: menuItems } = useMenuItems();

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [adminReservations, setAdminReservations] = useState<ReservationRecord[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [adminStatusFilter, setAdminStatusFilter] = useState<'all' | ReservationStatus>('all');
  const [adminDateFilter, setAdminDateFilter] = useState<string>('');
  const [adminCapacityDate, setAdminCapacityDate] = useState<string>(() => getDateISO(0));
  const [adminSearchQuery, setAdminSearchQuery] = useState<string>('');
  const [adminSlotMap, setAdminSlotMap] = useState<Record<string, SlotAvailabilityRecord>>({});
  const [busySlotKey, setBusySlotKey] = useState<string | null>(null);
  const [busyReservationId, setBusyReservationId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [adminFeedback, setAdminFeedback] = useState<string | null>(null);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [creatingManual, setCreatingManual] = useState(false);

  const minDate = useMemo(() => getDateISO(0), []);
  const tomorrowDate = useMemo(() => getDateISO(1), []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (currentUser) {
        if (
          currentUser.email?.toLowerCase() === ADMIN_EMAIL &&
          currentUser.emailVerified
        ) {
          setIsAdmin(true);
        } else if (currentUser.emailVerified) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
            setIsAdmin(adminSnap.exists());
          } catch {
            setIsAdmin(false);
          }
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
        setAdminReservations([]);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !isAdmin) {
      return;
    }

    setLoadingAdmin(true);
    const path = 'reservations';
    const q = query(collection(db, path), orderBy('date', 'desc'), limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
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
          const dateCmp = a.date.localeCompare(b.date);
          if (dateCmp !== 0) return dateCmp;
          return a.timeSlot.localeCompare(b.timeSlot);
        });
        setAdminReservations(records);
        setLoadingAdmin(false);
      },
      (error) => {
        setLoadingAdmin(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin, user]);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !isAdmin) {
      return;
    }
    const path = 'slotAvailability';
    const q = query(collection(db, path), where('date', '==', adminCapacityDate), limit(16));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const next: Record<string, SlotAvailabilityRecord> = {};
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          next[docSnap.id] = {
            id: docSnap.id,
            date: String(d.date ?? adminCapacityDate),
            timeSlot: d.timeSlot as TimeSlot,
            bookedTables: Number(d.bookedTables ?? 0),
            maxTables: Number(d.maxTables ?? settings.maxTablesPerSlot),
            isBlocked: Boolean(d.isBlocked),
          };
        });
        setAdminSlotMap(next);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [adminCapacityDate, authReady, isAdmin, settings.maxTablesPerSlot, user]);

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

  const handleSwitchGoogleAccount = async () => {
    await signOut(auth);
    await handleGoogleSignIn();
  };

  const handleAdminStatusChange = async (
    reservation: ReservationRecord,
    nextStatus: ReservationStatus
  ) => {
    if (reservation.status === nextStatus) return;
    setBusyReservationId(reservation.id);
    setAdminError(null);
    const resRef = doc(db, 'reservations', reservation.id);
    const slotRef = doc(db, 'slotAvailability', reservation.slotKey);

    try {
      const wasActive =
        reservation.status === 'pending' || reservation.status === 'confirmed';
      const becomesActive = nextStatus === 'pending' || nextStatus === 'confirmed';
      const batch = writeBatch(db);
      batch.update(resRef, {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });

      if (wasActive && nextStatus === 'cancelled') {
        const slotSnap = await getDoc(slotRef);
        if (slotSnap.exists()) {
          const currentBooked = Number(slotSnap.data().bookedTables ?? 0);
          if (currentBooked > 0) {
            batch.update(slotRef, {
              bookedTables: currentBooked - 1,
              updatedAt: serverTimestamp(),
            });
          }
        }
      } else if (reservation.status === 'cancelled' && becomesActive) {
        const slotSnap = await getDoc(slotRef);
        const defaultMax = Math.max(
          VALIDATION_RULES.maxTablesMin,
          Math.min(VALIDATION_RULES.maxTablesMax, settings.maxTablesPerSlot)
        );
        if (slotSnap.exists()) {
          const currentBooked = Number(slotSnap.data().bookedTables ?? 0);
          const currentMax = Number(slotSnap.data().maxTables ?? defaultMax);
          const nextBooked = currentBooked + 1;
          const nextMax = Math.min(
            VALIDATION_RULES.maxTablesMax,
            Math.max(currentMax, nextBooked)
          );
          if (nextBooked <= nextMax) {
            batch.update(slotRef, {
              bookedTables: nextBooked,
              maxTables: nextMax,
              updatedAt: serverTimestamp(),
            });
          }
        } else {
          batch.set(slotRef, {
            date: reservation.date,
            timeSlot: reservation.timeSlot,
            bookedTables: 1,
            maxTables: defaultMax,
            isBlocked: false,
            updatedAt: serverTimestamp(),
          });
        }
      }

      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const handleAdminUpdateArea = async (
    reservation: ReservationRecord,
    nextArea: SeatingArea
  ) => {
    if (reservation.seatingArea === nextArea) return;
    setBusyReservationId(reservation.id);
    const resRef = doc(db, 'reservations', reservation.id);
    try {
      await updateDoc(resRef, {
        seatingArea: nextArea,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const handleAdminUpdateTable = async (
    reservation: ReservationRecord,
    nextTableNumber: string
  ) => {
    const cleaned = nextTableNumber.trim().slice(0, VALIDATION_RULES.tableNumberMax);
    if ((reservation.tableNumber ?? '') === cleaned) return;
    setBusyReservationId(reservation.id);
    const resRef = doc(db, 'reservations', reservation.id);
    try {
      await updateDoc(resRef, {
        tableNumber: cleaned,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const handleAdminCreateManualReservation = async (
    input: ManualBookingInput
  ): Promise<boolean> => {
    if (!user) return false;
    setAdminError(null);
    setAdminFeedback(null);

    const trimmedName = input.guestName.trim().slice(0, VALIDATION_RULES.guestNameMax);
    const trimmedPhone = input.guestPhone.trim().slice(0, 24);
    const rawEmail = input.guestEmail.trim().slice(0, VALIDATION_RULES.emailMax);
    const finalEmail =
      rawEmail.length >= VALIDATION_RULES.emailMin && rawEmail.includes('@')
        ? rawEmail
        : FALLBACK_MANUAL_EMAIL;
    const trimmedNotes = input.specialRequests
      .trim()
      .slice(0, VALIDATION_RULES.specialRequestsMax);
    const trimmedTable = input.tableNumber
      .trim()
      .slice(0, VALIDATION_RULES.tableNumberMax);

    if (trimmedName.length < VALIDATION_RULES.guestNameMin) {
      setAdminError(t.reservation.errors.invalidName);
      return false;
    }
    if (!VALIDATION_RULES.phoneRegex.test(trimmedPhone)) {
      setAdminError(t.reservation.errors.invalidPhone);
      return false;
    }
    if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
      setAdminError(t.reservation.errors.invalidDate);
      return false;
    }
    const clampedParty = Math.max(
      VALIDATION_RULES.minPartySize,
      Math.min(VALIDATION_RULES.maxPartySize, Math.round(input.partySize || 2))
    );

    const slotKey = buildSlotKey(input.date, input.timeSlot);
    const slotRef = doc(db, 'slotAvailability', slotKey);
    const reservationRef = doc(collection(db, 'reservations'));
    const confirmationCode = generateConfirmationCode();
    const defaultMax = Math.max(
      VALIDATION_RULES.maxTablesMin,
      Math.min(VALIDATION_RULES.maxTablesMax, settings.maxTablesPerSlot)
    );

    setCreatingManual(true);
    try {
      const slotSnap = await getDoc(slotRef);
      const batch = writeBatch(db);

      if (slotSnap.exists()) {
        const currentBooked = Number(slotSnap.data().bookedTables ?? 0);
        const currentMax = Number(slotSnap.data().maxTables ?? defaultMax);
        const nextBooked = currentBooked + 1;
        if (nextBooked > VALIDATION_RULES.maxTablesMax) {
          setAdminError(t.reservation.errors.slotFull);
          return false;
        }
        batch.update(slotRef, {
          bookedTables: nextBooked,
          maxTables: Math.max(currentMax, nextBooked),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(slotRef, {
          date: input.date,
          timeSlot: input.timeSlot,
          bookedTables: 1,
          maxTables: defaultMax,
          isBlocked: false,
          updatedAt: serverTimestamp(),
        });
      }

      const payload: Record<string, unknown> = {
        userId: user.uid,
        guestName: trimmedName,
        guestPhone: trimmedPhone,
        guestEmail: finalEmail,
        date: input.date,
        mealService: input.mealService,
        timeSlot: input.timeSlot,
        partySize: clampedParty,
        seatingArea: input.seatingArea,
        specialRequests: trimmedNotes,
        status: input.status,
        confirmationCode,
        slotKey,
        source: input.source,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (trimmedTable) {
        payload.tableNumber = trimmedTable;
      }

      batch.set(reservationRef, payload);
      await batch.commit();

      setAdminFeedback(`${dbCopy.manualBooking.createdNotice} (${confirmationCode})`);
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reservations/${reservationRef.id}`);
      return false;
    } finally {
      setCreatingManual(false);
    }
  };

  const handleAdminDeleteReservation = async (reservation: ReservationRecord) => {
    setBusyReservationId(reservation.id);
    setAdminFeedback(null);
    const resRef = doc(db, 'reservations', reservation.id);
    const slotRef = doc(db, 'slotAvailability', reservation.slotKey);

    try {
      const batch = writeBatch(db);
      batch.delete(resRef);

      if (reservation.status === 'pending' || reservation.status === 'confirmed') {
        const slotSnap = await getDoc(slotRef);
        if (slotSnap.exists()) {
          const currentBooked = Number(slotSnap.data().bookedTables ?? 0);
          if (currentBooked > 0) {
            batch.update(slotRef, {
              bookedTables: currentBooked - 1,
              updatedAt: serverTimestamp(),
            });
          }
        }
      }

      await batch.commit();
      setConfirmDeleteId(null);
      setAdminFeedback(`${t.reservation.admin.deletedNotice} (${reservation.confirmationCode})`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reservations/${reservation.id}`);
    } finally {
      setBusyReservationId(null);
    }
  };

  const handleAdminAdjustSlot = async (
    slotDate: string,
    slot: TimeSlot,
    nextBookedTables: number
  ) => {
    const slotKey = buildSlotKey(slotDate, slot);
    const slotRef = doc(db, 'slotAvailability', slotKey);
    const defaultMax = Math.max(
      VALIDATION_RULES.maxTablesMin,
      Math.min(VALIDATION_RULES.maxTablesMax, settings.maxTablesPerSlot)
    );
    setBusySlotKey(slotKey);

    try {
      const slotSnap = await getDoc(slotRef);
      if (slotSnap.exists()) {
        const currentMax = Number(slotSnap.data().maxTables ?? defaultMax);
        const clamped = Math.max(0, Math.min(currentMax, nextBookedTables));
        await updateDoc(slotRef, {
          bookedTables: clamped,
          updatedAt: serverTimestamp(),
        });
      } else {
        const clamped = Math.max(0, Math.min(defaultMax, nextBookedTables));
        await setDoc(slotRef, {
          date: slotDate,
          timeSlot: slot,
          bookedTables: clamped,
          maxTables: defaultMax,
          isBlocked: false,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `slotAvailability/${slotKey}`);
    } finally {
      setBusySlotKey(null);
    }
  };

  const handleAdminToggleSlotBlock = async (
    slotDate: string,
    slot: TimeSlot,
    nextBlocked: boolean
  ) => {
    const slotKey = buildSlotKey(slotDate, slot);
    const slotRef = doc(db, 'slotAvailability', slotKey);
    const defaultMax = Math.max(
      VALIDATION_RULES.maxTablesMin,
      Math.min(VALIDATION_RULES.maxTablesMax, settings.maxTablesPerSlot)
    );
    setBusySlotKey(slotKey);

    try {
      const slotSnap = await getDoc(slotRef);
      if (slotSnap.exists()) {
        await updateDoc(slotRef, {
          isBlocked: nextBlocked,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(slotRef, {
          date: slotDate,
          timeSlot: slot,
          bookedTables: 0,
          maxTables: defaultMax,
          isBlocked: nextBlocked,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `slotAvailability/${slotKey}`);
    } finally {
      setBusySlotKey(null);
    }
  };

  const buildGuestWhatsAppHref = (res: ReservationRecord): string => {
    const msg = t.whatsapp.guestReminderTemplate
      .replace('{name}', res.guestName)
      .replace('{code}', res.confirmationCode)
      .replace('{date}', res.date)
      .replace('{time}', res.timeSlot)
      .replace('{guests}', String(res.partySize))
      .replace('{status}', t.reservation.statuses[res.status]);
    return buildWhatsAppUrl(msg, res.guestPhone);
  };

  const filteredAdminReservations = useMemo(() => {
    const normalizedSearch = adminSearchQuery.trim().toLowerCase();
    return adminReservations.filter((item) => {
      if (adminStatusFilter !== 'all' && item.status !== adminStatusFilter) {
        return false;
      }
      if (adminDateFilter && item.date !== adminDateFilter) {
        return false;
      }
      if (normalizedSearch) {
        const matches =
          item.confirmationCode.toLowerCase().includes(normalizedSearch) ||
          item.guestName.toLowerCase().includes(normalizedSearch) ||
          item.guestPhone.toLowerCase().includes(normalizedSearch) ||
          item.guestEmail.toLowerCase().includes(normalizedSearch) ||
          (item.tableNumber ?? '').toLowerCase().includes(normalizedSearch);
        if (!matches) return false;
      }
      return true;
    });
  }, [adminDateFilter, adminReservations, adminSearchQuery, adminStatusFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Standalone Admin Portal Header */}
      <header className="sticky top-0 z-40 print:hidden bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#0C1B2A] text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-sky-300" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block font-display text-lg sm:text-xl font-semibold text-[#0C1B2A] leading-tight truncate">
                {RESTAURANT_INFO.name}
              </span>
              <span className="block text-[11px] font-medium text-[#0C4A6E] truncate">
                {t.footer.adminLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LanguageSwitcher variant="dropdown" />
            {authReady && user && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                title={user.email ?? ''}
                className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-slate-600 hover:text-[#0C1B2A] border border-slate-200 rounded-lg bg-white transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t.reservation.signOut}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold text-white bg-[#0C4A6E] hover:bg-[#075985] rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
              <span>{t.reservation.admin.backToSite}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 sm:py-10 print:p-0 print:max-w-none">
        {!authReady ? (
          <p className="text-sm text-slate-500 py-12 text-center">
            {t.reservation.mine.loadingSession}
          </p>
        ) : (
          <AdminDashboard
            user={user}
            isAdmin={isAdmin}
            authBusy={authBusy}
            formError={formError}
            settings={settings}
            dailyCatchItems={dailyCatchItems}
            menuItems={menuItems}
            creatingManual={creatingManual}
            adminError={adminError}
            onDismissError={() => setAdminError(null)}
            onGoogleSignIn={handleGoogleSignIn}
            onSwitchGoogleAccount={handleSwitchGoogleAccount}
            onBackToBooking={onBackToSite}
            adminReservations={adminReservations}
            filteredAdminReservations={filteredAdminReservations}
            loadingAdmin={loadingAdmin}
            adminStatusFilter={adminStatusFilter}
            onStatusFilterChange={setAdminStatusFilter}
            adminDateFilter={adminDateFilter}
            onDateFilterChange={setAdminDateFilter}
            adminCapacityDate={adminCapacityDate}
            onCapacityDateChange={setAdminCapacityDate}
            adminSearchQuery={adminSearchQuery}
            onSearchQueryChange={setAdminSearchQuery}
            adminSlotMap={adminSlotMap}
            busySlotKey={busySlotKey}
            busyReservationId={busyReservationId}
            confirmDeleteId={confirmDeleteId}
            onConfirmDeleteIdChange={setConfirmDeleteId}
            adminFeedback={adminFeedback}
            onDismissFeedback={() => setAdminFeedback(null)}
            minDate={minDate}
            tomorrowDate={tomorrowDate}
            onAdjustSlot={handleAdminAdjustSlot}
            onToggleSlotBlock={handleAdminToggleSlotBlock}
            onStatusChange={handleAdminStatusChange}
            onUpdateArea={handleAdminUpdateArea}
            onUpdateTable={handleAdminUpdateTable}
            onCreateManualReservation={handleAdminCreateManualReservation}
            onDeleteReservation={handleAdminDeleteReservation}
            onExportCsv={(records) =>
              exportReservationsCSV(
                records,
                t,
                dbCopy.sourceTag,
                dbCopy.manualBooking.tableLabel,
                dbCopy.manualBooking.sourceLabel
              )
            }
            buildGuestWhatsAppHref={buildGuestWhatsAppHref}
          />
        )}
      </main>
    </div>
  );
}
