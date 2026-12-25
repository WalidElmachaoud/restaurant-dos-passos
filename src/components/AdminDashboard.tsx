import { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  Fish,
  Mail,
  MessageSquare,
  Moon,
  Plus,
  Printer,
  RotateCcw,
  Phone,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Sun,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import {
  DailyCatchRecord,
  MealService,
  MenuItemRecord,
  ReservationRecord,
  ReservationSource,
  ReservationStatus,
  RestaurantSettings,
  STATUS_LABELS,
  SeatingArea,
  SlotAvailabilityRecord,
  TIME_SLOTS_BY_SERVICE,
  TimeSlot,
  VALIDATION_RULES,
  buildSlotKey,
} from '../types/reservation';
import {
  AdminDailyCatchPanel,
  AdminManagersPanel,
  AdminSettingsPanel,
} from './AdminDatabasePanel';
import { AdminMenuPanel } from './AdminMenuPanel';
import { AdminServiceSheet } from './AdminServiceSheet';
import { WhatsAppIcon } from './WhatsAppButton';

export type AdminWorkspaceTab =
  | 'reservations'
  | 'menu'
  | 'settings'
  | 'catch'
  | 'managers';

export interface ManualBookingInput {
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  date: string;
  mealService: MealService;
  timeSlot: TimeSlot;
  partySize: number;
  seatingArea: SeatingArea;
  source: Exclude<ReservationSource, 'web'>;
  status: 'pending' | 'confirmed';
  tableNumber: string;
  specialRequests: string;
}

interface AdminDashboardProps {
  user: User | null;
  isAdmin: boolean;
  authBusy: boolean;
  formError: string | null;
  settings: RestaurantSettings;
  dailyCatchItems: DailyCatchRecord[];
  menuItems: MenuItemRecord[];
  creatingManual: boolean;
  adminError: string | null;
  onDismissError: () => void;
  onGoogleSignIn: () => Promise<User | null>;
  onSwitchGoogleAccount: () => Promise<void>;
  onBackToBooking: () => void;
  adminReservations: ReservationRecord[];
  filteredAdminReservations: ReservationRecord[];
  loadingAdmin: boolean;
  adminStatusFilter: 'all' | ReservationStatus;
  onStatusFilterChange: (next: 'all' | ReservationStatus) => void;
  adminDateFilter: string;
  onDateFilterChange: (next: string) => void;
  adminCapacityDate: string;
  onCapacityDateChange: (next: string) => void;
  adminSearchQuery: string;
  onSearchQueryChange: (next: string) => void;
  adminSlotMap: Record<string, SlotAvailabilityRecord>;
  busySlotKey: string | null;
  busyReservationId: string | null;
  confirmDeleteId: string | null;
  onConfirmDeleteIdChange: (id: string | null) => void;
  adminFeedback: string | null;
  onDismissFeedback: () => void;
  minDate: string;
  tomorrowDate: string;
  onAdjustSlot: (slotDate: string, slot: TimeSlot, nextBookedTables: number) => Promise<void>;
  onToggleSlotBlock: (slotDate: string, slot: TimeSlot, nextBlocked: boolean) => Promise<void>;
  onStatusChange: (res: ReservationRecord, nextStatus: ReservationStatus) => Promise<void>;
  onUpdateArea: (res: ReservationRecord, nextArea: SeatingArea) => Promise<void>;
  onUpdateTable: (res: ReservationRecord, nextTableNumber: string) => Promise<void>;
  onCreateManualReservation: (input: ManualBookingInput) => Promise<boolean>;
  onDeleteReservation: (res: ReservationRecord) => Promise<void>;
  onExportCsv: (records: ReservationRecord[]) => void;
  buildGuestWhatsAppHref: (res: ReservationRecord) => string;
}

export function AdminDashboard({
  user,
  isAdmin,
  authBusy,
  formError,
  settings,
  dailyCatchItems,
  menuItems,
  creatingManual,
  adminError,
  onDismissError,
  onGoogleSignIn,
  onSwitchGoogleAccount,
  onBackToBooking,
  adminReservations,
  filteredAdminReservations,
  loadingAdmin,
  adminStatusFilter,
  onStatusFilterChange,
  adminDateFilter,
  onDateFilterChange,
  adminCapacityDate,
  onCapacityDateChange,
  adminSearchQuery,
  onSearchQueryChange,
  adminSlotMap,
  busySlotKey,
  busyReservationId,
  confirmDeleteId,
  onConfirmDeleteIdChange,
  adminFeedback,
  onDismissFeedback,
  minDate,
  tomorrowDate,
  onAdjustSlot,
  onToggleSlotBlock,
  onStatusChange,
  onUpdateArea,
  onUpdateTable,
  onCreateManualReservation,
  onDeleteReservation,
  onExportCsv,
  buildGuestWhatsAppHref,
}: AdminDashboardProps) {
  const { language, t, isRtl } = useLanguage();
  const dbCopy = ADMIN_DB_COPY[language];

  const [workspaceTab, setWorkspaceTab] = useState<AdminWorkspaceTab>('reservations');
  const [showManualForm, setShowManualForm] = useState(false);
  const [showServiceSheet, setShowServiceSheet] = useState(false);

  // Manual booking form state
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualDate, setManualDate] = useState(minDate);
  const [manualService, setManualService] = useState<MealService>('dejeuner');
  const [manualSlot, setManualSlot] = useState<TimeSlot>('13:15');
  const [manualParty, setManualParty] = useState(2);
  const [manualArea, setManualArea] = useState<SeatingArea>('terrasse_port');
  const [manualSource, setManualSource] = useState<Exclude<ReservationSource, 'web'>>('phone');
  const [manualStatus, setManualStatus] = useState<'pending' | 'confirmed'>('confirmed');
  const [manualTable, setManualTable] = useState('');
  const [manualNotes, setManualNotes] = useState('');

  const adminMetrics = useMemo(() => {
    const activeToday = adminReservations.filter(
      (r) => r.date === minDate && r.status !== 'cancelled'
    );
    const todayCount = activeToday.length;
    const todayLunchCovers = activeToday
      .filter((r) => r.mealService === 'dejeuner')
      .reduce((sum, r) => sum + r.partySize, 0);
    const todayDinnerCovers = activeToday
      .filter((r) => r.mealService === 'diner')
      .reduce((sum, r) => sum + r.partySize, 0);

    const statusCounts: Record<'all' | ReservationStatus, number> = {
      all: adminReservations.length,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };

    let totalCovers = 0;
    for (const r of adminReservations) {
      statusCounts[r.status] += 1;
      if (r.status === 'pending' || r.status === 'confirmed') {
        totalCovers += r.partySize;
      }
    }

    return {
      todayCount,
      todayLunchCovers,
      todayDinnerCovers,
      statusCounts,
      totalCovers,
    };
  }, [adminReservations, minDate]);

  const handleManualServiceChange = (nextService: MealService) => {
    setManualService(nextService);
    const valid = TIME_SLOTS_BY_SERVICE[nextService];
    if (!valid.includes(manualSlot)) {
      setManualSlot(valid[0]);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onCreateManualReservation({
      guestName: manualName,
      guestPhone: manualPhone,
      guestEmail: manualEmail,
      date: manualDate,
      mealService: manualService,
      timeSlot: manualSlot,
      partySize: manualParty,
      seatingArea: manualArea,
      source: manualSource,
      status: manualStatus,
      tableNumber: manualTable,
      specialRequests: manualNotes,
    });
    if (ok) {
      setManualName('');
      setManualPhone('');
      setManualEmail('');
      setManualTable('');
      setManualNotes('');
      setManualParty(2);
      setShowManualForm(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 sm:p-10 text-center max-w-lg mx-auto space-y-5">
        <div className="w-12 h-12 rounded-xl bg-[#0C1B2A] text-white flex items-center justify-center mx-auto shadow-sm">
          <Shield className="w-5 h-5 text-sky-300" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A]">
            {t.reservation.admin.signInTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.reservation.admin.signInDesc}
          </p>
        </div>
        {formError && (
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {formError}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            disabled={authBusy}
            onClick={() => void onGoogleSignIn()}
            className="px-6 py-3 text-sm font-medium text-white bg-[#0C1B2A] rounded-lg hover:bg-[#13293E] transition-colors cursor-pointer"
          >
            {authBusy ? t.reservation.mine.signingIn : t.reservation.admin.signInBtn}
          </button>
          <button
            type="button"
            onClick={onBackToBooking}
            className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0C1B2A] border border-slate-200 bg-white rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t.reservation.admin.backToSite}</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 sm:p-10 text-center max-w-lg mx-auto space-y-5">
        <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <Shield className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A]">
            {t.reservation.admin.notAuthorizedTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.reservation.admin.notAuthorizedDesc}
          </p>
          <p dir="ltr" className="text-xs font-mono text-slate-500 pt-1">
            {user.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            disabled={authBusy}
            onClick={() => void onSwitchGoogleAccount()}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
          >
            {t.reservation.admin.switchAccountBtn}
          </button>
          <button
            type="button"
            onClick={onBackToBooking}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0C1B2A] border border-slate-200 bg-white rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t.reservation.admin.backToSite}</span>
          </button>
        </div>
      </div>
    );
  }

  const renderSlotGroup = (serviceKey: 'dejeuner' | 'diner', slots: readonly TimeSlot[]) => {
    const ServiceIcon = serviceKey === 'dejeuner' ? Sun : Moon;
    return (
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0C1B2A]">
          <ServiceIcon className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
          <span>{t.reservation.services[serviceKey].label}</span>
          <span dir="ltr" className="text-slate-400 font-normal tabular-nums">
            ({t.reservation.services[serviceKey].hours})
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {slots.map((slot) => {
            const slotKey = buildSlotKey(adminCapacityDate, slot);
            const slotDoc = adminSlotMap[slotKey];
            const booked = slotDoc?.bookedTables ?? 0;
            const maxTables = slotDoc?.maxTables ?? settings.maxTablesPerSlot;
            const isBlocked = Boolean(slotDoc?.isBlocked);
            const isFull = booked >= maxTables;
            const slotBusy = busySlotKey === slotKey;
            const ratio = Math.min(100, Math.round((booked / Math.max(1, maxTables)) * 100));

            return (
              <div
                key={slot}
                className={`p-3 rounded-xl border bg-white space-y-2.5 transition-colors ${
                  isBlocked
                    ? 'border-rose-300 bg-rose-50/50'
                    : isFull
                    ? 'border-amber-300 bg-amber-50/30'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span dir="ltr" className="text-xs font-semibold text-[#0C1B2A] tabular-nums">
                    {slot}
                  </span>
                  {isBlocked ? (
                    <span className="text-[10px] font-semibold text-rose-700">
                      {dbCopy.blockedSlot} ({booked}/{maxTables})
                    </span>
                  ) : (
                    <span
                      dir="ltr"
                      className={`text-[11px] font-semibold tabular-nums ${
                        isFull
                          ? 'text-amber-700'
                          : booked > 0
                          ? 'text-[#0C4A6E]'
                          : 'text-slate-400'
                      }`}
                    >
                      {booked}/{maxTables}
                    </span>
                  )}
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isBlocked
                        ? 'bg-rose-500'
                        : ratio >= 70
                        ? 'bg-amber-500'
                        : 'bg-[#0C4A6E]'
                    }`}
                    style={{ width: `${ratio}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-1">
                  <button
                    type="button"
                    disabled={slotBusy || booked <= 0}
                    onClick={() => void onAdjustSlot(adminCapacityDate, slot, booked - 1)}
                    aria-label={`- ${slot}`}
                    className="w-6 h-6 text-xs font-semibold rounded border border-slate-200 text-[#0C1B2A] hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    disabled={slotBusy || booked >= maxTables}
                    onClick={() => void onAdjustSlot(adminCapacityDate, slot, booked + 1)}
                    aria-label={`+ ${slot}`}
                    className="w-6 h-6 text-xs font-semibold rounded border border-slate-200 text-[#0C1B2A] hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    disabled={slotBusy}
                    onClick={() =>
                      void onToggleSlotBlock(adminCapacityDate, slot, !isBlocked)
                    }
                    className={`px-2 h-6 text-[10px] font-medium rounded border cursor-pointer ${
                      isBlocked
                        ? 'border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {isBlocked ? t.reservation.admin.slotReopen : t.reservation.admin.slotBlock}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Admin Workspace Header Bar */}
      <div className={`${showServiceSheet ? 'print:hidden' : ''} bg-[#0C1B2A] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800`}>
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-sky-300" aria-hidden="true" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
              {t.reservation.admin.signInTitle}
            </h3>
            <p dir="ltr" className="text-xs text-slate-300 truncate">
              {user.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {workspaceTab === 'reservations' && (
            <>
              <button
                type="button"
                onClick={() => setShowServiceSheet(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-800 text-white border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                <span>{dbCopy.serviceSheet.openBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowManualForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#0C4A6E] text-white border border-sky-500/40 rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dbCopy.manualBooking.openBtn}</span>
              </button>
              <button
                type="button"
                disabled={filteredAdminReservations.length === 0}
                onClick={() => onExportCsv(filteredAdminReservations)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white text-[#0C1B2A] rounded-lg hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.reservation.admin.exportCsv}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label={t.reservation.admin.signInTitle}
        className={`${showServiceSheet ? 'print:hidden' : ''} flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit`}
      >
        {(
          [
            { id: 'reservations', label: dbCopy.tabs.reservations, icon: CalendarCheck },
            { id: 'menu', label: dbCopy.tabs.menu, icon: UtensilsCrossed },
            { id: 'catch', label: dbCopy.tabs.catch, icon: Fish },
            { id: 'settings', label: dbCopy.tabs.settings, icon: Settings },
            { id: 'managers', label: dbCopy.tabs.managers, icon: ShieldCheck },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = workspaceTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setWorkspaceTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-[#0C1B2A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0C1B2A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {workspaceTab === 'menu' && <AdminMenuPanel items={menuItems} />}

      {workspaceTab === 'settings' && (
        <AdminSettingsPanel settings={settings} currentUid={user.uid} />
      )}

      {workspaceTab === 'catch' && <AdminDailyCatchPanel items={dailyCatchItems} />}

      {workspaceTab === 'managers' && <AdminManagersPanel currentUid={user.uid} />}

      {workspaceTab === 'reservations' && (
        <div className={`space-y-6 ${showServiceSheet ? 'print:hidden' : ''}`}>
          {/* Collapsible Manual Booking Form */}
          {showManualForm && (
            <form
              onSubmit={(e) => void handleManualSubmit(e)}
              className="bg-white border border-[#0C4A6E]/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h4 className="text-sm font-semibold text-[#0C1B2A]">
                  {dbCopy.manualBooking.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowManualForm(false)}
                  aria-label={dbCopy.manualBooking.cancelBtn}
                  className="text-slate-400 hover:text-[#0C1B2A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  minLength={VALIDATION_RULES.guestNameMin}
                  maxLength={VALIDATION_RULES.guestNameMax}
                  placeholder={t.reservation.fullNameLabel}
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                />
                <input
                  type="tel"
                  dir="ltr"
                  required
                  maxLength={24}
                  placeholder="+212 6 00 00 00 00"
                  value={manualPhone}
                  onChange={(e) => setManualPhone(e.target.value)}
                  className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                />
                <input
                  type="email"
                  dir="ltr"
                  maxLength={VALIDATION_RULES.emailMax}
                  placeholder={t.reservation.emailLabel.replace(/\s*\*/, '')}
                  value={manualEmail}
                  onChange={(e) => setManualEmail(e.target.value)}
                  className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                />
                <select
                  aria-label={dbCopy.manualBooking.sourceLabel}
                  value={manualSource}
                  onChange={(e) =>
                    setManualSource(e.target.value as Exclude<ReservationSource, 'web'>)
                  }
                  className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                >
                  <option value="phone">{dbCopy.manualBooking.sources.phone}</option>
                  <option value="whatsapp">{dbCopy.manualBooking.sources.whatsapp}</option>
                  <option value="walk_in">{dbCopy.manualBooking.sources.walk_in}</option>
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <input
                  type="date"
                  dir="ltr"
                  required
                  value={manualDate}
                  onChange={(e) => setManualDate(e.target.value)}
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                />
                <select
                  value={manualService}
                  onChange={(e) => handleManualServiceChange(e.target.value as MealService)}
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                >
                  <option value="dejeuner">{t.reservation.services.dejeuner.label}</option>
                  <option value="diner">{t.reservation.services.diner.label}</option>
                </select>
                <select
                  dir="ltr"
                  value={manualSlot}
                  onChange={(e) => setManualSlot(e.target.value as TimeSlot)}
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                >
                  {TIME_SLOTS_BY_SERVICE[manualService].map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={VALIDATION_RULES.minPartySize}
                  max={VALIDATION_RULES.maxPartySize}
                  value={manualParty}
                  onChange={(e) => setManualParty(Number(e.target.value))}
                  aria-label={t.reservation.guestsLabel}
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                />
                <select
                  value={manualArea}
                  onChange={(e) => setManualArea(e.target.value as SeatingArea)}
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                >
                  {(Object.keys(t.reservation.seatingAreas) as SeatingArea[]).map((key) => (
                    <option key={key} value={key}>
                      {t.reservation.seatingAreas[key].label}
                    </option>
                  ))}
                </select>
                <select
                  aria-label={dbCopy.manualBooking.statusLabel}
                  value={manualStatus}
                  onChange={(e) =>
                    setManualStatus(e.target.value as 'pending' | 'confirmed')
                  }
                  className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                >
                  <option value="confirmed">{t.reservation.statuses.confirmed}</option>
                  <option value="pending">{t.reservation.statuses.pending}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  dir="ltr"
                  maxLength={VALIDATION_RULES.tableNumberMax}
                  placeholder={dbCopy.manualBooking.tablePlaceholder}
                  aria-label={dbCopy.manualBooking.tableLabel}
                  value={manualTable}
                  onChange={(e) => setManualTable(e.target.value)}
                  className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                />
                <input
                  type="text"
                  maxLength={VALIDATION_RULES.specialRequestsMax}
                  placeholder={t.reservation.notesPlaceholder}
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  className="sm:col-span-3 h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowManualForm(false)}
                  className="px-3.5 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  {dbCopy.manualBooking.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={creatingManual}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] disabled:opacity-50 cursor-pointer"
                >
                  {dbCopy.manualBooking.saveBtn}
                </button>
              </div>
            </form>
          )}

          {adminError && (
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
              <span>{adminError}</span>
              <button
                type="button"
                onClick={onDismissError}
                className="text-rose-700 hover:text-rose-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Interactive KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => {
                onStatusFilterChange('all');
                onDateFilterChange(adminDateFilter === minDate ? '' : minDate);
              }}
              className={`text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                adminDateFilter === minDate && adminStatusFilter === 'all'
                  ? 'bg-[#0C4A6E]/5 border-[#0C4A6E]'
                  : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                <span>{t.reservation.admin.today}</span>
              </span>
              <span className="block font-display text-3xl font-semibold text-[#0C1B2A] tabular-nums">
                {adminMetrics.todayCount}
              </span>
              <span className="block text-[11px] text-slate-500 tabular-nums">
                {t.reservation.services.dejeuner.label}: {adminMetrics.todayLunchCovers} ·{' '}
                {t.reservation.services.diner.label}: {adminMetrics.todayDinnerCovers}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(adminStatusFilter === 'pending' ? 'all' : 'pending')
              }
              className={`text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                adminStatusFilter === 'pending'
                  ? 'bg-amber-50/70 border-amber-400'
                  : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                <span>{t.reservation.admin.pending}</span>
              </span>
              <span className="block font-display text-3xl font-semibold text-amber-700 tabular-nums">
                {adminMetrics.statusCounts.pending}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(adminStatusFilter === 'confirmed' ? 'all' : 'confirmed')
              }
              className={`text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                adminStatusFilter === 'confirmed'
                  ? 'bg-emerald-50/70 border-emerald-400'
                  : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>{t.reservation.admin.confirmed}</span>
              </span>
              <span className="block font-display text-3xl font-semibold text-emerald-700 tabular-nums">
                {adminMetrics.statusCounts.confirmed}
              </span>
            </button>

            <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Users className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                <span>{t.reservation.admin.activeCovers}</span>
              </span>
              <span className="block font-display text-3xl font-semibold text-[#0C4A6E] tabular-nums">
                {adminMetrics.totalCovers}
              </span>
            </div>
          </div>

          {/* Live Slot Capacity Manager */}
          <div className="p-5 sm:p-6 bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-[#0C1B2A]">
                  {t.reservation.admin.slotCapacityTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.reservation.admin.slotCapacitySubtitle}{' '}
                  <span dir="ltr" className="font-semibold text-[#0C1B2A] tabular-nums">
                    {adminCapacityDate}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onCapacityDateChange(minDate)}
                  className={`h-8 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    adminCapacityDate === minDate
                      ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                      : 'bg-white text-slate-600 border-slate-300 hover:text-[#0C1B2A]'
                  }`}
                >
                  {t.reservation.presets.today}
                </button>
                <button
                  type="button"
                  onClick={() => onCapacityDateChange(tomorrowDate)}
                  className={`h-8 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    adminCapacityDate === tomorrowDate
                      ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                      : 'bg-white text-slate-600 border-slate-300 hover:text-[#0C1B2A]'
                  }`}
                >
                  {t.reservation.presets.tomorrow}
                </button>
                <input
                  type="date"
                  dir="ltr"
                  aria-label={t.reservation.admin.capacityDateLabel}
                  value={adminCapacityDate}
                  onChange={(e) => {
                    if (e.target.value) onCapacityDateChange(e.target.value);
                  }}
                  className="h-8 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {renderSlotGroup('dejeuner', TIME_SLOTS_BY_SERVICE.dejeuner)}
              {renderSlotGroup('diner', TIME_SLOTS_BY_SERVICE.diner)}
            </div>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {(
                [
                  { id: 'all', label: t.reservation.admin.filters.all },
                  { id: 'pending', label: t.reservation.admin.filters.pending },
                  { id: 'confirmed', label: t.reservation.admin.filters.confirmed },
                  { id: 'completed', label: t.reservation.admin.filters.completed },
                  { id: 'cancelled', label: t.reservation.admin.filters.cancelled },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onStatusFilterChange(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    adminStatusFilter === item.id
                      ? 'bg-white text-[#0C1B2A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0C1B2A]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    ({adminMetrics.statusCounts[item.id]})
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label={t.reservation.admin.searchPlaceholder}
                  placeholder={t.reservation.admin.searchPlaceholder}
                  value={adminSearchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  className="h-9 ps-8 pe-8 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] w-52 sm:w-56"
                />
                {adminSearchQuery && (
                  <button
                    type="button"
                    aria-label={t.menu.clearSearch}
                    onClick={() => onSearchQueryChange('')}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0C1B2A] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  onDateFilterChange(adminDateFilter === minDate ? '' : minDate)
                }
                className={`h-9 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  adminDateFilter === minDate
                    ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                    : 'bg-white text-slate-600 border-slate-300 hover:text-[#0C1B2A]'
                }`}
              >
                {t.reservation.admin.todayBtn}
              </button>

              <input
                type="date"
                dir="ltr"
                aria-label={t.reservation.dateLabel}
                value={adminDateFilter}
                onChange={(e) => onDateFilterChange(e.target.value)}
                className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
              />
              {adminDateFilter && (
                <button
                  type="button"
                  onClick={() => onDateFilterChange('')}
                  className="text-xs font-medium text-[#0C4A6E] hover:underline cursor-pointer"
                >
                  {t.reservation.admin.clearDate}
                </button>
              )}
            </div>
          </div>

          {adminFeedback && (
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <span>{adminFeedback}</span>
              <button
                type="button"
                onClick={onDismissFeedback}
                aria-label={t.menu.closeDetails}
                className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {loadingAdmin ? (
            <p className="text-sm text-slate-500 py-8">{t.reservation.admin.loading}</p>
          ) : filteredAdminReservations.length === 0 ? (
            <div className="p-8 text-center bg-[#F8FAFC] border border-slate-200 rounded-2xl text-sm text-slate-500">
              {t.reservation.admin.empty}
            </div>
          ) : (
            <>
              {/* Mobile & Tablet Cards (<lg) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
                {filteredAdminReservations.map((res) => {
                  const statusMeta = STATUS_LABELS[res.status];
                  const isBusy = busyReservationId === res.id;
                  const isConfirmingDelete = confirmDeleteId === res.id;
                  const ServiceIcon = res.mealService === 'dejeuner' ? Sun : Moon;
                  const sourceKey = res.source ?? 'web';

                  return (
                    <div
                      key={res.id}
                      className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3.5"
                    >
                      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span
                              dir="ltr"
                              className="font-mono text-xs font-semibold text-[#0C4A6E] tabular-nums"
                            >
                              {res.confirmationCode}
                            </span>
                            {sourceKey !== 'web' && (
                              <span className="text-[10px] font-medium text-slate-500 border border-slate-200 bg-slate-50 px-1.5 py-0.5 rounded">
                                {dbCopy.sourceTag[sourceKey]}
                              </span>
                            )}
                          </div>
                          <p className="font-semibold text-[#0C1B2A]">{res.guestName}</p>
                        </div>
                        <span
                          className={`inline-block px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap ${statusMeta.toneClass}`}
                        >
                          {t.reservation.statuses[res.status]}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                          <span dir="ltr">{res.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <ServiceIcon className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                          <span dir="ltr">{res.timeSlot}</span>
                        </div>
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <Users className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                          <span>
                            {res.partySize}{' '}
                            {res.partySize > 1
                              ? t.reservation.personPlural
                              : t.reservation.personSingular}
                          </span>
                        </div>
                        <a
                          href={`tel:${res.guestPhone}`}
                          dir="ltr"
                          className="inline-flex items-center gap-1.5 text-[#0C4A6E] underline underline-offset-2 tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{res.guestPhone}</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={t.reservation.admin.editAreaLabel}
                          disabled={isBusy}
                          value={res.seatingArea}
                          onChange={(e) =>
                            void onUpdateArea(res, e.target.value as SeatingArea)
                          }
                          className="flex-1 h-9 text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 text-[#0C1B2A]"
                        >
                          {(
                            Object.keys(t.reservation.seatingAreas) as SeatingArea[]
                          ).map((areaKey) => (
                            <option key={areaKey} value={areaKey}>
                              {t.reservation.seatingAreas[areaKey].label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          dir="ltr"
                          key={`${res.id}-${res.tableNumber ?? ''}`}
                          defaultValue={res.tableNumber ?? ''}
                          maxLength={VALIDATION_RULES.tableNumberMax}
                          placeholder={dbCopy.tableAssignLabel}
                          aria-label={dbCopy.manualBooking.tableLabel}
                          disabled={isBusy}
                          onBlur={(e) => void onUpdateTable(res, e.target.value)}
                          className="w-20 h-9 text-xs bg-white border border-slate-200 rounded-lg px-2.5 text-[#0C1B2A]"
                        />
                      </div>

                      {res.specialRequests && (
                        <p className="text-xs text-slate-700 bg-amber-50/60 border border-amber-200/70 rounded-lg px-3 py-2 flex items-start gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{res.specialRequests}</span>
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <a
                          href={buildGuestWhatsAppHref(res)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#15803D] border border-emerald-200 bg-emerald-50/70 rounded-lg hover:bg-emerald-100"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          <span>{t.whatsapp.guestContactLabel}</span>
                        </a>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {res.status === 'pending' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void onStatusChange(res, 'confirmed')}
                              className="px-2.5 py-1.5 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 cursor-pointer"
                            >
                              {t.reservation.admin.actionConfirm}
                            </button>
                          )}
                          {res.status === 'confirmed' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void onStatusChange(res, 'completed')}
                              className="px-2.5 py-1.5 text-xs font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] cursor-pointer"
                            >
                              {t.reservation.admin.actionComplete}
                            </button>
                          )}
                          {res.status === 'cancelled' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              title={t.reservation.admin.slotReopen}
                              onClick={() => void onStatusChange(res, 'confirmed')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0C4A6E] border border-[#0C4A6E]/30 rounded-lg hover:bg-[#0C4A6E]/5 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" aria-hidden="true" />
                              <span>{t.reservation.admin.slotReopen}</span>
                            </button>
                          )}
                          {res.status !== 'cancelled' && res.status !== 'completed' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void onStatusChange(res, 'cancelled')}
                              className="px-2.5 py-1.5 text-xs font-medium text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer"
                            >
                              {t.reservation.admin.actionCancel}
                            </button>
                          )}
                          {isConfirmingDelete ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void onDeleteReservation(res)}
                                className="px-2 py-1.5 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 cursor-pointer"
                              >
                                {t.reservation.admin.confirmDelete}
                              </button>
                              <button
                                type="button"
                                onClick={() => onConfirmDeleteIdChange(null)}
                                className="px-2 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                              >
                                {t.reservation.admin.cancelDelete}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              aria-label={t.reservation.admin.actionDelete}
                              onClick={() => onConfirmDeleteIdChange(res.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table (lg+) */}
              <div className="hidden lg:block overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-start border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-3.5 px-4 font-semibold text-start">
                        {t.reservation.admin.columns.ref}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-start">
                        {t.reservation.admin.columns.guest}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-start">
                        {t.reservation.admin.columns.dateTime}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-start">
                        {t.reservation.admin.columns.covers}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-start">
                        {t.reservation.admin.columns.status}
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-end">
                        {t.reservation.admin.columns.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {filteredAdminReservations.map((res) => {
                      const statusMeta = STATUS_LABELS[res.status];
                      const isBusy = busyReservationId === res.id;
                      const isConfirmingDelete = confirmDeleteId === res.id;
                      const ServiceIcon = res.mealService === 'dejeuner' ? Sun : Moon;
                      const sourceKey = res.source ?? 'web';

                      return (
                        <tr key={res.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 whitespace-nowrap text-start align-top space-y-1">
                            <span
                              dir="ltr"
                              className="block font-mono text-xs font-semibold text-[#0C4A6E] tabular-nums"
                            >
                              {res.confirmationCode}
                            </span>
                            {sourceKey !== 'web' && (
                              <span className="inline-block text-[10px] font-medium text-slate-500 border border-slate-200 bg-slate-50 px-1.5 py-0.5 rounded">
                                {dbCopy.sourceTag[sourceKey]}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 space-y-1.5 align-top">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-[#0C1B2A]">{res.guestName}</p>
                              {res.guestEmail && (
                                <a
                                  href={`mailto:${res.guestEmail}`}
                                  dir="ltr"
                                  title={res.guestEmail}
                                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#0C4A6E]"
                                >
                                  <Mail className="w-3 h-3" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                              <a
                                href={`tel:${res.guestPhone}`}
                                dir="ltr"
                                className="hover:text-[#0C1B2A] underline underline-offset-2"
                              >
                                {res.guestPhone}
                              </a>
                              <span aria-hidden="true">·</span>
                              <select
                                aria-label={t.reservation.admin.editAreaLabel}
                                disabled={isBusy}
                                value={res.seatingArea}
                                onChange={(e) =>
                                  void onUpdateArea(res, e.target.value as SeatingArea)
                                }
                                className="text-xs bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-[#0C1B2A]"
                              >
                                {(
                                  Object.keys(t.reservation.seatingAreas) as SeatingArea[]
                                ).map((areaKey) => (
                                  <option key={areaKey} value={areaKey}>
                                    {t.reservation.seatingAreas[areaKey].label}
                                  </option>
                                ))}
                              </select>
                              <input
                                type="text"
                                dir="ltr"
                                key={`${res.id}-${res.tableNumber ?? ''}`}
                                defaultValue={res.tableNumber ?? ''}
                                maxLength={VALIDATION_RULES.tableNumberMax}
                                placeholder={dbCopy.tableAssignLabel}
                                aria-label={dbCopy.manualBooking.tableLabel}
                                disabled={isBusy}
                                onBlur={(e) => void onUpdateTable(res, e.target.value)}
                                className="w-16 text-xs bg-white border border-slate-200 rounded px-1.5 py-0.5 text-[#0C1B2A]"
                              />
                            </div>
                            {res.specialRequests && (
                              <p className="text-xs text-slate-700 bg-amber-50/70 border border-amber-200/70 rounded px-2 py-1 inline-flex items-center gap-1.5">
                                <MessageSquare className="w-3 h-3 text-amber-700 shrink-0" aria-hidden="true" />
                                <span>{res.specialRequests}</span>
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums whitespace-nowrap align-top">
                            <span dir="ltr" className="font-medium text-[#0C1B2A]">
                              {res.date}
                            </span>
                            <span
                              dir="ltr"
                              className="flex items-center gap-1 text-xs text-slate-500 mt-0.5"
                            >
                              <ServiceIcon className="w-3 h-3 text-[#0C4A6E]" aria-hidden="true" />
                              <span>{res.timeSlot}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4 tabular-nums font-medium text-[#0C1B2A] align-top">
                            {res.partySize}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <span
                              className={`inline-block px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap ${statusMeta.toneClass}`}
                            >
                              {t.reservation.statuses[res.status]}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-end whitespace-nowrap align-top">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <a
                                href={buildGuestWhatsAppHref(res)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={t.reservation.admin.whatsappGuest}
                                aria-label={`${t.reservation.admin.whatsappGuest} — ${res.guestName}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#15803D] border border-emerald-200 bg-emerald-50/70 rounded-md hover:bg-emerald-100"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">
                                  {t.whatsapp.guestContactLabel}
                                </span>
                              </a>

                              {res.status === 'pending' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void onStatusChange(res, 'confirmed')}
                                  className="px-2.5 py-1.5 text-xs font-medium text-white bg-emerald-700 rounded-md hover:bg-emerald-800 cursor-pointer"
                                >
                                  {t.reservation.admin.actionConfirm}
                                </button>
                              )}
                              {res.status === 'confirmed' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void onStatusChange(res, 'completed')}
                                  className="px-2.5 py-1.5 text-xs font-medium text-white bg-[#0C4A6E] rounded-md hover:bg-[#075985] cursor-pointer"
                                >
                                  {t.reservation.admin.actionComplete}
                                </button>
                              )}
                              {res.status === 'cancelled' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  title={t.reservation.admin.slotReopen}
                                  onClick={() => void onStatusChange(res, 'confirmed')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0C4A6E] border border-[#0C4A6E]/30 rounded-md hover:bg-[#0C4A6E]/5 cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                                  <span>{t.reservation.admin.slotReopen}</span>
                                </button>
                              )}
                              {res.status !== 'cancelled' && res.status !== 'completed' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void onStatusChange(res, 'cancelled')}
                                  className="px-2.5 py-1.5 text-xs font-medium text-rose-700 border border-rose-200 rounded-md hover:bg-rose-50 cursor-pointer"
                                >
                                  {t.reservation.admin.actionCancel}
                                </button>
                              )}

                              {isConfirmingDelete ? (
                                <div className="inline-flex items-center gap-1 ms-1">
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void onDeleteReservation(res)}
                                    className="px-2 py-1.5 text-xs font-semibold text-white bg-rose-700 rounded-md hover:bg-rose-800 cursor-pointer"
                                  >
                                    {t.reservation.admin.confirmDelete}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onConfirmDeleteIdChange(null)}
                                    className="px-2 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                                  >
                                    {t.reservation.admin.cancelDelete}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  aria-label={t.reservation.admin.actionDelete}
                                  title={t.reservation.admin.actionDelete}
                                  onClick={() => onConfirmDeleteIdChange(res.id)}
                                  className="p-1.5 text-slate-400 hover:text-rose-700 rounded-md hover:bg-rose-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {showServiceSheet && (
        <AdminServiceSheet
          date={adminCapacityDate}
          onDateChange={onCapacityDateChange}
          reservations={adminReservations}
          onClose={() => setShowServiceSheet(false)}
        />
      )}
    </div>
  );
}
