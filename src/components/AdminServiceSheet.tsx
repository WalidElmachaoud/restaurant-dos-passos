import { useMemo } from 'react';
import { Moon, Printer, Sun, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import {
  MealService,
  ReservationRecord,
  TIME_SLOTS_BY_SERVICE,
  TimeSlot,
} from '../types/reservation';

interface AdminServiceSheetProps {
  date: string;
  onDateChange: (nextDate: string) => void;
  reservations: ReservationRecord[];
  onClose: () => void;
}

interface SlotGroup {
  slot: TimeSlot;
  items: ReservationRecord[];
  covers: number;
}

export function AdminServiceSheet({
  date,
  onDateChange,
  reservations,
  onClose,
}: AdminServiceSheetProps) {
  const { language, t } = useLanguage();
  const sheetCopy = ADMIN_DB_COPY[language].serviceSheet;

  const activeForDate = useMemo(
    () =>
      reservations.filter(
        (r) =>
          r.date === date && (r.status === 'pending' || r.status === 'confirmed')
      ),
    [date, reservations]
  );

  const buildServiceSummary = (service: MealService) => {
    const slots = TIME_SLOTS_BY_SERVICE[service];
    const matching = activeForDate.filter((r) => r.mealService === service);
    const groups: SlotGroup[] = slots
      .map((slot) => {
        const items = matching
          .filter((r) => r.timeSlot === slot)
          .sort((a, b) => (a.tableNumber ?? 'zzz').localeCompare(b.tableNumber ?? 'zzz'));
        return {
          slot,
          items,
          covers: items.reduce((sum, r) => sum + r.partySize, 0),
        };
      })
      .filter((group) => group.items.length > 0);

    return {
      tables: matching.length,
      covers: matching.reduce((sum, r) => sum + r.partySize, 0),
      groups,
    };
  };

  const lunch = useMemo(() => buildServiceSummary('dejeuner'), [activeForDate]);
  const dinner = useMemo(() => buildServiceSummary('diner'), [activeForDate]);
  const totalTables = lunch.tables + dinner.tables;
  const totalCovers = lunch.covers + dinner.covers;

  const printedAt = useMemo(() => {
    const now = new Date();
    return `${now.toLocaleDateString()} ${now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;
  }, []);

  const renderServiceBlock = (
    service: MealService,
    title: string,
    summary: { tables: number; covers: number; groups: SlotGroup[] }
  ) => {
    const ServiceIcon = service === 'dejeuner' ? Sun : Moon;
    return (
      <section className="space-y-3 break-inside-avoid">
        <div className="flex items-center justify-between gap-3 border-b-2 border-[#0C1B2A] pb-2">
          <div className="inline-flex items-center gap-2">
            <ServiceIcon className="w-4 h-4 text-[#0C4A6E] print:text-black" aria-hidden="true" />
            <h4 className="font-display text-xl font-semibold text-[#0C1B2A] print:text-black">
              {title}
            </h4>
            <span dir="ltr" className="text-xs text-slate-500 print:text-neutral-700 tabular-nums">
              ({t.reservation.services[service].hours})
            </span>
          </div>
          <div className="text-xs font-semibold text-[#0C1B2A] print:text-black tabular-nums">
            {summary.tables} {sheetCopy.totalTables} · {summary.covers}{' '}
            {sheetCopy.totalCovers}
          </div>
        </div>

        {summary.groups.length === 0 ? (
          <p className="text-xs text-slate-500 print:text-neutral-600 italic py-3">
            {sheetCopy.noBookings}
          </p>
        ) : (
          <div className="space-y-4">
            {summary.groups.map((group) => (
              <div key={group.slot} className="space-y-1.5 break-inside-avoid">
                <div className="flex items-center justify-between text-xs font-semibold bg-slate-100 print:bg-neutral-100 px-3 py-1.5 rounded print:rounded-none border border-slate-200 print:border-neutral-400">
                  <span dir="ltr" className="tabular-nums text-[#0C1B2A] print:text-black">
                    {group.slot}
                  </span>
                  <span className="tabular-nums text-slate-700 print:text-black">
                    {group.items.length} {sheetCopy.totalTables} · {group.covers}{' '}
                    {sheetCopy.totalCovers}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 print:border-neutral-500 text-[11px] text-slate-600 print:text-black">
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.table}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.guest}</th>
                        <th className="py-1.5 px-2 text-center font-semibold">{sheetCopy.columns.covers}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.space}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.phone}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.status}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.ref}</th>
                        <th className="py-1.5 px-2 text-start font-semibold">{sheetCopy.columns.notes}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 print:divide-neutral-300">
                      {group.items.map((res) => (
                        <tr key={res.id} className="align-top">
                          <td
                            dir="ltr"
                            className="py-2 px-2 font-semibold text-[#0C1B2A] print:text-black whitespace-nowrap"
                          >
                            {res.tableNumber || '—'}
                          </td>
                          <td className="py-2 px-2 font-medium text-[#0C1B2A] print:text-black whitespace-nowrap">
                            {res.guestName}
                          </td>
                          <td className="py-2 px-2 text-center font-semibold tabular-nums text-[#0C1B2A] print:text-black">
                            {res.partySize}
                          </td>
                          <td className="py-2 px-2 text-slate-700 print:text-black whitespace-nowrap">
                            {t.reservation.seatingAreas[res.seatingArea].label}
                          </td>
                          <td
                            dir="ltr"
                            className="py-2 px-2 tabular-nums text-slate-700 print:text-black whitespace-nowrap"
                          >
                            {res.guestPhone}
                          </td>
                          <td className="py-2 px-2 text-slate-700 print:text-black whitespace-nowrap">
                            {t.reservation.statuses[res.status]}
                          </td>
                          <td
                            dir="ltr"
                            className="py-2 px-2 font-mono text-[11px] text-slate-600 print:text-black whitespace-nowrap"
                          >
                            {res.confirmationCode}
                          </td>
                          <td className="py-2 px-2 text-slate-600 print:text-black min-w-[140px]">
                            {res.specialRequests || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-sheet-title"
      className="fixed inset-0 z-50 bg-[#0C1B2A]/60 backdrop-blur-sm overflow-y-auto p-4 sm:p-6 print:static print:inset-auto print:bg-white print:p-0 print:backdrop-blur-none print:overflow-visible"
    >
      <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl print:border-0 print:shadow-none print:rounded-none print:max-w-none overflow-hidden">
        {/* Controls Toolbar (hidden on print) */}
        <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#F8FAFC] border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
              <span>{sheetCopy.dateLabel}</span>
              <input
                type="date"
                dir="ltr"
                value={date}
                onChange={(e) => {
                  if (e.target.value) onDateChange(e.target.value);
                }}
                className="h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
              />
            </label>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0C1B2A] rounded-lg hover:bg-[#13293E] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{sheetCopy.printBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{sheetCopy.closeBtn}</span>
            </button>
          </div>
        </div>

        {/* Printable Sheet Body */}
        <div className="p-6 sm:p-8 print:p-2 space-y-6 text-[#0C1B2A] print:text-black">
          <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-300 print:border-black pb-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0C4A6E] print:text-black">
                {RESTAURANT_INFO.name} — Tanger
              </p>
              <h3
                id="service-sheet-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A] print:text-black"
              >
                {sheetCopy.title}
              </h3>
              <p className="text-xs text-slate-500 print:hidden">{sheetCopy.subtitle}</p>
            </div>

            <div className="text-end space-y-1 text-xs">
              <p dir="ltr" className="text-base font-semibold tabular-nums">
                {date}
              </p>
              <p className="tabular-nums font-medium">
                {totalTables} {sheetCopy.totalTables} · {totalCovers}{' '}
                {sheetCopy.totalCovers}
              </p>
              <p className="text-[11px] text-slate-500 print:text-neutral-700">
                {sheetCopy.generatedAt} {printedAt}
              </p>
            </div>
          </header>

          {renderServiceBlock('dejeuner', sheetCopy.lunchTitle, lunch)}
          {renderServiceBlock('diner', sheetCopy.dinnerTitle, dinner)}
        </div>
      </div>
    </div>
  );
}
