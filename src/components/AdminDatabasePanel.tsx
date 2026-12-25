import { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Database,
  Fish,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  OperationType,
  db,
  handleFirestoreError,
} from '../firebase';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ADMIN_EMAIL,
  AdminUserRecord,
  DEFAULT_CATCH_SEED,
  DailyCatchRecord,
  DailyCatchStatus,
  DailyCatchUnit,
  RestaurantSettings,
  SETTINGS_DOC_ID,
  VALIDATION_RULES,
} from '../types/reservation';

interface SettingsPanelProps {
  settings: RestaurantSettings;
  currentUid: string;
}

export function AdminSettingsPanel({ settings, currentUid }: SettingsPanelProps) {
  const { language } = useLanguage();
  const copy = ADMIN_DB_COPY[language].settings;

  const [maxTablesPerSlot, setMaxTablesPerSlot] = useState(settings.maxTablesPerSlot);
  const [maxPartySize, setMaxPartySize] = useState(settings.maxPartySize);
  const [bookingOpen, setBookingOpen] = useState(settings.bookingOpen);
  const [lunchOpen, setLunchOpen] = useState(settings.lunchOpen);
  const [dinnerOpen, setDinnerOpen] = useState(settings.dinnerOpen);
  const [noticeFr, setNoticeFr] = useState(settings.noticeFr);
  const [noticeEn, setNoticeEn] = useState(settings.noticeEn);
  const [noticeEs, setNoticeEs] = useState(settings.noticeEs);
  const [noticeAr, setNoticeAr] = useState(settings.noticeAr);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setMaxTablesPerSlot(settings.maxTablesPerSlot);
    setMaxPartySize(settings.maxPartySize);
    setBookingOpen(settings.bookingOpen);
    setLunchOpen(settings.lunchOpen);
    setDinnerOpen(settings.dinnerOpen);
    setNoticeFr(settings.noticeFr);
    setNoticeEn(settings.noticeEn);
    setNoticeEs(settings.noticeEs);
    setNoticeAr(settings.noticeAr);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    const clampedTables = Math.max(
      VALIDATION_RULES.maxTablesMin,
      Math.min(VALIDATION_RULES.maxTablesMax, Math.round(maxTablesPerSlot || 14))
    );
    const clampedParty = Math.max(
      VALIDATION_RULES.minPartySize,
      Math.min(VALIDATION_RULES.maxPartySize, Math.round(maxPartySize || 12))
    );
    const ref = doc(db, 'restaurantSettings', SETTINGS_DOC_ID);
    try {
      await setDoc(ref, {
        maxTablesPerSlot: clampedTables,
        maxPartySize: clampedParty,
        bookingOpen,
        lunchOpen,
        dinnerOpen,
        noticeFr: noticeFr.trim().slice(0, VALIDATION_RULES.noticeMax),
        noticeEn: noticeEn.trim().slice(0, VALIDATION_RULES.noticeMax),
        noticeEs: noticeEs.trim().slice(0, VALIDATION_RULES.noticeMax),
        noticeAr: noticeAr.trim().slice(0, VALIDATION_RULES.noticeMax),
        updatedBy: currentUid,
        updatedAt: serverTimestamp(),
      });
      setSavedMsg(copy.savedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `restaurantSettings/${SETTINGS_DOC_ID}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSave(e)}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6"
    >
      <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="w-9 h-9 rounded-lg bg-[#0C4A6E]/10 text-[#0C4A6E] flex items-center justify-center shrink-0">
          <Database className="w-4 h-4" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-[#0C1B2A]">{copy.title}</h3>
          <p className="text-xs text-slate-500">{copy.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
          <input
            type="checkbox"
            checked={bookingOpen}
            onChange={(e) => setBookingOpen(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#0C4A6E]"
          />
          <span className="space-y-0.5">
            <span className="block text-sm font-semibold text-[#0C1B2A]">
              {copy.bookingOpenLabel}
            </span>
            <span className="block text-xs text-slate-500">{copy.bookingOpenDesc}</span>
          </span>
        </label>

        <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
          <input
            type="checkbox"
            checked={lunchOpen}
            onChange={(e) => setLunchOpen(e.target.checked)}
            className="w-4 h-4 accent-[#0C4A6E]"
          />
          <span className="text-sm font-semibold text-[#0C1B2A]">{copy.lunchOpenLabel}</span>
        </label>

        <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
          <input
            type="checkbox"
            checked={dinnerOpen}
            onChange={(e) => setDinnerOpen(e.target.checked)}
            className="w-4 h-4 accent-[#0C4A6E]"
          />
          <span className="text-sm font-semibold text-[#0C1B2A]">{copy.dinnerOpenLabel}</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#0C1B2A]">
            {copy.maxTablesLabel} (1–50)
          </label>
          <input
            type="number"
            min={VALIDATION_RULES.maxTablesMin}
            max={VALIDATION_RULES.maxTablesMax}
            value={maxTablesPerSlot}
            onChange={(e) => setMaxTablesPerSlot(Number(e.target.value))}
            className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#0C1B2A]">
            {copy.maxPartyLabel} (1–24)
          </label>
          <input
            type="number"
            min={VALIDATION_RULES.minPartySize}
            max={VALIDATION_RULES.maxPartySize}
            value={maxPartySize}
            onChange={(e) => setMaxPartySize(Number(e.target.value))}
            className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
          />
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-100">
        <h4 className="text-xs font-semibold text-[#0C1B2A]">{copy.noticesTitle}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-500">Français (FR)</label>
            <input
              type="text"
              maxLength={VALIDATION_RULES.noticeMax}
              placeholder={copy.noticePlaceholder}
              value={noticeFr}
              onChange={(e) => setNoticeFr(e.target.value)}
              className="w-full h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-500">English (EN)</label>
            <input
              type="text"
              maxLength={VALIDATION_RULES.noticeMax}
              placeholder={copy.noticePlaceholder}
              value={noticeEn}
              onChange={(e) => setNoticeEn(e.target.value)}
              className="w-full h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-500">Español (ES)</label>
            <input
              type="text"
              maxLength={VALIDATION_RULES.noticeMax}
              placeholder={copy.noticePlaceholder}
              value={noticeEs}
              onChange={(e) => setNoticeEs(e.target.value)}
              className="w-full h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-500">العربية (AR)</label>
            <input
              type="text"
              dir="rtl"
              maxLength={VALIDATION_RULES.noticeMax}
              placeholder={copy.noticePlaceholder}
              value={noticeAr}
              onChange={(e) => setNoticeAr(e.target.value)}
              className="w-full h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
            />
          </div>
        </div>
      </div>

      {savedMsg && (
        <p className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{savedMsg}</span>
        </p>
      )}

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{saving ? copy.savingBtn : copy.saveBtn}</span>
        </button>
      </div>
    </form>
  );
}

interface DailyCatchPanelProps {
  items: DailyCatchRecord[];
}

export function AdminDailyCatchPanel({ items }: DailyCatchPanelProps) {
  const { language } = useLanguage();
  const copy = ADMIN_DB_COPY[language].catch;

  const [speciesFr, setSpeciesFr] = useState('');
  const [speciesEn, setSpeciesEn] = useState('');
  const [speciesEs, setSpeciesEs] = useState('');
  const [speciesAr, setSpeciesAr] = useState('');
  const [priceMad, setPriceMad] = useState(110);
  const [unit, setUnit] = useState<DailyCatchUnit>('piece');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleImportDefaults = async () => {
    setBusyId('__seed__');
    setFeedback(null);
    try {
      const batch = writeBatch(db);
      const ids = ['dc-dorade', 'dc-loup', 'dc-sole', 'dc-gambas'];
      DEFAULT_CATCH_SEED.forEach((entry, index) => {
        const ref = doc(db, 'dailyCatch', ids[index]);
        batch.set(ref, {
          ...entry,
          updatedAt: serverTimestamp(),
        });
      });
      await batch.commit();
      setFeedback(copy.importedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'dailyCatch');
    } finally {
      setBusyId(null);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const fr = speciesFr.trim();
    if (fr.length < 2) return;
    setBusyId('__new__');
    setFeedback(null);
    const ref = doc(collection(db, 'dailyCatch'));
    const clampedPrice = Math.max(
      VALIDATION_RULES.priceMadMin,
      Math.min(VALIDATION_RULES.priceMadMax, Math.round(priceMad || 100))
    );
    try {
      await setDoc(ref, {
        speciesFr: fr.slice(0, 80),
        speciesEn: (speciesEn.trim() || fr).slice(0, 80),
        speciesEs: (speciesEs.trim() || fr).slice(0, 80),
        speciesAr: (speciesAr.trim() || fr).slice(0, 80),
        originFr: 'Port de Tanger',
        originEn: 'Tangier Harbor',
        originEs: 'Puerto de Tánger',
        originAr: 'ميناء طنجة',
        preparationFr: 'Grillé à la braise ou selon votre choix',
        preparationEn: 'Charcoal-grilled or to your liking',
        preparationEs: 'A la brasa o a su gusto',
        preparationAr: 'مشوي على الفحم أو حسب اختياركم',
        priceMad: clampedPrice,
        unit,
        status: 'available',
        sortOrder: items.length + 1,
        updatedAt: serverTimestamp(),
      });
      setSpeciesFr('');
      setSpeciesEn('');
      setSpeciesEs('');
      setSpeciesAr('');
      setPriceMad(110);
      setFeedback(copy.savedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `dailyCatch/${ref.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleStatusChange = async (item: DailyCatchRecord, nextStatus: DailyCatchStatus) => {
    if (item.status === nextStatus) return;
    setBusyId(item.id);
    try {
      await updateDoc(doc(db, 'dailyCatch', item.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `dailyCatch/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handlePriceUpdate = async (item: DailyCatchRecord, nextPrice: number) => {
    const clamped = Math.max(
      VALIDATION_RULES.priceMadMin,
      Math.min(VALIDATION_RULES.priceMadMax, Math.round(nextPrice))
    );
    if (!Number.isFinite(clamped) || clamped === item.priceMad) return;
    setBusyId(item.id);
    try {
      await updateDoc(doc(db, 'dailyCatch', item.id), {
        priceMad: clamped,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `dailyCatch/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteDoc(doc(db, 'dailyCatch', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `dailyCatch/${id}`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0C4A6E]/10 text-[#0C4A6E] flex items-center justify-center shrink-0">
              <Fish className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0C1B2A]">{copy.title}</h3>
              <p className="text-xs text-slate-500">{copy.subtitle}</p>
            </div>
          </div>

          {items.length === 0 && (
            <button
              type="button"
              disabled={busyId === '__seed__'}
              onClick={() => void handleImportDefaults()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] cursor-pointer whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.importDefaultsBtn}</span>
            </button>
          )}
        </div>

        {feedback && (
          <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            {feedback}
          </p>
        )}

        {items.length === 0 ? (
          <p className="text-xs text-slate-500 py-4">{copy.empty}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map((item) => {
              const title =
                language === 'ar'
                  ? item.speciesAr
                  : language === 'es'
                  ? item.speciesEs
                  : language === 'en'
                  ? item.speciesEn
                  : item.speciesFr;
              const busy = busyId === item.id;

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#0C1B2A]">{title}</p>
                      <p className="text-[11px] text-slate-500">{copy.units[item.unit]}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDelete(item.id)}
                      aria-label={copy.deleteBtn}
                      className="p-1.5 text-slate-400 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      min={VALIDATION_RULES.priceMadMin}
                      max={VALIDATION_RULES.priceMadMax}
                      defaultValue={item.priceMad}
                      key={`${item.id}-${item.priceMad}`}
                      onBlur={(e) => void handlePriceUpdate(item, Number(e.target.value))}
                      className="w-24 h-8 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                    />
                    <span className="text-xs text-slate-500">DH</span>

                    <select
                      disabled={busy}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(item, e.target.value as DailyCatchStatus)
                      }
                      className={`ms-auto h-8 px-2.5 text-xs font-medium rounded-lg border cursor-pointer ${
                        item.status === 'available'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : item.status === 'limited'
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : 'bg-rose-50 border-rose-200 text-rose-800'
                      }`}
                    >
                      <option value="available">{copy.statuses.available}</option>
                      <option value="limited">{copy.statuses.limited}</option>
                      <option value="sold_out">{copy.statuses.sold_out}</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add new catch item */}
      <form
        onSubmit={(e) => void handleAdd(e)}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h4 className="text-sm font-semibold text-[#0C1B2A] inline-flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#0C4A6E]" aria-hidden="true" />
          <span>{copy.addTitle}</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            minLength={2}
            maxLength={80}
            placeholder={copy.speciesFr}
            value={speciesFr}
            onChange={(e) => setSpeciesFr(e.target.value)}
            className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
          />
          <input
            type="text"
            maxLength={80}
            placeholder={copy.speciesEn}
            value={speciesEn}
            onChange={(e) => setSpeciesEn(e.target.value)}
            className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
          />
          <input
            type="text"
            maxLength={80}
            placeholder={copy.speciesEs}
            value={speciesEs}
            onChange={(e) => setSpeciesEs(e.target.value)}
            className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
          />
          <input
            type="text"
            dir="rtl"
            maxLength={80}
            placeholder={copy.speciesAr}
            value={speciesAr}
            onChange={(e) => setSpeciesAr(e.target.value)}
            className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-600">{copy.priceMad}</label>
            <input
              type="number"
              required
              min={VALIDATION_RULES.priceMadMin}
              max={VALIDATION_RULES.priceMadMax}
              value={priceMad}
              onChange={(e) => setPriceMad(Number(e.target.value))}
              className="w-24 h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-600">{copy.unitLabel}</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as DailyCatchUnit)}
              className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
            >
              <option value="piece">{copy.units.piece}</option>
              <option value="portion">{copy.units.portion}</option>
              <option value="kg">{copy.units.kg}</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={busyId === '__new__'}
            className="ms-auto inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.addBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

interface ManagersPanelProps {
  currentUid: string;
}

export function AdminManagersPanel({ currentUid }: ManagersPanelProps) {
  const { language } = useLanguage();
  const copy = ADMIN_DB_COPY[language].managers;

  const [managers, setManagers] = useState<AdminUserRecord[]>([]);
  const [newUid, setNewUid] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'admins'), limit(25));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: AdminUserRecord[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            uid: docSnap.id,
            email: String(d.email ?? ''),
            role: 'manager',
            createdAt: d.createdAt ?? null,
          };
        });
        setManagers(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'admins');
      }
    );
    return unsubscribe;
  }, []);

  const handleAddManager = async (e: React.FormEvent) => {
    e.preventDefault();
    const uid = newUid.trim();
    const email = newEmail.trim().toLowerCase();
    if (!/^[a-zA-Z0-9_\-]{1,128}$/.test(uid) || !email.includes('@')) return;
    setBusy(true);
    setFeedback(null);
    try {
      await setDoc(doc(db, 'admins', uid), {
        email: email.slice(0, 120),
        role: 'manager',
        createdAt: serverTimestamp(),
      });
      setNewUid('');
      setNewEmail('');
      setFeedback(copy.addedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `admins/${uid}`);
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (uid: string) => {
    if (uid === currentUid) return;
    setBusy(true);
    setFeedback(null);
    try {
      await deleteDoc(doc(db, 'admins', uid));
      setFeedback(copy.removedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="w-9 h-9 rounded-lg bg-[#0C4A6E]/10 text-[#0C4A6E] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-[#0C1B2A]">{copy.title}</h3>
          <p className="text-xs text-slate-500">{copy.subtitle}</p>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC]">
          <span dir="ltr" className="text-xs font-semibold text-[#0C1B2A]">
            {ADMIN_EMAIL}
          </span>
          <span className="text-[11px] font-medium text-[#0C4A6E]">{copy.ownerBadge}</span>
        </div>

        {managers.length === 0 ? (
          <p className="text-xs text-slate-500 pt-1">{copy.empty}</p>
        ) : (
          managers.map((m) => (
            <div
              key={m.uid}
              className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-white"
            >
              <div className="min-w-0">
                <p dir="ltr" className="text-xs font-semibold text-[#0C1B2A] truncate">
                  {m.email}
                </p>
                <p dir="ltr" className="text-[11px] font-mono text-slate-400 truncate">
                  {m.uid}
                </p>
              </div>
              {m.uid !== currentUid && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleRemove(m.uid)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.removeBtn}</span>
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {feedback && (
        <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          {feedback}
        </p>
      )}

      <form
        onSubmit={(e) => void handleAddManager(e)}
        className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-100"
      >
        <input
          type="text"
          required
          placeholder={copy.uidPlaceholder}
          aria-label={copy.uidLabel}
          value={newUid}
          onChange={(e) => setNewUid(e.target.value)}
          className="md:col-span-5 h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] font-mono"
        />
        <input
          type="email"
          required
          placeholder={copy.emailPlaceholder}
          aria-label={copy.emailLabel}
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="md:col-span-5 h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
        />
        <button
          type="submit"
          disabled={busy}
          className="md:col-span-2 inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.addBtn}</span>
        </button>
      </form>
    </div>
  );
}
